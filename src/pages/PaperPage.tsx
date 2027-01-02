import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Link, useParams } from "react-router-dom";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import { ShareDialog } from "../components/ShareDialog";
import { ShareTrigger } from "../components/ShareTrigger";
import { getPaper, type Paper, type PaperDocument } from "../data/papers";
import { getShareEntry } from "../data/share";
import { destroyPdf, getNumPages, loadPdf, renderPage } from "../lib/pdf";

function legacyClipboardWrite(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function PaperPage() {
  const { slug } = useParams();
  const paper = slug ? getPaper(slug) : undefined;

  const [shareOpen, setShareOpen] = useState(false);
  const [activeDocId, setActiveDocId] = useState<"main" | "supplement">("main");
  const [activePlateIdx, setActivePlateIdx] = useState(0);

  useEffect(() => {
    document.title = paper ? `${paper.title} · Papers · Hang Yu` : "Papers · Hang Yu";
    document.body.dataset.mode = "gallery";
    document.body.dataset.menu = "closed";
    window.scrollTo({ top: 0 });
    return () => {
      document.title = "Hang Yu";
    };
  }, [paper]);

  if (!paper) {
    return (
      <article className="article-page paper-reading-room">
        <div className="article-toolbar">
          <Link className="article-back" to="/papers">
            ← Papers
          </Link>
        </div>
        <div className="article-inner">
          <h1>Paper not found.</h1>
          <p>
            Return to the <Link to="/papers">Paper Room</Link> to browse published monographs.
          </p>
        </div>
      </article>
    );
  }

  const activeDoc =
    paper.documents.find((d) => d.id === activeDocId) ?? paper.documents[0];

  return (
    <article className="article-page paper-reading-room">
      <header className="paper-room-topbar">
        <Link className="article-back" to="/papers">
          ← Papers · Monograph Room
        </Link>
        <div className="article-toolbar-actions">
          <Link className="article-back" to="/browse">
            ⌕ Index
          </Link>
          <ShareTrigger onClick={() => setShareOpen(true)} />
        </div>
      </header>

      <div className="paper-room-container">
        {/* Station 1: Monograph Frontispiece & Dossier */}
        <header className="paper-frontispiece">
          <div className="paper-frontispiece-bar">
            <span className="paper-call-number">{paper.callNumber}</span>
            <span className="paper-frontispiece-sep" aria-hidden="true">·</span>
            <span className="paper-frontispiece-year">{paper.year}</span>
            <span className="paper-frontispiece-sep" aria-hidden="true">·</span>
            <span className="paper-frontispiece-horizon">{paper.horizonBadge}</span>
          </div>

          <h1 className="paper-monograph-title">
            {paper.title}
            <span className="paper-monograph-subtitle">{paper.subtitle}</span>
          </h1>

          <p className="paper-monograph-authors">
            <strong>{paper.authors}</strong> — {paper.affiliation}
          </p>

          <div className="paper-frontispiece-actions" aria-label="Primary manuscript actions">
            <a
              className="pill paper-pill-primary"
              href={paper.documents[0]?.href}
              download
            >
              Download Main PDF ({paper.documents[0]?.pages} pp.)
            </a>
            {paper.documents[1] ? (
              <a
                className="pill paper-pill-secondary"
                href={paper.documents[1].href}
                download
              >
                Download 3DGS Supplement ({paper.documents[1].pages} pp.)
              </a>
            ) : null}
            <a
              className="pill paper-pill-secondary"
              href={paper.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Code & Docker
            </a>
            {paper.legacyRepoUrl ? (
              <a
                className="pill paper-pill-secondary"
                href={paper.legacyRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                2017 Legacy Archive
              </a>
            ) : null}
          </div>

          <aside className="paper-capsule-callout" aria-label="Epistemic scope notice">
            <p>{paper.timeCapsuleNote}</p>
          </aside>
        </header>

        {/* Verified Empirical Stamp Grid */}
        <section className="paper-section" aria-labelledby="sec-metrics">
          <div className="paper-section-head">
            <span className="paper-section-num">01</span>
            <h2 id="sec-metrics">Verified Empirical Ledger</h2>
          </div>
          <div className="paper-metrics-grid">
            {paper.metrics.map((metric) => (
              <div key={metric.label} className="paper-metric-card">
                <span className="paper-metric-val">{metric.value}</span>
                <strong className="paper-metric-lbl">{metric.label}</strong>
                <p className="paper-metric-desc">{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Plain-English Abstract */}
        <section className="paper-section" aria-labelledby="sec-abstract">
          <div className="paper-section-head">
            <span className="paper-section-num">02</span>
            <h2 id="sec-abstract">Plain-English Overview</h2>
          </div>
          <div className="paper-abstract-prose">
            {paper.abstractPlain.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {/* Station 3: Interactive Specimen Plates (Accessible Tablist + Find-in-Page hidden=until-found) */}
        <SpecimenPlatesSection
          paper={paper}
          activeIdx={activePlateIdx}
          onSelect={setActivePlateIdx}
        />

        {/* Station 4: Inline Manuscript & Supplement PDF Reading Desk */}
        <section className="paper-section" aria-labelledby="sec-manuscript-desk">
          <div className="paper-section-head">
            <span className="paper-section-num">04</span>
            <h2 id="sec-manuscript-desk">Manuscript & Supplement Reading Desk</h2>
          </div>
          <p className="paper-section-intro">
            Flip through either compiled PDF directly on the desk (use <code>←</code> / <code>→</code> keys, swipe on touch screens, or click any page number below).
          </p>

          <div className="paper-doc-switcher" role="group" aria-label="Choose PDF document on the desk">
            {paper.documents.map((doc) => (
              <button
                key={doc.id}
                type="button"
                className="paper-doc-btn"
                aria-pressed={activeDoc.id === doc.id}
                onClick={() => setActiveDocId(doc.id)}
              >
                <span className="paper-doc-btn-title">{doc.label}</span>
                <span className="paper-doc-btn-meta">
                  {doc.pages} pages · {doc.sizeLabel} · {doc.subtitle}
                </span>
              </button>
            ))}
          </div>

          <InlinePdfDesk key={activeDoc.href} doc={activeDoc} />
        </section>

        {/* Station 5: Reproducibility & BibTeX Citation Vault */}
        <section className="paper-section" aria-labelledby="sec-repro">
          <div className="paper-section-head">
            <span className="paper-section-num">05</span>
            <h2 id="sec-repro">One-Container Reproduction & BibTeX Citation</h2>
          </div>
          <div className="paper-vault-grid">
            <CopyableCodeCard
              id="docker-repro-code"
              kicker="Linux Docker · AMD / Intel / Apple Silicon"
              title="Reproduce Unit Tests & All 7 Deliverable Gates"
              buttonLabel="Copy Docker commands"
              code={paper.dockerCommands}
            />
            <CopyableCodeCard
              id="bibtex-citation-code"
              kicker="Citation Record · BibTeX"
              title="Cite This Monograph"
              buttonLabel="Copy BibTeX"
              code={paper.bibtex}
            />
          </div>
        </section>

        {/* Station 6: Bilingual Plain-Language Field Glossary */}
        <section className="paper-section" aria-labelledby="sec-glossary">
          <div className="paper-section-head">
            <span className="paper-section-num">06</span>
            <h2 id="sec-glossary">Plain-English & Chinese Field Glossary (专业名词大白话对照表)</h2>
          </div>
          <p className="paper-section-intro">
            Every key term from neuroscience, deep reinforcement learning, virtual brain lesions, and 3D Gaussian Splatting translated into everyday language. All sections remain searchable with your browser’s Find-in-Page.
          </p>

          <div className="paper-glossary-stack">
            {paper.glossary.map((mod, idx) => (
              <details key={mod.id} className="paper-glossary-details" open={idx === 0}>
                <summary className="paper-glossary-summary">
                  <span className="paper-glossary-mod-title">{mod.title}</span>
                  <span className="paper-glossary-mod-sub">{mod.subtitle}</span>
                </summary>
                <div className="paper-glossary-table-wrap">
                  <table className="paper-glossary-table">
                    <thead>
                      <tr>
                        <th scope="col">Term (英文 / 中文)</th>
                        <th scope="col">Plain-Language Meaning (大白话解释)</th>
                        <th scope="col">In This Study (本实验对应指标)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mod.terms.map((item) => (
                        <tr key={item.term}>
                          <td>
                            <strong className="glossary-en">{item.term}</strong>
                            <span className="glossary-zh">{item.zh}</span>
                          </td>
                          <td>{item.plain}</td>
                          <td>{item.inProject}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            ))}
          </div>
        </section>

        <footer className="paper-room-footer">
          <Link className="article-back" to="/papers">
            ← Back to Papers Shelf
          </Link>
          <span className="paper-footer-stamp">
            {paper.callNumber} · Hang Yu Field Library
          </span>
        </footer>
      </div>

      <ShareDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        entry={getShareEntry(`/papers/${paper.slug}`)}
      />
    </article>
  );
}

function SpecimenPlatesSection({
  paper,
  activeIdx,
  onSelect,
}: {
  paper: Paper;
  activeIdx: number;
  onSelect: (idx: number) => void;
}) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Apply hidden="until-found" on inactive panels + wire beforematch for Find-in-Page
  useEffect(() => {
    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      if (idx === activeIdx) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }
    });
  }, [activeIdx]);

  useEffect(() => {
    const cleanups: (() => void)[] = [];
    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      const onMatch = () => onSelect(idx);
      panel.addEventListener("beforematch", onMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", onMatch));
    });
    return () => cleanups.forEach((fn) => fn());
  }, [onSelect, paper.plates.length]);

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = paper.plates.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % total;
    else if (e.key === "ArrowLeft") next = (idx - 1 + total) % total;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = total - 1;
    if (next >= 0) {
      e.preventDefault();
      onSelect(next);
      const btn = tabRefs.current[next];
      btn?.focus();
      btn?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  return (
    <section className="paper-section" aria-labelledby="sec-plates">
      <div className="paper-section-head">
        <span className="paper-section-num">03</span>
        <h2 id="sec-plates">Empirical Specimen Plates</h2>
      </div>
      <p className="paper-section-intro">
        Seven high-resolution visual plates from the Docker 3DGS simulator and multi-seed Actor-Critic experiments.
      </p>

      <div
        className="paper-plate-tablist"
        role="tablist"
        aria-label="Empirical specimen plates"
      >
        {paper.plates.map((plate, idx) => {
          const selected = idx === activeIdx;
          return (
            <button
              key={plate.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`plate-tab-${plate.id}`}
              type="button"
              role="tab"
              className="paper-plate-tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={(e) => {
                onSelect(idx);
                e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
              }}
              onKeyDown={(e) => onTabKeyDown(e, idx)}
            >
              {plate.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="paper-plate-stage">
        {paper.plates.map((plate, idx) => {
          const selected = idx === activeIdx;
          return (
            <div
              key={plate.id}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              role="tabpanel"
              aria-labelledby={`plate-tab-${plate.id}`}
              tabIndex={selected ? 0 : undefined}
              hidden={!selected ? true : undefined}
            >
              {/* Styles live on inner wrapper per Modern Web Guidance hidden="until-found" rule */}
              <figure className="paper-plate-card">
                <div className="paper-plate-img-frame">
                  <img
                    src={plate.src}
                    alt={plate.caption}
                    width={plate.width}
                    height={plate.height}
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                </div>
                <figcaption className="paper-plate-caption">
                  <div className="paper-plate-caption-top">
                    <strong>{plate.title}</strong>
                    <a
                      className="paper-plate-zoom"
                      href={plate.src}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open 300-DPI Full Plate ↗
                    </a>
                  </div>
                  <p className="paper-plate-sub">{plate.caption}</p>
                  <p className="paper-plate-takeaway">
                    <span>Plain-English Takeaway:</span> {plate.takeaway}
                  </p>
                </figcaption>
              </figure>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function InlinePdfDesk({ doc }: { doc: PaperDocument }) {
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  const [num, setNum] = useState(doc.pages);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const swipeRef = useRef({ id: -1, x: 0, y: 0, t: 0, active: false });

  useEffect(() => {
    let cancelled = false;
    setError("");
    setPage(1);
    loadPdf(doc.href)
      .then((loaded) => {
        if (cancelled) return;
        setPdf(loaded);
        setNum(getNumPages(loaded));
      })
      .catch(() => {
        if (!cancelled) setError("Could not load PDF in inline canvas.");
      });
    return () => {
      cancelled = true;
    };
  }, [doc.href, reloadKey]);

  useEffect(() => {
    return () => destroyPdf(pdf);
  }, [pdf]);

  useEffect(() => {
    if (!pdf || !canvasRef.current) return;
    let cancelled = false;
    renderPage(pdf, page, canvasRef.current, undefined, (task) => {
      if (!cancelled) renderTaskRef.current = task;
    }).catch(() => {
      if (!cancelled) setError("Could not render this manuscript page.");
    });
    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
      renderTaskRef.current = null;
    };
  }, [pdf, page]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    const target = event.target;
    if (target instanceof Element && target.closest("button, a")) return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore capture errors on older touch browsers
    }
    swipeRef.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      t: Date.now(),
      active: true,
    };
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const swipe = swipeRef.current;
    if (!swipe.active || swipe.id !== event.pointerId) return;
    swipeRef.current = { ...swipe, active: false };
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    if (Date.now() - swipe.t > 700) return;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.2) return;
    if (dx < 0) setPage((p) => Math.min(num, p + 1));
    else setPage((p) => Math.max(1, p - 1));
  };

  const pages = useMemo(() => Array.from({ length: num }, (_, i) => i + 1), [num]);

  return (
    <div className="paper-pdf-desk">
      <div className="paper-pdf-toolbar">
        <div className="paper-pdf-nav">
          <button
            type="button"
            className="paper-pdf-step"
            aria-label="Previous manuscript page"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ‹ Prev
          </button>
          <span className="paper-pdf-indicator" aria-live="polite">
            Page <strong>{page}</strong> of {num}
          </span>
          <button
            type="button"
            className="paper-pdf-step"
            aria-label="Next manuscript page"
            disabled={page >= num}
            onClick={() => setPage((p) => Math.min(num, p + 1))}
          >
            Next ›
          </button>
        </div>

        <a
          className="paper-pdf-open"
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Raw PDF ({doc.sizeLabel}) ↗
        </a>
      </div>

      <div
        className="paper-pdf-canvas-stage"
        tabIndex={0}
        aria-label={`${doc.label}, page ${page} of ${num}. Use Left and Right arrow keys to turn pages.`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "PageDown") {
            e.preventDefault();
            setPage((p) => Math.min(num, p + 1));
          } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
            e.preventDefault();
            setPage((p) => Math.max(1, p - 1));
          }
        }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          swipeRef.current.active = false;
        }}
      >
        <canvas ref={canvasRef} className="paper-pdf-canvas" />
        {error ? (
          <div className="paper-pdf-error">
            <p>{error}</p>
            <button
              type="button"
              className="pill"
              onClick={() => {
                setError("");
                setReloadKey((k) => k + 1);
              }}
            >
              Retry
            </button>
          </div>
        ) : null}
      </div>

      <div className="paper-pdf-pips" role="group" aria-label="Jump to page">
        {pages.map((n) => (
          <button
            key={n}
            type="button"
            className="paper-pdf-pip"
            aria-current={n === page ? "page" : undefined}
            aria-label={`Go to page ${n}`}
            onClick={() => setPage(n)}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

let lastAnnouncedCopy = "";

function CopyableCodeCard({
  id,
  kicker,
  title,
  buttonLabel,
  code,
}: {
  id: string;
  kicker: string;
  title: string;
  buttonLabel: string;
  code: string;
}) {
  const [statusState, setStatusState] = useState<"idle" | "copied" | "failed">("idle");
  const [liveMsg, setLiveMsg] = useState("");
  const timerRef = useRef(0);

  const handleCopy = useCallback(async () => {
    window.clearTimeout(timerRef.current);
    let ok = false;
    try {
      await navigator.clipboard.writeText(code);
      ok = true;
    } catch {
      ok = legacyClipboardWrite(code);
    }
    setStatusState(ok ? "copied" : "failed");
    let msg = ok ? "Copied" : "Copy failed";
    if (msg === lastAnnouncedCopy) msg += "\u00A0";
    lastAnnouncedCopy = msg;
    setLiveMsg(msg);

    timerRef.current = window.setTimeout(() => {
      setStatusState("idle");
      setLiveMsg("");
    }, 2000);
  }, [code]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  return (
    <div className="paper-vault-card">
      <div className="paper-vault-head">
        <div>
          <span className="paper-vault-kicker">{kicker}</span>
          <h3 className="paper-vault-title">{title}</h3>
        </div>
        <span className="paper-copy-wrap">
          <button
            type="button"
            className="paper-copy-btn"
            aria-label={buttonLabel}
            data-copied={statusState === "copied" ? "" : undefined}
            data-failed={statusState === "failed" ? "" : undefined}
            onClick={handleCopy}
          >
            <span aria-hidden="true">{statusState === "copied" ? "✓" : "⧉"}</span>
            <span>{statusState === "copied" ? "Copied" : "Copy"}</span>
          </button>
          <span
            className="paper-copy-tip"
            role="status"
            aria-live="polite"
            data-visible={statusState !== "idle" ? "true" : "false"}
          >
            {liveMsg}
          </span>
        </span>
      </div>
      <pre className="paper-vault-pre" tabIndex={0}>
        <code id={id}>{code}</code>
      </pre>
    </div>
  );
}
