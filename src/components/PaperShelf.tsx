import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PAPERS, RESEARCH_BENCH, type Paper } from "../data/papers";

export function PaperShelf() {
  const shelfRef = useRef<HTMLElement>(null);
  const [selectedDomain, setSelectedDomain] = useState<string>("All");

  const domains = useMemo(() => {
    const set = new Set<string>();
    for (const p of PAPERS) {
      for (const d of p.domains) set.add(d);
    }
    return ["All", ...Array.from(set)];
  }, []);

  const visiblePapers = useMemo(() => {
    if (selectedDomain === "All") return PAPERS;
    return PAPERS.filter((p) => p.domains.includes(selectedDomain));
  }, [selectedDomain]);

  // Allow mouse wheel anywhere over the stage to scroll the Paper Room shelf on desktop
  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    const onWheel = (e: WheelEvent) => {
      if (e.target instanceof Node && shelf.contains(e.target)) return;
      if (getComputedStyle(shelf).overflowY !== "auto") return;
      if (shelf.scrollHeight <= shelf.clientHeight) return;
      const dy = e.deltaY;
      const atTop = shelf.scrollTop <= 0;
      const atBottom = shelf.scrollTop + shelf.clientHeight >= shelf.scrollHeight;
      if ((dy < 0 && !atTop) || (dy > 0 && !atBottom)) {
        shelf.scrollTop += dy;
        e.preventDefault();
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section className="paper-shelf" ref={shelfRef} aria-label="Research papers and monographs">
      <header className="paper-room-head">
        <p className="paper-room-kicker">Field Manual · VI · Monograph Room</p>
        <h2 className="detail-title">Papers</h2>
        <p className="detail-description paper-room-lede">
          可复现的研究论文室：每篇研究均附平实英文（Plain-English）正文 PDF、3D 视觉与数值复现技术附录、Docker 一键验证仓库，以及中英对照大白话名词表。
        </p>

        {domains.length > 2 ? (
          <div className="paper-filter-rail" role="group" aria-label="Filter papers by research domain">
            {domains.map((dom) => (
              <button
                key={dom}
                type="button"
                className="paper-filter-chip"
                aria-pressed={selectedDomain === dom}
                onClick={() => setSelectedDomain(dom)}
              >
                {dom}
              </button>
            ))}
          </div>
        ) : null}
      </header>

      <div className="paper-folio-list">
        {visiblePapers.map((paper) => (
          <PaperFolioCard key={paper.slug} paper={paper} />
        ))}
      </div>

      <section className="paper-bench" aria-label="Next studies on the research bench">
        <div className="paper-bench-head">
          <span className="paper-bench-kicker">On the Research Bench · 后续研究席位</span>
          <span className="paper-bench-note">Open questions queued for upcoming monographs</span>
        </div>
        <ul className="paper-bench-list">
          {RESEARCH_BENCH.map((item) => (
            <li key={item.code} className="paper-bench-item">
              <div className="paper-bench-top">
                <span className="paper-bench-code">{item.code}</span>
                <span className="paper-bench-domain">{item.domain}</span>
              </div>
              <strong className="paper-bench-title">{item.title}</strong>
              <p className="paper-bench-question">{item.question}</p>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}

function PaperFolioCard({ paper }: { paper: Paper }) {
  const mainDoc = paper.documents[0];
  const suppDoc = paper.documents[1];

  return (
    <article className="paper-folio">
      <Link
        className="paper-folio-banner-link"
        to={`/papers/${paper.slug}`}
        aria-label={`Enter reading room for ${paper.title}`}
      >
        <div className="paper-folio-ribbon">
          <span className="paper-call-badge">{paper.callNumber}</span>
          <span className="paper-year-badge">{paper.year}</span>
        </div>
        <figure className="paper-folio-figure">
          <img
            src={paper.banner.src}
            alt={paper.banner.alt}
            width={paper.banner.width}
            height={paper.banner.height}
            loading="lazy"
          />
          <figcaption className="paper-folio-stamp">{paper.horizonBadge}</figcaption>
        </figure>
      </Link>

      <div className="paper-folio-body">
        <h3 className="paper-folio-title">
          <Link to={`/papers/${paper.slug}`}>
            {paper.title} <span>{paper.subtitle}</span>
          </Link>
        </h3>
        <p className="paper-folio-affil">{paper.authors} · {paper.affiliation}</p>
        <p className="paper-folio-blurb">{paper.blurb}</p>

        <dl className="paper-mini-metrics" aria-label="Verified headline metrics">
          {paper.metrics.slice(0, 3).map((m) => (
            <div key={m.label} className="paper-mini-metric">
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="paper-tag-row" aria-label="Research domains">
          {paper.domains.map((tag) => (
            <span key={tag} className="paper-domain-tag">{tag}</span>
          ))}
        </div>

        <div className="paper-folio-actions">
          <Link className="pill paper-pill-primary" to={`/papers/${paper.slug}`}>
            Open Reading Room
          </Link>
          {mainDoc ? (
            <a className="pill paper-pill-ghost" href={mainDoc.href} target="_blank" rel="noopener noreferrer">
              {mainDoc.shortLabel}
            </a>
          ) : null}
          {suppDoc ? (
            <a className="pill paper-pill-ghost" href={suppDoc.href} target="_blank" rel="noopener noreferrer">
              {suppDoc.shortLabel}
            </a>
          ) : null}
          <a className="pill paper-pill-ghost" href={paper.repoUrl} target="_blank" rel="noopener noreferrer">
            GitHub & Docker
          </a>
        </div>
      </div>
    </article>
  );
}
