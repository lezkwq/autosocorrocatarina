import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, Menu, Phone, X } from "lucide-react";
import { analyticsScripts, trackContactClick } from "@/lib/analytics";
import { company, messages, whatsappLink } from "@/lib/company";

const services = [
  {
    id: "auto-eletrica",
    title: "Auto elétrica",
    description:
      "Carro não pega, luz do painel acendendo sem explicação, bateria descarregando toda hora? Isso é comigo. Me conta os sintomas que eu já adianto o que pode ser.",
    message: messages.electrical,
  },
  {
    id: "socorro-mecanico",
    title: "Socorro mecânico",
    description:
      "Quebrou no meio do caminho, barulho estranho, motor não responde? Me diz onde você está que eu vejo o que dá pra resolver ainda na rua.",
    message: messages.mechanical,
  },
  {
    id: "guincho",
    title: "Guincho",
    description:
      "Se não dá pra sair do lugar, eu levo o carro até onde precisar. Me passa a origem e o destino que eu te falo as condições.",
    message: messages.towing,
  },
];

const siteUrl = "https://www.autosocorrocatarina.com.br/";
const siteTitle = `Auto elétrica em ${company.city} | ${company.name}`;
const description = `Auto elétrica em ${company.city}, socorro mecânico e guincho. Fale direto com ${company.responsible}, da ${company.name}.`;
const socialImage = `${siteUrl}catarina-og.jpg`;
const socialImageAlt = "Caminhão azul com a parte frontal aberta ao lado de um carro de apoio.";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${siteUrl}#negocio`,
  name: company.name,
  description,
  url: siteUrl,
  image: [socialImage],
  logo: `${siteUrl}apple-touch-icon.png`,
  telephone: company.telephone.slice("tel:".length),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${company.street}, ${company.neighborhood}`,
    addressLocality: company.city,
    addressRegion: company.region,
    postalCode: company.postalCode,
    addressCountry: "BR",
  },
  hasMap: company.maps,
  areaServed: company.city,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços",
    itemListElement: services.map(({ id, title }) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: title, url: `${siteUrl}#${id}` },
    })),
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: siteUrl }],
    scripts: import.meta.env.PROD ? analyticsScripts : [],
    meta: [
      { title: siteTitle },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "theme-color", content: "#285e3e" },
      { property: "og:title", content: siteTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:site_name", content: company.name },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: socialImage },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: socialImageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: siteTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialImage },
      { name: "twitter:image:alt", content: socialImageAlt },
      { "script:ld+json": localBusiness },
    ],
  }),
  component: Index,
});

function WhatsAppMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 16 16"
      fill="currentColor"
    >
      <path d="M11.665 9.588c-.2-.1-1.177-.578-1.36-.644-.182-.067-.315-.1-.448.1-.132.197-.514.643-.63.775-.116.132-.232.148-.43.05-.2-.1-.842-.31-1.602-.984-.592-.525-.99-1.174-1.107-1.373-.116-.198-.013-.305.087-.404.09-.09.2-.232.3-.348.098-.116.13-.198.198-.33.066-.133.033-.248-.017-.348-.05-.1-.448-1.074-.614-1.47-.16-.387-.325-.334-.448-.34-.115-.006-.248-.007-.38-.007-.134 0-.35.05-.532.247-.182.2-.696.678-.696 1.653s.713 1.917.812 2.05c.1.132 1.404 2.133 3.4 2.99.476.205.846.327 1.136.418.476.15.91.13 1.253.08.383-.058 1.178-.48 1.344-.943.167-.463.167-.86.117-.943-.05-.083-.182-.133-.382-.232m-3.632 4.935H8.03c-1.187 0-2.353-.318-3.37-.918l-.24-.143-2.507.654.67-2.43-.16-.25c-.662-1.05-1.012-2.263-1.01-3.508 0-3.633 2.97-6.59 6.623-6.59 1.77.002 3.43.688 4.68 1.934 1.252 1.245 1.94 2.9 1.94 4.662-.003 3.633-2.973 6.59-6.623 6.59m5.636-12.2C12.164.828 10.164.002 8.032 0 3.643 0 .07 3.556.067 7.928c0 1.397.366 2.76 1.063 3.964L0 16l4.223-1.102c1.164.63 2.474.964 3.807.965h.004c4.39 0 7.964-3.557 7.966-7.93 0-2.117-.827-4.11-2.33-5.608" />
    </svg>
  );
}

function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-kicker">AUTO ELÉTRICA</span>
      <span className="wordmark-name">
        CATARINA<span>.</span>
      </span>
      <span className="wordmark-descriptor">SOCORRO MECÂNICO · GUINCHO</span>
    </span>
  );
}

function WhatsAppLink({
  message = messages.general,
  label = "Chamar no WhatsApp",
  className = "",
}: {
  message?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      className={"whatsapp-link " + className}
      aria-label={label}
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppMark />
      <span>{label}</span>
    </a>
  );
}

function ArrowPill({
  href,
  label,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
}) {
  const isExternal = href.startsWith("https://");

  return (
    <a
      className={"arrow-pill " + className}
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
    >
      <span>{label}</span>
    </a>
  );
}

function Index() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFloatingWhatsApp, setShowFloatingWhatsApp] = useState(false);

  useEffect(() => {
    document.addEventListener("click", trackContactClick);
    return () => document.removeEventListener("click", trackContactClick);
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      setHasScrolled(window.scrollY > 24);
      const hero = document.getElementById("inicio");
      setShowFloatingWhatsApp(Boolean(hero && hero.getBoundingClientRect().bottom <= 0));
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>

      <header className={"site-header" + (hasScrolled ? " is-scrolled" : "")}>
        <div className="page-container header-inner">
          <a href="#inicio" aria-label="Auto Elétrica Catarina, início">
            <Wordmark />
          </a>

          <nav aria-label="Menu principal" className="header-nav">
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#servicos">Serviços</a>
            <a href="#contato">Contato</a>
          </nav>

          <ArrowPill
            className="header-action"
            href={whatsappLink(messages.general)}
            label="Pedir atendimento"
          />
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-nav" className="mobile-menu-panel" aria-label="Menu de navegação">
            <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a>
            <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
            <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
            <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
          </nav>
        )}
      </header>

      <main id="conteudo">
        <section id="inicio" className="hero">
          <picture className="hero-picture">
            <source media="(max-width: 760px)" srcSet="/catarina-hero-mobile.jpg" width={941} height={1672} />
            <img
              src="/catarina-hero-desktop.jpg"
              alt=""
              className="hero-image"
              width={1672}
              height={941}
              fetchPriority="high"
            />
          </picture>
          <div className="hero-shade" aria-hidden="true" />

          <div className="page-container hero-content">
            <div className="hero-copy-block">
              <p className="hero-services">
                AUTO ELÉTRICA <span>·</span> SOCORRO MECÂNICO <span>·</span> GUINCHO
              </p>
              <h1>
                Auto elétrica
                <br />em {company.city}.
              </h1>
              <p className="hero-copy">
                A {company.name} faz auto elétrica, socorro mecânico e guincho em {company.city}.
                Você fala direto comigo, {company.responsible}.
              </p>
              <div className="hero-actions">
                <ArrowPill
                  className="hero-pill hero-pill-light"
                  href={whatsappLink(messages.general)}
                  label="Chamar no WhatsApp"
                />
                <ArrowPill
                  className="hero-pill hero-pill-outline"
                  href="#quem-somos"
                  label="Conhecer a Catarina"
                />
              </div>
            </div>

            <aside className="hero-proof-card" aria-label="Três frentes de atendimento">
              <div className="hero-proof-number">03</div>
              <div className="hero-proof-copy">
                <strong>3 frentes de atendimento</strong>
                <span>Auto elétrica · Socorro mecânico · Guincho</span>
              </div>
            </aside>
          </div>

          <a href="#sobre" className="hero-scroll" aria-label="Ver sobre a Catarina">
            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </section>

        <section id="sobre" className="about-intro">
          <span className="about-watermark" aria-hidden="true">REPARO</span>
          <div className="page-container about-grid">
            <div className="about-meta">
              <p className="about-label">SOBRE A CATARINA</p>
              <span>AUTO ELÉTRICA · SOCORRO · GUINCHO</span>
            </div>
            <h2>Trabalho que você pode conferir, não só prometer.</h2>
            <p className="about-copy">
              A {company.name} oferece serviços de auto elétrica, socorro mecânico e guincho em {company.city}. Nada de oficina escondida ou diagnóstico por telefone sem ver o carro. Me conta o problema, me diz onde você está, e eu te falo certinho o que dá pra fazer.
            </p>
          </div>
        </section>

        <section id="quem-somos" className="owner-section">
          <div className="page-container owner-grid">
            <div className="owner-photo-wrap">
              <picture>
                <source srcSet="/paulo-cunha-retrato.webp" type="image/webp" />
                <img
                  src="/catarina-responsavel.png"
                  alt={company.responsible + ", responsável pela " + company.name + "."}
                  className="owner-photo"
                  width={896}
                  height={1200}
                  loading="lazy"
                />
              </picture>
              <div className="owner-photo-caption">
                <span>RESPONSÁVEL PELA CATARINA</span>
                <strong>{company.responsible}</strong>
              </div>
            </div>

            <div className="owner-copy">
              <p className="section-label">QUEM ESTÁ POR TRÁS</p>
              <h2>Quem está por trás da Catarina é {company.responsible}.</h2>
              <p>
                A Catarina é a empresa, e eu acompanho o atendimento pessoalmente. Quando você manda mensagem, fala comigo direto. Me conta o que aconteceu, me manda a localização se puder, e a gente vê o que dá pra fazer.
              </p>
              <ArrowPill
                className="owner-action"
                href={whatsappLink(messages.general)}
                label="Falar agora no WhatsApp"
              />
            </div>
          </div>
        </section>

        <section id="servicos" className="services-section section">
          <div className="page-container">
            <div className="section-intro">
              <p className="section-label">SERVIÇOS</p>
              <h2>Como posso ajudar.</h2>
              <p>Auto elétrica, socorro mecânico e guincho em {company.city}.</p>
            </div>

            <div className="services-list">
              {services.map((service) => (
                <article className="service-item" id={service.id} key={service.id}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <WhatsAppLink
                    message={service.message}
                    label={"Falar sobre " + service.title.toLowerCase()}
                    className="service-whatsapp"
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="trabalho" className="work-section section page-container">
          <div className="section-intro">
            <p className="section-label">TRABALHO DE VERDADE</p>
            <h2>Um pouco do que sai daqui.</h2>
            <p>Fotos reais de atendimentos feitos pela Catarina, sem making of.</p>
          </div>
          <div className="work-gallery">
            <figure className="work-card">
              <img
                className="work-photo"
                src="/atendimento-auto-eletrica-01.jpg"
                alt="Compartimento do motor de um carro durante atendimento de auto elétrica."
                width={1672}
                height={941}
                loading="lazy"
              />
              <figcaption>Auto elétrica</figcaption>
            </figure>
            <figure className="work-card">
              <img
                className="work-photo"
                src="/atendimento-auto-eletrica-02.jpg"
                alt="Compartimento do motor e bateria de um carro."
                width={1674}
                height={940}
                loading="lazy"
              />
              <figcaption>Atendimento elétrico</figcaption>
            </figure>
            <figure className="work-card">
              <img
                className="work-photo"
                src="/atendimento-guincho-caminhao.jpg"
                alt="Atendimento em caminhão com a parte frontal aberta para inspeção."
                width={1674}
                height={940}
                loading="lazy"
              />
              <figcaption>Atendimento em caminhão</figcaption>
            </figure>
          </div>
        </section>

        <section id="como-pedir" className="help-section">
          <div className="page-container help-inner">
            <div>
              <p className="section-label">NA HORA DE CHAMAR</p>
              <h2>Como pedir socorro mecânico.</h2>
            </div>
            <p className="help-copy">
              Me chama no WhatsApp e manda sua localização. Se puder, diga também o modelo do carro e o que aconteceu. Assim eu já consigo entender melhor como te ajudar.
            </p>
          </div>
          <div className="page-container">
            <div className="help-faq">
              <h3>Perguntas frequentes</h3>
              <details>
                <summary>O que fazer se o carro não liga?</summary>
                <p>Me conta o que acontece quando você tenta dar partida e se alguma luz acende no painel. Manda também sua localização.</p>
              </details>
              <details>
                <summary>Quando chamar socorro mecânico ou guincho?</summary>
                <p>Me diz onde o carro parou e o que aconteceu. Assim eu posso avaliar se dá para resolver no local ou se precisa levar o carro de guincho.</p>
              </details>
              <details>
                <summary>Quanto custa um guincho em Itajaí?</summary>
                <p>Me passa o endereço de onde o carro está e para onde ele precisa ir. Com esses dados eu te informo as condições do guincho.</p>
              </details>
            </div>
          </div>
        </section>

        <section id="contato" className="contact-section">
          <div className="page-container contact-inner">
            <div className="contact-info">
              <div className="contact-heading">
                <p className="section-label">CONTATO DIRETO</p>
                <h2>Fale direto comigo.</h2>
                <p>Me conta o que aconteceu e onde o carro está.</p>
              </div>
              <div className="contact-details">
                <a className="contact-number" href={company.telephone}>
                  {company.phone}
                </a>
                <div className="contact-actions">
                  <WhatsAppLink className="whatsapp-primary" />
                  <a className="call-link" href={company.telephone}>
                    <Phone aria-hidden="true" />
                    <span>Ligar agora</span>
                  </a>
                </div>
              </div>
              <address className="contact-address not-italic">
                <MapPin aria-hidden="true" />
                <span>{company.address}</span>
              </address>
            </div>

            <div id="localizacao" className="contact-map-wrap">
              <iframe
                className="contact-map"
                title={"Localização da " + company.name + " na Rua José Domingos Machado, em " + company.city}
                src={company.mapsEmbed}
                width="100%"
                height="400"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                className="contact-map-link"
                href={company.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin aria-hidden="true" />
                <span>Como chegar</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {showFloatingWhatsApp && (
        <a
          className="floating-whatsapp"
          href={whatsappLink(messages.general)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={"Chamar " + company.responsible + " no WhatsApp"}
        >
          <WhatsAppMark />
        </a>
      )}

      <footer className="site-footer">
        <div className="page-container footer-main">
          <div className="footer-column">
            <h2>Navegação</h2>
            <nav className="footer-nav" aria-label="Navegação">
              <a href="#inicio">Início</a>
              <a href="#sobre">Sobre</a>
              <a href="#servicos">Serviços</a>
              <a href="#trabalho">Trabalho de verdade</a>
              <a href="#localizacao">Localização</a>
            </nav>
          </div>

          <div className="footer-column footer-contact">
            <h2>Contato</h2>
            <address className="footer-contact-list not-italic">
              <a
                className="footer-plain-link"
                href={whatsappLink(messages.general)}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: {company.phone}
              </a>
              <a className="footer-plain-link" href="#localizacao">
                {company.address}
              </a>
              <a
                className="footer-plain-link"
                href={company.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                Como chegar
              </a>
              <a
                className="footer-plain-link"
                href={whatsappLink(messages.general)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar atendimento pelo WhatsApp
              </a>
            </address>
          </div>

          <div className="footer-column">
            <h2>Serviços</h2>
            <nav className="footer-nav" aria-label="Serviços">
              <a href="#auto-eletrica">Auto elétrica</a>
              <a href="#socorro-mecanico">Socorro mecânico</a>
              <a href="#guincho">Guincho</a>
            </nav>
          </div>
        </div>

        <div className="page-container footer-bottom">
          <span>© {new Date().getFullYear()} {company.name}. Todos os direitos reservados.</span>
          <a href="#inicio">Voltar ao início <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}