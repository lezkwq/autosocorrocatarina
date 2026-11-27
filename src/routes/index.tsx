import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, BatteryCharging, Check, ChevronDown, Menu, MessageCircle, Phone, Star, Truck, Wrench, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company, messages, whatsappLink } from "@/lib/company";
import assistance from "@/assets/catarina-assistance.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Auto Elétrica Catarina | Socorro Mecânico e Guincho" },
    { name: "description", content: "Auto Elétrica Catarina, socorro mecânico e guincho. Entre em contato pelo WhatsApp ou telefone para consultar atendimento." },
    { property: "og:title", content: "Auto Elétrica Catarina | Socorro Mecânico e Guincho" },
    { property: "og:description", content: "Auto Elétrica Catarina, socorro mecânico e guincho. Entre em contato pelo WhatsApp ou telefone para consultar atendimento." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: assistance.url },
    { name: "twitter:image", content: assistance.url },
  ] }),
  component: Index,
});

const navigation = [{ id: "servicos", label: "Serviços" }, { id: "sobre", label: "Sobre nós" }, { id: "atendimento", label: "Como solicitar" }, { id: "avaliacoes", label: "Avaliações" }, { id: "contato", label: "Contato" }];
const services = [
  { number: "01", title: "Auto elétrica", Icon: BatteryCharging, description: "Seu veículo precisa de atenção na parte elétrica? Converse com a Catarina e consulte o serviço para a sua necessidade.", message: messages.electrical },
  { number: "02", title: "Socorro mecânico", Icon: Wrench, description: "Um imprevisto com o veículo? Explique o que aconteceu e consulte as possibilidades de socorro mecânico.", message: messages.mechanical },
  { number: "03", title: "Serviço de guincho", Icon: Truck, description: "Precisa transportar seu veículo? Informe a localização e o destino para consultar as condições do serviço de guincho.", message: messages.towing },
];
const faqs = [
  ["Como solicitar um guincho?", "Entre em contato pelo WhatsApp ou telefone. Informe onde o veículo está e para onde precisa ser levado. Consulte as condições e combine o atendimento diretamente."],
  ["Como pedir socorro mecânico?", "Conte o que aconteceu com seu veículo e informe sua localização pelo WhatsApp ou telefone. A Catarina poderá conversar com você sobre a necessidade e as condições de atendimento."],
  ["Como entrar em contato?", "Você pode ligar para (47) 99952 4441 ou enviar uma mensagem pelo WhatsApp para o mesmo número."],
  ["Como consultar o valor do serviço?", "Fale diretamente com a Catarina e descreva o serviço que precisa. Consulte o valor e as condições antes de combinar o atendimento."],
  ["Quais informações devo enviar ao solicitar atendimento?", "Informe sua localização, explique o que aconteceu e descreva seu veículo. Se precisar de guincho, informe também o destino desejado. Os demais detalhes podem ser confirmados na conversa."],
];

function ContactButton({ message = messages.general, label = "Falar pelo WhatsApp", inverse = false }: { message?: string; label?: string; inverse?: boolean }) {
  return <Button asChild variant={inverse ? "inverse" : "contact"} size="lg" className="contact-button"><a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />{label}<ArrowUpRight aria-hidden="true" /></a></Button>;
}

function Wordmark() {
  return <span className="wordmark"><span>AUTO ELÉTRICA</span><strong>CATARINA<span className="brand-dot">.</span></strong><span>SOCORRO MECÂNICO E GUINCHO</span></span>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
    <header className="site-header">
      <div className="page-container header-inner">
        <a href="#inicio" aria-label="Auto Elétrica Catarina, início"><Wordmark /></a>
        <nav aria-label="Navegação principal" className="desktop-nav">{navigation.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav>
        <Button asChild variant="contact" className="header-contact"><a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle />Vamos conversar<ArrowUpRight /></a></Button>
        <Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
      {menuOpen && <nav className="mobile-nav" aria-label="Navegação móvel">{navigation.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight /></a>)}</nav>}
    </header>
    <main id="conteudo">
      <section id="inicio" className="hero">
        <img src={assistance.url} alt="Imagem ilustrativa de assistência automotiva, com um veículo e um guincho" className="hero-image" fetchPriority="high" />
        <div className="hero-shade" />
        <div className="page-container hero-content">
          <div className="eyebrow hero-eyebrow"><span />AUTO ELÉTRICA · SOCORRO MECÂNICO · GUINCHO</div>
          <h1>Auto Elétrica<br /><span>Catarina.</span></h1>
          <h2>Precisou de ajuda com seu veículo?<br />Conte com a gente.</h2>
          <p>Socorro mecânico, auto elétrica e guincho. Entre em contato e consulte o atendimento para sua necessidade.</p>
          <div className="hero-actions"><ContactButton /><Button asChild variant="inverse" size="lg" className="contact-button"><a href={company.telephone}><Phone />Ligar agora</a></Button></div>
          <div className="hero-note"><MessageCircle />Atendimento direto, pelo WhatsApp ou telefone.</div>
        </div>
        <span className="image-caption">Imagem ilustrativa</span>
        <a className="hero-scroll" href="#servicos" aria-label="Conhecer os serviços"><ArrowDown /></a>
      </section>
      <div className="service-ribbon"><div className="page-container ribbon-inner"><span><BatteryCharging />Auto elétrica</span><span><Wrench />Socorro mecânico</span><span><Truck />Serviço de guincho</span><a href={company.telephone}><Phone />{company.phone}</a></div></div>
      <section id="servicos" className="section page-container">
        <div className="section-heading"><div><p className="eyebrow">CUIDADO COM O SEU VEÍCULO</p><h2>O apoio que você precisa.</h2></div><p>Para cada necessidade, uma conversa.<br />Consulte o serviço e combine os detalhes.</p></div>
        <div className="services-grid">{services.map(({ number, title, Icon, description, message }) => <article className="service-card" key={title}><div className="service-card-top"><span className="service-icon"><Icon /></span><span className="service-number">{number}</span></div><h3>{title}</h3><p>{description}</p><a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="service-link">Consultar atendimento<ArrowUpRight /></a></article>)}</div>
      </section>
      <section id="sobre" className="about-section"><div className="page-container about-inner"><div><p className="eyebrow">AUTO ELÉTRICA CATARINA</p><h2>Seu veículo merece atenção.<br /><span>Você também.</span></h2></div><div className="about-copy"><p>A Auto Elétrica Catarina Socorro Mecânico e Guincho é o seu contato para conversar sobre assistência automotiva.</p><p>Fale diretamente com a empresa, explique o que precisa e consulte as condições. Uma conversa clara é o primeiro passo para combinar o atendimento.</p><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Fale com a Catarina<ArrowUpRight /></a></div></div></section>
      <section id="atendimento" className="section page-container"><p className="eyebrow">DO PRIMEIRO CONTATO AO ATENDIMENTO</p><h2>Vamos resolver os próximos passos.</h2><div className="steps-grid">{[{ title: "Entre em contato", text: "Chame no WhatsApp ou ligue. A conversa começa pelo canal que for melhor para você.", Icon: MessageCircle }, { title: "Conte o que aconteceu", text: "Explique a situação do veículo e informe os detalhes da sua necessidade.", Icon: Wrench }, { title: "Combine o atendimento", text: "Consulte as condições e combine os detalhes diretamente com a Catarina.", Icon: Check }].map(({ title, text, Icon }, index) => <div className="step" key={title}><div className="step-line"><span>0{index + 1}</span><Icon /></div><h3>{title}</h3><p>{text}</p></div>)}</div></section>
      <section id="avaliacoes" className="reputation-section"><div className="page-container reputation-inner"><div><p className="eyebrow">AVALIAÇÃO NO GOOGLE</p><h2>Confiança que conta.</h2><p>Confira a avaliação disponível no perfil da empresa.</p></div><div className="rating"><strong>{company.rating.toFixed(1).replace(".", ",")}<span>/ 5</span></strong><div><div className="stars" aria-label={`${company.rating} de 5 estrelas`}>{Array.from({ length: company.rating }, (_, i) => <Star key={i} />)}</div><span>{company.reviewCount} avaliação no Google</span></div></div><Button asChild variant="outline" size="lg"><a href={company.maps} target="_blank" rel="noopener noreferrer">Ver no Google Maps<ArrowUpRight /></a></Button></div></section>
      <section className="section page-container faq-section" id="perguntas"><div><p className="eyebrow">TIRE SUAS DÚVIDAS</p><h2>Antes de chamar,<br />vale saber.</h2><p>Precisa de mais informações?<br />Converse diretamente com a Catarina.</p><ContactButton label="Tirar uma dúvida" /></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown /></summary><p>{answer}</p></details>)}</div></section>
      <section id="contato" className="contact-section"><div className="page-container contact-inner"><div><p className="eyebrow">ESTAMOS A UMA CONVERSA DE DISTÂNCIA</p><h2>Precisa de ajuda?<br /><span>Fale com a Catarina.</span></h2><p>Conte o que aconteceu e consulte o atendimento.</p></div><div className="contact-details"><a className="contact-phone" href={company.telephone}>{company.phone}<ArrowUpRight /></a><div className="contact-actions"><ContactButton /><Button asChild variant="inverse" size="lg" className="contact-button"><a href={company.telephone}><Phone />Ligar agora</a></Button></div><a className="maps-link" href={company.maps} target="_blank" rel="noopener noreferrer">Encontrar a empresa no Google Maps<ArrowUpRight /></a></div></div></section>
    </main>
    <footer className="site-footer"><div className="page-container footer-top"><a href="#inicio" aria-label={company.name}><Wordmark /></a><nav aria-label="Navegação do rodapé">{navigation.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav><a href={whatsappLink()} className="footer-whatsapp" target="_blank" rel="noopener noreferrer"><MessageCircle />WhatsApp<ArrowUpRight /></a></div><div className="page-container footer-bottom"><span>© {new Date().getFullYear()} {company.name}. Todos os direitos reservados.</span><a href={company.telephone}>{company.phone}<Phone /></a><a href={company.maps} target="_blank" rel="noopener noreferrer">Google Maps<ArrowUpRight /></a></div></footer>
    <div className="mobile-contact-bar"><Button asChild variant="contact"><a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle />Falar pelo WhatsApp<ArrowUpRight /></a></Button><Button asChild variant="outline" size="icon"><a href={company.telephone} aria-label="Ligar para a Catarina"><Phone /></a></Button></div>
  </>;
}