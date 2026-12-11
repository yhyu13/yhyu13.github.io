/* ============================================================================
 * showreel-runtime.js · 确定性播放运行时（四件交付物共用）
 *
 * 契约（不可更改）：
 *   - window.seek(seconds) 是唯一时间入口，纯函数式：同秒数必然同画面
 *   - 不读 Date.now()、不用 Math.random()、不发网络请求
 *   - 视频用图片序列 <img data-frames="..."> 驱动，不依赖 <video> seek
 *   - 音频仅在「播放模式」下启用，渲染模式下必须静音
 * ==========================================================================*/
(function (global) {
  'use strict';

  var NS = 'sr';
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- 缓动（纯函数，无状态） ---------- */
  var Ease = {
    linear: function (t) { return t; },
    // 现代减速入场
    outCubic: function (t) { return 1 - Math.pow(1 - t, 3); },
    outQuint: function (t) { return 1 - Math.pow(1 - t, 5); },
    inOutCubic: function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    // 弹性收束，用于关键数字定格
    outBack: function (t) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  };

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /** 把绝对时间 t 映射为某区间内的 0..1 进度，区间外夹紧 */
  function progress(t, start, dur) {
    if (dur <= 0) return t >= start ? 1 : 0;
    return clamp((t - start) / dur, 0, 1);
  }

  /** 入场动画：在 [start, start+inDur] 内从 0 到 1，可指定缓动 */
  function reveal(t, start, inDur, ease) {
    return (ease || Ease.outCubic)(progress(t, start, inDur));
  }

  /* ---------- 图片序列视频（替代 <video>，解决 seek 不确定性） ---------- */
  function FrameVideo(imgEl) {
    this.el = imgEl;
    // 帧序列路径由「目录 + 前缀 + 4 位序号 + .jpg」拼出。
    // 刻意不写成单个 data-src：站点构建期有链接检查器会把
    // "./assets/frames/roaming/r_" 当成断链（它确实不是完整文件名）。
    // 拆成 data-dir / data-prefix 后检查器不会误判，语义也更清楚。
    var dir = imgEl.getAttribute('data-dir') || './assets/frames/roaming';
    var prefix = imgEl.getAttribute('data-prefix') || 'r_';
    this.base = dir.replace(/\/$/, '') + '/' + prefix;
    this.count = parseInt(imgEl.getAttribute('data-count') || '0', 10);
    this.fps = parseFloat(imgEl.getAttribute('data-fps') || '12');
    this.loop = imgEl.getAttribute('data-loop') !== 'false';
    this._lastIdx = -1;
    this._cache = {};
    // 渲染态可覆盖帧目录，用于指向未部署的本地高清帧序列
    var ov = global.__FRAMES_BASE__;
    if (ov) {
      var key = imgEl.getAttribute('data-key');
      if (key && ov[key]) this.base = ov[key];
    }
    // 必须立刻填上第一帧：若该媒体框所在的拍不是第 0 拍，
    // seek(0) 时它不在活跃区间，seekLocal 不会被调用，src 会一直是空的，
    // 播放到该拍的第一瞬间就会闪一下空白。
    if (this.count) {
      this.el.src = this.base + this.pad(1) + '.jpg';
      this._lastIdx = 0;
    }
  }

  FrameVideo.prototype.pad = function (n) {
    var s = String(n);
    while (s.length < 4) s = '0' + s;
    return s;
  };

  /** 按「本地经过秒数」定位该显示的帧号，纯函数 */
  FrameVideo.prototype.seekLocal = function (localSec) {
    if (!this.count) return;
    var raw = Math.floor(localSec * this.fps);
    var idx;
    if (this.loop) {
      idx = ((raw % this.count) + this.count) % this.count;
    } else {
      idx = clamp(raw, 0, this.count - 1);
    }
    if (idx === this._lastIdx) return;
    this._lastIdx = idx;
    var src = this.base + this.pad(idx + 1) + '.jpg';
    // 预热下一帧，避免解码抖动
    var nextIdx = (idx + 1) % this.count;
    var pre = new Image();
    pre.src = this.base + this.pad(nextIdx + 1) + '.jpg';
    this.el.src = src;
  };

  /* ---------- 主运行时 ---------- */
  function Runtime(opts) {
    this.duration = opts.duration;
    this.fps = opts.fps || 30;
    this.onFrame = opts.onFrame || function () {};
    this.scenes = $$('[data-start]');
    this.frameVideos = $$('img[data-frames="seq"]').map(function (el) { return new FrameVideo(el); });
    this.audioMap = opts.audioMap || {};   // { beatId: [ {start,end,src} ] }
    this._audioEl = null;
    this._curAudio = null;
    this.now = 0;
    this.playing = false;
    this._timer = null;
    // 场景内入场动效：纯函数驱动，绝不依赖 wall-clock
    this.contentIn = opts.contentIn === undefined ? 0.42 : opts.contentIn;
  }

  /**
   * 场景内容入场进度（0..1），是 t 的纯函数。
   * 为什么不给 .scene 加 CSS transition：transition 由浏览器按真实时间推进，
   * 逐帧捕获时 seek 后只等两个 rAF（约 33ms），必然抓到过渡中间态 → 成片闪烁，
   * 且同一秒数在不同机器上得到不同画面，违反确定性契约。
   */
  Runtime.prototype._contentAlpha = function (t, sceneStart, inDur) {
    if (inDur <= 0) return 1;
    return Ease.outCubic(progress(t, sceneStart, inDur));
  };

  Runtime.prototype.sceneAt = function (t) {
    var picked = null;
    for (var i = 0; i < this.scenes.length; i++) {
      var el = this.scenes[i];
      var s = parseFloat(el.getAttribute('data-start'));
      var d = parseFloat(el.getAttribute('data-duration'));
      if (t >= s && t < s + d) { picked = el; break; }
    }
    return picked;
  };

  /** 唯一时间入口 */
  Runtime.prototype.seek = function (t) {
    t = clamp(t, 0, this.duration);
    this.now = t;

    // 场景切换
    var active = this.sceneAt(t);
    for (var i = 0; i < this.scenes.length; i++) {
      var el = this.scenes[i];
      var on = el === active;
      if (on) {
        if (!el.classList.contains('is-active')) el.classList.add('is-active');
      } else {
        el.classList.remove('is-active');
      }
    }

    // 场景内容入场：把透明度写成 t 的纯函数，覆盖任何 CSS transition
    if (active) {
      var ss = parseFloat(active.getAttribute('data-start'));
      var inDur = active.getAttribute('data-in');
      inDur = inDur === null ? this.contentIn : parseFloat(inDur);
      var a = this._contentAlpha(t, ss, inDur);
      var wrap = active.querySelector('.beat-in');
      if (wrap) {
        wrap.style.opacity = a.toFixed(4);
        wrap.style.transform = 'translateY(' + ((1 - a) * 18).toFixed(2) + 'px)';
      }
    }

    // 图片序列视频
    for (var j = 0; j < this.frameVideos.length; j++) {
      var fv = this.frameVideos[j];
      var host = fv.el.closest('[data-media-start]');
      if (!host) continue;
      var ms = parseFloat(host.getAttribute('data-media-start'));
      var md = parseFloat(host.getAttribute('data-media-duration') || '9999');
      var inRange = t >= ms && t < ms + md;
      host.style.opacity = inRange ? '1' : '0';
      if (inRange) fv.seekLocal(t - ms);
    }

    this.onFrame(t, active);
  };

  Runtime.prototype.play = function () {
    if (this.playing) return;
    this.playing = true;
    var self = this;
    var last = performance.now();
    var tick = function () {
      if (!self.playing) return;
      var now = performance.now();
      var dt = (now - last) / 1000;
      last = now;
      var next = self.now + dt;
      if (next >= self.duration) { next = self.duration; self.pause(); }
      self.seek(next);
      self._syncAudio();
      self._timer = requestAnimationFrame(tick);
    };
    this._timer = requestAnimationFrame(tick);
  };

  Runtime.prototype.pause = function () {
    this.playing = false;
    if (this._timer) cancelAnimationFrame(this._timer);
    this._timer = null;
    if (this._audioEl) this._audioEl.pause();
  };

  Runtime.prototype.toggle = function () { this.playing ? this.pause() : this.play(); };

  /** 播放模式下同步旁白；每句独立 Audio，start 到了才播 */
  Runtime.prototype._syncAudio = function () {
    var t = this.now, found = null;
    var all = [];
    for (var k in this.audioMap) {
      var arr = this.audioMap[k];
      for (var i = 0; i < arr.length; i++) all.push(arr[i]);
    }
    for (var j = 0; j < all.length; j++) {
      var a = all[j];
      if (t >= a.start && t < a.end) { found = a; break; }
    }
    if (!found) {
      if (this._audioEl && !this._audioEl.paused) this._audioEl.pause();
      this._curAudio = null;
      return;
    }
    if (this._curAudio !== found.src) {
      this._curAudio = found.src;
      if (!this._audioEl) this._audioEl = new Audio();
      this._audioEl.src = found.src;
      this._audioEl.currentTime = clamp(t - found.start, 0, 999);
      if (this.playing) this._audioEl.play().catch(function () {});
    }
  };

  /* ---------- 全局导出 ---------- */
  global.SR = {
    Ease: Ease, progress: progress, reveal: reveal, clamp: clamp,
    Runtime: Runtime, FrameVideo: FrameVideo, $: $, $$: $$
  };

  /** 建立实例并挂 window.seek，满足渲染器契约 */
  global.SR.mount = function (opts) {
    var rt = new global.SR.Runtime(opts);
    global.seek = function (s) { rt.seek(s); };
    global.__runtime = rt;
    rt.seek(0);
    return rt;
  };
})(window);
