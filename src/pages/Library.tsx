import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShareTrigger } from "../components/ShareTrigger";
import { getManual, MANUALS, type Manual, type ManualId } from "../data/manuals";
import { stageWashAllowed, stageWashQueries } from "../lib/stageWash";

const StageWash = lazy(() => import("../components/StageWash"));
const DeckShelf = lazy(() =>
  import("../components/DeckShelf").then((m) => ({ default: m.DeckShelf })),
);
const CourseShelf = lazy(() =>
  import("../components/CourseShelf").then((m) => ({ default: m.CourseShelf })),
);
const PaperShelf = lazy(() =>
  import("../components/PaperShelf").then((m) => ({ default: m.PaperShelf })),
);
const CraftPanel = lazy(() =>
  import("../components/CraftPanel").then((m) => ({ default: m.CraftPanel })),
);

// The dialog pulls in the share inventory (which imports the archive posts),
// so the gallery keeps it out of the entry chunk.
const ShareDialog = lazy(() =>
  import("../components/ShareDialog").then((m) => ({ default: m.ShareDialog })),
);

const IdentityProfile = lazy(() =>
  import("../components/IdentityProfile").then((m) => ({ default: m.IdentityProfile })),
);

const BLOSSOMS = [
  { x: "4%", size: "30px", r: "18deg", duration: "10s", delay: "-4s" },
  { x: "16%", size: "19px", r: "74deg", duration: "8.5s", delay: "-1s" },
  { x: "31%", size: "25px", r: "-20deg", duration: "11s", delay: "-7s" },
  { x: "44%", size: "17px", r: "48deg", duration: "9.5s", delay: "-5s" },
  { x: "58%", size: "28px", r: "12deg", duration: "12s", delay: "-8s" },
  { x: "69%", size: "20px", r: "92deg", duration: "9s", delay: "-3s" },
  { x: "79%", size: "32px", r: "32deg", duration: "11.5s", delay: "-6s" },
  { x: "89%", size: "22px", r: "-14deg", duration: "10.5s", delay: "-9s" },
  { x: "96%", size: "16px", r: "56deg", duration: "8s", delay: "-2s" },
];

type LibraryProps = {
  openId?: ManualId;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Library({ openId }: LibraryProps) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(2);
  const [toast, setToast] = useState("");
  const [toastShow, setToastShow] = useState(false);
  // Decided before the lazy() import runs, so a phone never downloads the
  // 492 kB three.js chunk for a backdrop it can barely see.
  const [washEnabled, setWashEnabled] = useState(stageWashAllowed);
  const selected = openId ? getManual(openId) : undefined;

  // "/" or ⌘K anywhere on the shelves jumps to the site index.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const wantsIndex =
        event.key === "/" || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k");
      if (!wantsIndex) return;
      event.preventDefault();
      navigate("/browse");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);
  const mode = selected ? "detail" : "gallery";
  const stageRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const toastTimer = useRef(0);
  const frame = useRef(0);
  const pointer = useRef({ x: 0, y: 0, clientX: -10000, clientY: -10000 });
  const selectedRef = useRef<HTMLButtonElement | null>(null);
  const railRef = useRef<HTMLElement | null>(null);

  const showToast = useCallback((message: string) => {
    window.clearTimeout(toastTimer.current);
    setToast(message);
    setToastShow(true);
    toastTimer.current = window.setTimeout(() => setToastShow(false), 1800);
  }, []);

  const closeDetail = useCallback(() => {
    if (mode !== "detail") return;
    navigate("/");
  }, [mode, navigate]);

  useEffect(() => {
    const queries = stageWashQueries();
    if (!queries.length) return;
    const sync = () => setWashEnabled(stageWashAllowed());
    sync();
    for (const query of queries) query.addEventListener("change", sync);
    return () => {
      for (const query of queries) query.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)");
    const syncTouch = () => {
      document.body.dataset.touch = coarse.matches ? "true" : "false";
    };
    syncTouch();
    coarse.addEventListener("change", syncTouch);
    return () => {
      coarse.removeEventListener("change", syncTouch);
      delete document.body.dataset.touch;
    };
  }, []);

  useEffect(() => {
    document.body.dataset.mode = mode;
    document.body.dataset.menu = menuOpen ? "open" : "closed";
    document.title = selected && selected.coverTitle !== "Hang Yu"
      ? `${selected.coverTitle} · Hang Yu`
      : "Hang Yu";
    return () => {
      document.body.dataset.mode = "gallery";
      document.body.dataset.menu = "closed";
    };
  }, [mode, menuOpen, selected]);

  useEffect(() => {
    if (mode !== "detail") return;
    const delay = prefersReducedMotion() ? 0 : 700;
    const timer = window.setTimeout(() => {
      closeRef.current?.focus({ preventScroll: true });
      if (stageRef.current) stageRef.current.scrollTop = 0;
      // Mobile detail scrolls on the document; reset it for detail-to-detail
      // navigation so a new volume opens at the top.
      window.scrollTo({ top: 0 });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [mode, selected?.id]);

  useLayoutEffect(() => {
    if (mode !== "gallery") return;
    const rail = railRef.current;
    if (!rail) return;
    const railQuery = window.matchMedia("(max-width: 899.98px)");
    let frame = 0;

    const cardsOf = () => Array.from(rail.querySelectorAll<HTMLElement>(".book-card"));

    const centerFocused = () => {
      if (!railQuery.matches) return;
      const cards = cardsOf();
      const card =
        rail.querySelector<HTMLElement>('.book-card[data-focused="true"]') ?? cards[2];
      if (!card) return;
      rail.scrollLeft = card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2;
    };

    const updateFocus = () => {
      frame = 0;
      if (!railQuery.matches) return;
      const cards = cardsOf();
      if (cards.length === 0) return;
      const center = rail.scrollLeft + rail.clientWidth / 2;
      let best = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      cards.forEach((card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - center);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = index;
        }
      });
      setFocusedIndex(best);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateFocus);
    };

    const onRailChange = () => {
      if (railQuery.matches) {
        centerFocused();
        updateFocus();
      }
    };

    // Orientation change and resizing inside the mobile band keep the media
    // query matched, so re-centre on resize as well.
    const onResize = () => {
      if (!railQuery.matches) return;
      centerFocused();
      updateFocus();
    };

    rail.addEventListener("scroll", onScroll, { passive: true });
    railQuery.addEventListener("change", onRailChange);
    window.addEventListener("resize", onResize);
    centerFocused();
    updateFocus();

    return () => {
      rail.removeEventListener("scroll", onScroll);
      railQuery.removeEventListener("change", onRailChange);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [mode]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (shareOpen) {
        setShareOpen(false);
        return;
      }
      if (menuOpen) {
        setMenuOpen(false);
        return;
      }
      closeDetail();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, shareOpen, closeDetail]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const resetParallax = () => {
      document.documentElement.style.setProperty("--mx", "0px");
      document.documentElement.style.setProperty("--my", "0px");
      document.querySelectorAll<HTMLElement>(".book-card").forEach((card) => {
        card.style.setProperty("--local-x", "0px");
        card.style.setProperty("--local-y", "0px");
      });
      if (selectedRef.current) {
        selectedRef.current.style.removeProperty("--detail-yaw");
        selectedRef.current.style.removeProperty("--detail-pitch");
        selectedRef.current.dataset.orbiting = "false";
      }
    };
    const updateParallax = () => {
      frame.current = 0;
      if (reduced.matches || coarse.matches) return;
      const { x, y, clientX, clientY } = pointer.current;
      if (mode === "detail" && selectedRef.current) {
        const bounds = selectedRef.current.getBoundingClientRect();
        const bookCenterX = bounds.left + bounds.width / 2;
        const bookCenterY = bounds.top + bounds.height / 2;
        const inView =
          clientX >= 0 && clientX <= window.innerWidth && clientY >= 0 && clientY <= window.innerHeight;
        const horizontalReach = clientX < bookCenterX
          ? Math.max(bookCenterX, 1)
          : Math.max(window.innerWidth - bookCenterX, 1);
        const verticalReach = clientY < bookCenterY
          ? Math.max(bookCenterY, 1)
          : Math.max(window.innerHeight - bookCenterY, 1);
        const viewportX = inView ? Math.max(-1, Math.min(1, (clientX - bookCenterX) / horizontalReach)) : -5 / 16;
        const viewportY = inView ? Math.max(-1, Math.min(1, (clientY - bookCenterY) / verticalReach)) : 0;
        selectedRef.current.style.setProperty("--detail-yaw", `${viewportX * 16}deg`);
        selectedRef.current.style.setProperty("--detail-pitch", `${viewportY * -10}deg`);
        selectedRef.current.dataset.orbiting = String(inView);
        return;
      }
      if (mode !== "gallery") return;
      document.documentElement.style.setProperty("--mx", `${x * 11}px`);
      document.documentElement.style.setProperty("--my", `${y * 8}px`);
      const cards = document.querySelectorAll<HTMLElement>(".book-card");
      cards.forEach((card, index) => {
        const depth = index === 1 ? 1 : 0.58;
        card.style.setProperty("--local-x", `${x * 15 * depth}px`);
        card.style.setProperty("--local-y", `${y * 9 * depth}px`);
      });
    };

    const onMove = (event: PointerEvent) => {
      if (coarse.matches || event.pointerType === "touch") return;
      pointer.current = {
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5,
        clientX: event.clientX,
        clientY: event.clientY,
      };
      if (!frame.current) frame.current = window.requestAnimationFrame(updateParallax);
    };
    const onLeave = () => {
      pointer.current = { x: 0, y: 0, clientX: -10000, clientY: -10000 };
      if (!frame.current) frame.current = window.requestAnimationFrame(updateParallax);
    };
    const onCoarseChange = () => {
      if (coarse.matches) resetParallax();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    coarse.addEventListener("change", onCoarseChange);
    if (coarse.matches) resetParallax();
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      coarse.removeEventListener("change", onCoarseChange);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [mode]);

  return (
    <main className="stage" ref={stageRef} aria-label="Hang Yu field library">
      {mode === "gallery" && washEnabled ? (
        <Suspense fallback={null}>
          <StageWash />
        </Suspense>
      ) : null}

      <header className="topbar">
        <Link className="brand" to="/" aria-label="Hang Yu home">
          Hang Yu
        </Link>
        <div className="nav-actions">
          <Link className="icon-button" to="/browse" aria-label="Search everything on this site" title="Search everything (/)">
            <span className="search-glyph" aria-hidden="true" />
          </Link>
          <ShareTrigger onClick={() => setShareOpen(true)} />
          <button
            className="icon-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-glyph" aria-hidden="true" />
          </button>
          <button
            className="ticket-button"
            type="button"
            onClick={() => {
              if (mode === "detail") {
                navigate("/");
                return;
              }
              showToast("The collection is complete.");
            }}
          >
            The Collection
          </button>
        </div>
      </header>

      <h1 className="hero-word" aria-hidden="true">
        躬行
      </h1>

      <section
        className="gallery"
        aria-label="Field manuals"
        ref={railRef}
      >
        {MANUALS.map((manual, index) => (
          <BookCard
            key={manual.id}
            manual={manual}
            selected={selected?.id === manual.id}
            focused={index === focusedIndex}
            tabIndex={mode === "detail" ? -1 : 0}
            onSelect={() => {
              if (mode === "detail") return;
              // The rail already previews the centred book; one tap opens it.
              navigate(`/${manual.id}`);
            }}
            cardRef={selected?.id === manual.id ? selectedRef : undefined}
          />
        ))}
      </section>

      {openId === "decks" ? (
        <Suspense fallback={null}>
          <DeckShelf />
        </Suspense>
      ) : openId === "courses" ? (
        <Suspense fallback={null}>
          <CourseShelf />
        </Suspense>
      ) : openId === "papers" ? (
        <Suspense fallback={null}>
          <PaperShelf />
        </Suspense>
      ) : openId === "craft" && selected ? (
        <Suspense fallback={null}>
          <CraftPanel manual={selected} />
        </Suspense>
      ) : (
        <DetailPanel manual={selected} />
      )}

      <button
        className="close-button"
        ref={closeRef}
        type="button"
        aria-label="Close detail view"
        tabIndex={mode === "detail" ? 0 : -1}
        onClick={closeDetail}
      >
        ×
      </button>

      <div className="blossom-field" aria-hidden="true">
        {BLOSSOMS.map((blossom) => (
          <span
            key={blossom.x}
            className="blossom"
            style={{
              ["--blossom-x" as string]: blossom.x,
              ["--blossom-size" as string]: blossom.size,
              ["--blossom-r" as string]: blossom.r,
              ["--blossom-duration" as string]: blossom.duration,
              ["--blossom-delay" as string]: blossom.delay,
            }}
          >
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        ))}
      </div>

      <nav className="menu-layer" aria-label="Site menu" inert={!menuOpen}>
        <ul className="menu-list">
          {MANUALS.map((manual) => (
            <li key={manual.id}>
              <Link
                className="menu-link"
                to={`/${manual.id}`}
                onClick={() => setMenuOpen(false)}
              >
                {manual.coverTitle}
              </Link>
            </li>
          ))}
          <li>
            <Link className="menu-link menu-link-index" to="/browse" onClick={() => setMenuOpen(false)}>
              Index
            </Link>
          </li>
        </ul>
      </nav>

      <div className="toast" data-show={toastShow ? "true" : "false"} role="status" aria-live="polite">
        {toast}
      </div>

      {shareOpen ? (
        <Suspense fallback={null}>
          <ShareDialog
            open
            onClose={() => setShareOpen(false)}
            fallbackTitle="Hang Yu · Field Manuals"
            fallbackDescription="六本书、研究论文室、七十二份讲义、三门课、九个作品与十一篇长文——一处索引可搜。"
          />
        </Suspense>
      ) : null}
    </main>
  );
}

function BookCard({
  manual,
  selected,
  focused,
  tabIndex,
  onSelect,
  cardRef,
}: {
  manual: Manual;
  selected: boolean;
  focused: boolean;
  tabIndex: number;
  onSelect: () => void;
  cardRef?: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={cardRef}
      className={`book-card${selected ? " selected" : ""}`}
      type="button"
      data-book={manual.id}
      data-focused={focused ? "true" : "false"}
      aria-label={`Open ${manual.coverTitle} details`}
      tabIndex={tabIndex}
      style={{
        ["--cover-color" as string]: manual.coverColor,
        ["--cover-ink" as string]: manual.coverInk,
      }}
      onClick={onSelect}
      onPointerEnter={(event) => {
        if (event.pointerType === "touch") return;
        event.currentTarget.dataset.hovered = "true";
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "touch") return;
        event.currentTarget.dataset.hovered = "false";
      }}
    >
      <span className="book" aria-hidden="true">
        <span className="book-shadow" />
        <span className="book-back" />
        <span className="page-block" />
        <span className="page-fan">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="front-cover">
          <span className="cover-copy" style={{ ["--cover-ink" as string]: manual.coverInk }}>
            <span className="cover-kicker">{manual.kicker}</span>
            <span className="cover-title">{manual.coverTitle}</span>
            <span className="cover-subtitle">{manual.subtitle}</span>
            <span />
            <span className="cover-footer">{manual.footer}</span>
          </span>
        </span>
        <span className="open-badge">Read</span>
      </span>
    </button>
  );
}

function DetailPanel({ manual }: { manual?: Manual }) {
  const hidden = !manual;
  return (
    <section
      className="detail-panel"
      aria-live="polite"
      aria-hidden={hidden}
      inert={hidden}
    >
      {manual ? (
        <>
          <h2 className="detail-title">{manual.coverTitle}</h2>
          <div className="detail-scroll" tabIndex={0} aria-label={`${manual.coverTitle} guide`}>
            {manual.photo ? (
              <img className="identity-photo" src={manual.photo} alt="Hang Yu, University of Illinois i-card" width={1432} height={1515} />
            ) : null}
            {manual.id === "identity" ? (
              <Suspense fallback={<p role="status">正在加载公开介绍…</p>}>
                <IdentityProfile />
              </Suspense>
            ) : (
              <>
                <p className="detail-description">{manual.description}</p>
                <section className="doc-section">
                  <p className="doc-label">{manual.stepsLabel}</p>
                  <ol className="doc-steps">
                    {manual.steps.map((step) => (
                      <li key={step.title}>
                        <span className="doc-step-copy">
                          <strong>{step.title}</strong>
                          <span>{step.body}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </section>
                <section className="doc-section">
                  <p className="doc-label">{manual.excerptLabel}</p>
                  <div className="prompt-block">
                    <code>{manual.excerpt}</code>
                  </div>
                </section>
                <section className="doc-section">
                  <p className="doc-label">{manual.reviewLabel}</p>
                  <p className="doc-review">{manual.review}</p>
                </section>
              </>
            )}
          </div>
          <div className="bottom-dock">
            <div className="meta-row" aria-label="Field edition and publication year">
              <div className="stars" aria-label="Field edition">
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
                <span className="dim">◇</span>
              </div>
              <span className="meta-divider" aria-hidden="true" />
              <span className="review-source">Field Notes</span>
              <span className="year">{manual.year}</span>
            </div>
            <hr className="detail-rule" />
            <div className="action-rail" aria-label="Field manual actions">
              {manual.actions.map((action) =>
                action.external ? (
                  <a
                    key={action.label}
                    className="pill"
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {action.label}
                  </a>
                ) : (
                  <Link key={action.label} className="pill" to={action.href}>
                    {action.label}
                  </Link>
                ),
              )}
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
}
