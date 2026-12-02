import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import autorAsset from "@/assets/autor.jpg.asset.json";
import sobreAsset from "@/assets/sobre.jpg.asset.json";
import { VideoCard } from "@/components/VideoCard";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/projects";

type FilterValue = "all" | ProjectCategory;

const FILTERS: { value: FilterValue; label: string; count: string }[] = [
  { value: "all", label: "Todos", count: "12" },
  { value: "beleza", label: "Beleza e Autocuidado", count: "03" },
  { value: "esporte", label: "Esporte", count: "03" },
  { value: "imobiliaria", label: "Imobiliária", count: "03" },
  { value: "diversos", label: "Diversos", count: "03" },
];

const NAV_ITEMS = [
  { id: "inicio", num: "01", label: "Início" },
  { id: "projetos", num: "02", label: "Projetos" },
  { id: "sobre", num: "03", label: "Sobre mim" },
  { id: "servicos", num: "04", label: "Serviços" },
  { id: "contato", num: "05", label: "Contato" },
];

const WHATSAPP_CTA_URL =
  "https://wa.me/5598981702588?text=Opa%2C%20Rodrigo.%20Vi%20seu%20portif%C3%B3lio%20e%20fiquei%20interessado%20no%20seu%20trabalho.";

function shuffle(array: Project[]): Project[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = arr[i];
    const swap = arr[j];
    if (temp && swap) {
      arr[i] = swap;
      arr[j] = temp;
    }
  }
  return arr;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rodrigo Santos — Estrategista, Videomaker e Gestor de Tráfego" },
      {
        name: "description",
        content: "Transformando atenção em resultados concretos. Estratégia, produção audiovisual e gestão de tráfego.",
      },
      { property: "og:title", content: "Rodrigo Santos — Portfólio" },
      { property: "og:description", content: "Estratégia, criatividade e escala." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [displayedProjects, setDisplayedProjects] = useState<Project[]>(PROJECTS);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("");

  const trackRef = useRef<HTMLDivElement | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setDisplayedProjects(shuffle(PROJECTS));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0) setScrollProgress((window.scrollY / max) * 100);
      setScrolled(window.scrollY > 50);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => revealIO.observe(el));

    const sectionIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { threshold: 0.4 },
    );
    document.querySelectorAll("section[id]").forEach((s) => sectionIO.observe(s));

    return () => {
      revealIO.disconnect();
      sectionIO.disconnect();
    };
  }, []);

  const handleFilterChange = (filter: FilterValue) => {
    setActiveFilter(filter);
    const items =
      filter === "all"
        ? shuffle(PROJECTS)
        : PROJECTS.filter((p) => p.cat === filter).sort((a, b) => a.order - b.order);
    setDisplayedProjects(items);
    if (trackRef.current) trackRef.current.scrollLeft = 0;
  };

  const handleScrollTrack = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".vcard");
    const w = card ? card.offsetWidth + 24 : 300;
    track.scrollBy({ left: dir * w * 1.5, behavior: "smooth" });
  };

  return (
    <>
      <div className="progress-bar" id="progressBar" style={{ width: `${scrollProgress.toFixed(2)}%` }} />

      <header className={scrolled ? "navbar scrolled" : "navbar"} id="navbar">
        <nav className="nav-inner">
          <a href="#inicio" className="nav-logo">
            RODRIGO SANTOS<span>_</span>
          </a>
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="nav-link"
                  data-nav={item.id}
                  style={{ color: activeNav === item.id ? "var(--gold)" : undefined }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Abrir menu"
            id="navToggle"
            onClick={() => setDrawerOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>

      <div className={drawerOpen ? "drawer open" : "drawer"} id="drawer">
        <div className="drawer-head">
          <a href="#inicio" className="nav-logo" onClick={() => setDrawerOpen(false)}>
            RODRIGO SANTOS<span>_</span>
          </a>
          <button
            type="button"
            className="drawer-close"
            aria-label="Fechar"
            id="drawerClose"
            onClick={() => setDrawerOpen(false)}
          >
            ✕
          </button>
        </div>
        <nav className="drawer-nav">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="drawer-link" onClick={() => setDrawerOpen(false)}>
              <em>{item.num}</em>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div
        className={drawerOpen ? "drawer-backdrop open" : "drawer-backdrop"}
        id="drawerBackdrop"
        onClick={() => setDrawerOpen(false)}
      />

      <main>
        <section className="hero-full film-grain" id="inicio">
          <div className="hero-bg-image" style={{ backgroundImage: `url('${autorAsset.url}')` }} />
          <div className="hero-gradient-overlay" />
          <div className="hero-container">
            <div className="hero-text-block reveal">
              <h1 className="hero-headline">
                TRANSFORMANDO
                <br />
                ATENÇÃO EM
                <br />
                <span className="highlight-text">RESULTADOS</span>
                <br />
                CONCRETOS.
              </h1>
              <p className="hero-subtext">Porque ter audiência é bom, mas é bem melhor quando eles compram.</p>
              <div className="hero-actions-row">
                <a href="#projetos" className="btn btn-primary hero-btn-main">
                  Explorar projetos <span className="arr">→</span>
                </a>
                <a href="#contato" className="btn btn-ghost hero-btn-sub">
                  Vamos conversar
                </a>
              </div>
            </div>
          </div>
          <div className="scroll-hint">
            <span>ROLE</span>
            <div className="scroll-line" />
          </div>
        </section>

        <section className="s-light" id="projetos">
          <div className="wrap">
            <div className="sec-head reveal">
              <div className="eyebrow eyebrow-dk">
                <span className="dot dot-rust" />
                PORTFÓLIO
              </div>
              <h2 className="sec-title sec-title-dk">PROJETOS SELECIONADOS.</h2>
            </div>
            <div className="filter-bar reveal" id="filterBar">
              {FILTERS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  className={activeFilter === f.value ? "fbtn active" : "fbtn"}
                  data-filter={f.value}
                  onClick={() => handleFilterChange(f.value)}
                >
                  {f.label} <span>{f.count}</span>
                </button>
              ))}
            </div>
            <div className="carousel-container reveal">
              <button
                type="button"
                className="carousel-arrow carousel-arrow-left"
                aria-label="Anterior"
                id="arrowLeft"
                onClick={() => handleScrollTrack(-1)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="22" height="22">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <div className="carousel-track" id="track" ref={trackRef}>
                {displayedProjects.map((project) => (
                  <VideoCard key={project.id} project={project} activeVideoRef={activeVideoRef} />
                ))}
              </div>
              <button
                type="button"
                className="carousel-arrow carousel-arrow-right"
                aria-label="Próximo"
                id="arrowRight"
                onClick={() => handleScrollTrack(1)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="22" height="22">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        <section className="s-dark film-grain" id="sobre">
          <div className="wrap">
            <div className="sobre-grid">
              <div className="sobre-text">
                <div className="eyebrow reveal">
                  <span className="dot" />
                  SOBRE MIM
                </div>
                <h2 className="sec-title reveal">POR TRÁS DE TUDO.</h2>
                <p className="sobre-desc reveal">
                  Sou Rodrigo Santos, estrategista digital, videomaker e gestor de tráfego. Minha trajetória no digital
                  começou com um celular, curiosidade e vontade de crescer. Após anos de experiência, me especialisei
                  em fazer os meus clientes encontrarem e atingirem as pessoas certas e, a partir disso, evoluirem em
                  seus mercados.
                </p>
              </div>
              <div className="sobre-frame reveal">
                <div className="vframe vframe-photo vframe-about">
                  <div className="vf-corner tl" />
                  <div className="vf-corner tr" />
                  <div className="vf-corner bl" />
                  <div className="vf-corner br" />
                  <div className="perfs perfs-l">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="perfs perfs-r">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <img src={sobreAsset.url} alt="Rodrigo Santos - Por trás de tudo" className="hero-img" />
                  <div className="vframe-badge">ESTRATEGISTA</div>
                  <div className="vframe-grad" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="s-light" id="servicos">
          <div className="wrap">
            <div className="sec-head reveal">
              <div className="eyebrow eyebrow-dk">
                <span className="dot dot-rust" />
                SERVIÇOS
              </div>
              <h2 className="sec-title sec-title-dk">COMO POSSO AJUDAR VOCÊ.</h2>
            </div>
            <div className="srv-grid srv-grid-3 reveal">
              <div className="srv-card">
                <span className="srv-num">01</span>
                <h3 className="srv-title">ESTRATÉGIA</h3>
                <p>
                  Estudo de público, produto/serviço, oferta e posicionamento para otimizar os resultados no seu nicho.
                </p>
              </div>
              <div className="srv-card">
                <span className="srv-num">02</span>
                <h3 className="srv-title">PRODUÇÃO AUDIOVISUAL</h3>
                <p>Roteirização, direção, captação e edição dos vídeos.</p>
              </div>
              <div className="srv-card">
                <span className="srv-num">03</span>
                <h3 className="srv-title">GESTÃO DE TRÁFEGO</h3>
                <p>Configuração das plataformas de anúncios, criação e otimização de campanhas.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="s-dark film-grain" id="contato">
          <div className="wrap">
            <div className="sec-head reveal">
              <div className="eyebrow">
                <span className="dot" />
                CONTATO
              </div>
              <h2 className="sec-title">VAMOS PRODUZIR?</h2>
            </div>
            <div className="contato-box reveal">
              <div className="contato-content">
                <p className="contato-desc">Conte-me mais sobre o que precisa.</p>
                <div className="contato-btn-wrap">
                  <a
                    href={WHATSAPP_CTA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-whatsapp-direct"
                  >
                    Enviar mensagem
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </a>
                </div>
                <div className="contato-links-list contato-links-inline">
                  <a
                    href="https://instagram.com/rodrigoage"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <span className="social-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                        <rect x="2" y="2" width="20" height="20" rx="6" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </span>
                    <div>
                      <p className="social-label">INSTAGRAM</p>
                      <p className="social-handle">@rodrigoage</p>
                    </div>
                  </a>
                  <a href={WHATSAPP_CTA_URL} target="_blank" rel="noopener noreferrer" className="social-link">
                    <span className="social-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                    </span>
                    <div>
                      <p className="social-label">WHATSAPP</p>
                      <p className="social-handle">+55 98 98170-2588</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer s-dark film-grain">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <a href="#inicio" className="footer-logo">
                RODRIGO SANTOS<span>_</span>
              </a>
              <p className="footer-tag">Estratégia, criatividade e escala.</p>
            </div>
            <div className="footer-right">
              <p className="footer-contact-label">REDES &amp; CONTATO</p>
              <div className="footer-social-list">
                <a
                  href="https://instagram.com/rodrigoage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <rect x="2" y="2" width="20" height="20" rx="6" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  @rodrigoage
                </a>
                <a
                  href="https://wa.me/5598981702588"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  +55 98 98170-2588
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Rodrigo Santos. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
