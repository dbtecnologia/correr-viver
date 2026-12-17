"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ExternalLink,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  MoveRight,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site-config";

gsap.registerPlugin(ScrollTrigger);

const gallery = [
  { src: "/places/cti-track.png", alt: "Pista de atletismo do CTI em Taubaté", label: "CTI · Taubaté" },
  { src: "/places/sedes-park.png", alt: "Área esportiva do Parque Municipal do Sedes", label: "Sedes · Taubaté" },
  { src: "/places/taubate.png", alt: "Taubaté ao entardecer", label: "Taubaté" },
  { src: "/places/online-coach.png", alt: "Treinador da Correr Viver acompanhando um treino", label: "online" },
  { src: "/gallery/team-event.jpeg", alt: "Equipe Correr Viver reunida em uma prova", label: "comunidade" },
  { src: "/gallery/team-running.jpeg", alt: "Equipe Correr Viver correndo junta", label: "treino" },
  { src: "/gallery/rain-race.jpeg", alt: "Corredores da equipe durante uma prova", label: "superação" },
  { src: "/gallery/group-training.jpeg", alt: "Equipe Correr Viver reunida para treinar", label: "equipe" },
  { src: "/gallery/motivation.jpeg", alt: "Equipe Correr Viver correndo em um treino", label: "persistência" },
  { src: "/gallery/race-three.jpeg", alt: "Três corredores em movimento", label: "ritmo" },
  { src: "/gallery/triptych-run.jpeg", alt: "Corredores da equipe em diferentes momentos", label: "presença" },
  { src: "/gallery/lead-runner.jpeg", alt: "Corredor da Correr Viver em treino", label: "caminho" },
];

const athleteCarousel = gallery.filter((item) => item.src.startsWith("/gallery/"));
const initialHeroOrder = athleteCarousel.map((_, index) => index);

const process = [
  { number: "01", title: "Conhecer", text: "Entender seu histórico, sua rotina e o que você quer construir com a corrida." },
  { number: "02", title: "Planejar", text: "Organizar um caminho de treino que respeite o seu momento e o seu objetivo." },
  { number: "03", title: "Treinar", text: "Executar com orientação profissional e atenção ao que seu corpo comunica." },
  { number: "04", title: "Acompanhar", text: "Observar o processo, ajustar o percurso e manter o movimento possível." },
  { number: "05", title: "Evoluir", text: "Construir consistência para ir mais longe, no seu ritmo." },
];

const testimonials = [
  {
    name: "Aluna da Correr Viver",
    role: "Emagrecimento e evolução na corrida",
    images: ["/testimonials/aluna-transformacao.png"],
    alts: ["Aluna da Correr Viver em dois momentos da sua transformação"],
    quote: "Entrei para a assessoria há um pouquinho mais de um ano porque queria emagrecer. Eu já corria na rua sozinha e sempre gostei desse esporte. Comecei pesando 115 quilos. O João fez uma planilha adaptada para a minha condição física e ali comecei o processo do meu emagrecimento e da minha evolução na corrida. Fiz meus primeiros 5 km em 43 minutos e hoje, com menos 35 quilos, faço em 26 minutos! Tudo isso com muita disciplina, com dor, com chuva, no sol estourando e até doente. Os professores sempre passaram treinos de acordo com o meu estado no dia, adaptando, ajudando e incentivando. Não desisti porque sempre tive essa base. Minha eterna gratidão ao João, aos professores Maria, Jonice, Cauê, Diego e Everton, e ao Jorge, que sempre nos auxilia com a hidratação nos treinos longos. Deus abençoe vocês!",
    stats: [
      { value: "−35 kg", label: "na jornada" },
      { value: "26 min", label: "nos 5 km hoje" },
    ],
  },
  {
    name: "Franciele Firme",
    role: "Atleta de Taubaté · corrida e performance",
    images: ["/testimonials/franciele-rain.png", "/testimonials/franciele-race.png"],
    alts: ["Franciele Firme correndo em uma prova na chuva", "Franciele Firme correndo em uma prova de rua"],
    quote: "Sou Franciele Firme, atleta de Taubaté. A corrida mudou a minha vida e me transforma todos os dias. Comecei minha trajetória nos quilômetros em 2019. No início, a corrida foi uma válvula de escape para superar uma grande perda, mas me apaixonei pelo processo e por todo o bem-estar que esse esporte proporciona. Desde o primeiro momento, tive o privilégio de contar com o suporte do treinador João Carlos Elisiário, coach e treinador da assessoria Correr Viver, e isso foi essencial para toda a minha evolução. Treinos individualizados, atenção excelente com cada atleta e todo o cuidado humano — afinal, somos todos seres humanos, e nem sempre os treinos são sobre performar bem. Muitos deles são apenas para continuar e saber que somos capazes, e isso a assessoria sabe muito bem. Hoje, a corrida é muito mais que superação: além de ser o meu trabalho, é o lugar onde encontro a minha paz. Ela me mostra onde posso chegar e que sou capaz de superar os meus limites e alcançar meus sonhos, com esforço e dedicação. A corrida é um trabalho interminável, com a sensação inexplicável de sempre querer mais. Hoje eu sei que quero correr para o resto da minha vida. Além de performar, quero que ela continue sendo o melhor meio de deixar meu coração feliz e em paz. Que bom que eu comecei a correr. Que bom que eu dei o primeiro passo. Meu agradecimento sincero ao João Carlos Elisiário e a toda a equipe da Correr Viver, que me ajudam diariamente a alcançar meus objetivos.",
    stats: [
      { value: "2019", label: "começo da trajetória" },
      { value: "∞", label: "correr para a vida toda" },
    ],
  },
  {
    name: "Atleta da Correr Viver",
    role: "Disciplina, partilha e evolução",
    images: ["/testimonials/partilha-runner.png", "/testimonials/partilha-duo.png"],
    alts: ["Atleta da Correr Viver correndo em uma pista", "Dois atletas da Correr Viver correndo juntos"],
    quote: "A corrida, para mim, significa estar apaixonada. Você mergulha nesse processo e busca o que melhor te prepara para correr. A corrida é muito mais do que um esporte: é um meio de se disciplinar. Também significa ser resiliente, determinada e disciplinada, características que contribuem para qualquer área da nossa vida. Embora seja um esporte individual, quando buscamos uma assessoria enxergamos além de nós mesmos e percebemos a força de fazer parte de um grupo que busca os mesmos objetivos. Como toda família, a assessoria Correr Viver, para mim, significa PARTILHA. Você encontra nesse grande grupo as suas referências na corrida, e a minha evolução é consequência da orientação focada e individual do meu treinador. O professor João olha para o aluno como um atleta: ele nos permite SONHAR e nos prepara para REALIZAR. Meu muito obrigada ao João e à assessoria Correr Viver por este ano de 2026 — não só pelos resultados, mas pela amizade, pelo direcionamento e por me permitir me tornar uma pessoa melhor.",
    stats: [
      { value: "PARTILHA", label: "a força do grupo" },
      { value: "REALIZAR", label: "sonhos com direção" },
    ],
  },
  {
    name: "Fabiano",
    role: "Evolução dos 5 km às longas distâncias",
    images: ["/testimonials/fabiano-run.jpg"],
    alts: ["Fabiano correndo ao lado do treinador João Carlos Elisiário"],
    quote: "Entrei para a assessoria em janeiro de 2025 com o objetivo de evoluir nos 5 km. Eu já mantinha uma vida ativa e praticava esportes, mas era mais focado em musculação e quase sempre deixava o cardio de lado. Conheci a assessoria quando ela esteve na igreja que frequento, em razão de uma corrida que aconteceria na ocasião. Naquele dia, foi realizado um treino simulado e eu me identifiquei imediatamente com o grupo e com a forma como o João conduzia a equipe. Também foi um reencontro depois de muitos anos: conheci o João na época em que ele praticava marcha atlética, e jogávamos futebol juntos. Com o tempo, a vida levou cada um para um caminho diferente. Voltando ao simulado, gostei muito da energia e da alegria da galera durante o percurso. Ao mesmo tempo, percebi o quanto ainda precisava evoluir na corrida! Desde que entrei, fiz amizades e encontrei ótimas companhias para os treinos. Com o passar do tempo, comecei a perceber minha evolução a cada dia. O João e toda a equipe da Correr Viver são extremamente dedicados, atenciosos e acompanham de perto cada etapa do treinamento. Cada segundo conquistado é uma vitória não apenas individual, mas de toda a equipe, que celebra junto a evolução de cada atleta. O que começou como uma intenção de melhorar nos 5 km me levou a correr provas de 10 km, 21 km e até 28 km, em ritmos que eu jamais imaginei alcançar. Realmente, correr com acompanhamento faz toda a diferença, e contar com uma equipe tão engajada quanto a Correr Viver é fundamental para evoluir. Muito obrigado, João e equipe!",
    stats: [
      { value: "jan/25", label: "início na assessoria" },
      { value: "28 km", label: "maior distância" },
    ],
  },
  {
    name: "Priscila Vicente",
    role: "Superação, saúde e qualidade de vida",
    images: ["/testimonials/priscila-pista.jpg"],
    alts: ["Priscila Vicente correndo na pista"],
    quote: "A corrida transformou minha vida! Comecei a correr aos 37 anos. Até então, havia fumado por 21 anos e chegado a pesar 92 kg. A corrida foi muito além de uma mudança física: transformou minha mente, fortaleceu minha autoestima e me ensinou a enfrentar os desafios da vida com mais força e determinação. Em um período de isolamento social, encontrar um grupo para treinar me mostrou o quanto a convivência, as amizades e a interação social são importantes para nossa saúde emocional. A corrida melhorou meu humor e trouxe mais leveza à minha vida. O mais gratificante é perceber que minha mudança também inspirou outras pessoas. Minha irmã começou a correr aos 50 anos, e meus sobrinhos também se motivaram a praticar o esporte depois que eu comecei a correr. Sou muito grata ao professor João Carlos e a todos da assessoria Correr Viver. O João ensina muito mais do que corrida. Seus ensinamentos são para a vida! É um exemplo de profissional dedicado e apaixonado pelo que faz. Hoje, entendo que a corrida é muito mais do que um esporte: é meu momento de cuidado comigo mesma, com meu corpo e minha mente. É liberdade, superação e qualidade de vida!",
    stats: [
      { value: "37 anos", label: "quando começou" },
      { value: "92 kg", label: "ponto de partida" },
    ],
  },
];

function Logo({ inverse = false }: { inverse?: boolean }) {
  return <a href="#inicio" className={`brand brand--official ${inverse ? "brand--inverse" : ""}`} aria-label="Correr Viver — início">
    <Image className="brand-logo" src="/brand/correr-viver-logo.png" alt="Correr Viver — Assessoria em Corrida" width={140} height={72} priority={!inverse} />
  </a>;
}

function SectionIntro({ kicker, title, body, light = false }: { kicker: string; title: React.ReactNode; body?: string; light?: boolean }) {
  return <div className={`section-intro ${light ? "section-intro--light" : ""}`} data-reveal>
    <div className="kicker"><span className="kicker-line" />{kicker}</div>
    <h2>{title}</h2>
    {body && <p>{body}</p>}
  </div>;
}

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [selectedPlan, setSelectedPlan] = useState<string>(siteConfig.plans[0].name);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [heroOrder, setHeroOrder] = useState(initialHeroOrder);
  const [heroSlide, setHeroSlide] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", city: "Taubaté", level: "Estou começando", goal: "Começar a correr", modality: "Presencial" });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const carouselMotionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const motionQuery = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const shuffled = [...initialHeroOrder].sort(() => Math.random() - 0.5);
    let carouselTimer: number | undefined;
    if (carouselMotionQuery.matches) {
      setHeroOrder(shuffled);
      carouselTimer = window.setInterval(() => setHeroSlide((current) => (current + 1) % shuffled.length), 5200);
    }
    const timer = window.setTimeout(() => setLoaded(true), 850);
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", { y: 28, opacity: 0, duration: 0.8, stagger: 0.07, delay: 0.9, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, { y: motionQuery.matches ? 34 : 18, opacity: 0, duration: motionQuery.matches ? 0.9 : 0.45, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
      });
      if (motionQuery.matches) {
        gsap.to(".hero-image-stage", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".route-progress", { width: "100%", ease: "none", scrollTrigger: { trigger: ".methodology", start: "top 65%", end: "bottom 60%", scrub: true } });
      }
    }, heroRef);
    return () => { if (carouselTimer) window.clearInterval(carouselTimer); window.clearTimeout(timer); ctx.revert(); };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const whatsapp = (message: string) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
  const submitForm = (event: React.FormEvent) => {
    event.preventDefault();
    const message = `Olá, Correr Viver! Meu nome é ${form.name}. Meu WhatsApp é ${form.phone}. Sou de ${form.city}. Nível: ${form.level}. Objetivo: ${form.goal}. Tenho interesse na modalidade ${form.modality}.`;
    window.location.assign(whatsapp(message));
  };
  const heroPhoto = athleteCarousel[heroOrder[heroSlide % heroOrder.length]];

  return <main ref={heroRef}>
    <div className={`preloader ${loaded ? "preloader--done" : ""}`} aria-hidden={loaded}>
      <div className="preloader-inner"><span className="preloader-orbit orbit-blue" /><span className="preloader-orbit orbit-red" /><div className="preloader-mark">CV</div><p>correr <span>viver</span></p></div>
    </div>

    <header className={`site-header ${menuOpen ? "site-header--open" : ""}`}>
      <Logo />
      <nav className="desktop-nav" aria-label="Navegação principal">
        {["Sobre", "Assessoria", "Método", "Locais", "Equipe", "Depoimentos", "Contato"].map((item, index) => <a key={item} href={["#sobre", "#assessoria", "#metodo", "#locais", "#equipe", "#depoimentos", "#contato"][index]}>{item}</a>)}
      </nav>
      <a className="header-cta" href={whatsapp("Olá, Correr Viver! Quero começar a correr.")} target="_blank" rel="noreferrer">Quero começar <ArrowUpRight size={17} /></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>{menuOpen ? <X /> : <Menu />}</button>
      <div className="mobile-nav">{["Sobre", "Assessoria", "Método", "Locais", "Equipe", "Depoimentos", "Contato"].map((item, index) => <a key={item} onClick={closeMenu} href={["#sobre", "#assessoria", "#metodo", "#locais", "#equipe", "#depoimentos", "#contato"][index]}>{item}<ArrowUpRight size={17} /></a>)}</div>
    </header>

    <section className="hero" id="inicio">
      <div className="hero-image-stage"><Image key={heroPhoto.src} className="hero-image" src={heroPhoto.src} alt={heroPhoto.alt} fill priority sizes="100vw" /></div>
      <div className="hero-overlay" />
      <div className="hero-grid" />
      <div className="hero-copy page-pad">
        <p className="eyebrow"><span className="pulse-dot" /> Taubaté · Vale do Paraíba</p>
        <h1>Correr é<br /><span>viver.</span></h1>
        <p className="hero-description">Descubra o prazer da corrida, supere seus limites e evolua com orientação profissional — no seu ritmo, com uma equipe que corre junto.</p>
        <div className="hero-actions"><a className="button button--red" href="#contato">Quero fazer parte <ArrowUpRight size={18} /></a><a className="text-link text-link--light" href="#sobre">Conheça a assessoria <ArrowDownRight size={18} /></a></div>
      </div>
      <div className="hero-side-note">01 <span /> movimento contínuo</div>
      <div className="scroll-cue"><span>role para descobrir</span><ArrowDownRight size={18} /></div>
      <div className="hero-stamp"><span>CV</span><small>desde o<br />primeiro passo</small></div>
    </section>

    <div className="marquee" aria-label="Corrida, saúde, superação, disciplina, amizade, qualidade de vida"><div className="marquee-track"><span>corrida</span><i>•</i><strong>saúde</strong><i>•</i><span>superação</span><i>•</i><strong>disciplina</strong><i>•</i><span>amizade</span><i>•</i><strong>qualidade de vida</strong><i>•</i><span>corrida</span><i>•</i><strong>saúde</strong><i>•</i></div></div>

    <section className="about section-light page-pad" id="sobre">
      <div className="about-layout">
        <SectionIntro kicker="uma forma de viver" title={<>Mais do que correr.<br /><span>Uma forma de viver.</span></>} body="A Correr Viver é uma assessoria esportiva de Taubaté voltada ao desenvolvimento de pessoas por meio da corrida. Com orientação profissional, planejamento e acompanhamento, cada corredor encontra um caminho possível para evoluir." />
        <div className="about-statement" data-reveal><span>“</span><p>O treino começa no corpo, mas o que muda é a forma como você passa a ocupar a própria vida.</p><small>Correr Viver · Taubaté/SP</small></div>
      </div>
      <div className="about-foot" data-reveal><p><b>01</b> respeito ao seu ritmo</p><p><b>02</b> clareza no caminho</p><p><b>03</b> presença de equipe</p><a className="text-link" href="#metodo">Veja como funciona <MoveRight size={18} /></a></div>
    </section>

    <section className="coach section-blue page-pad">
      <div className="coach-photo"><Image src={siteConfig.coachImage} alt="Imagem editorial de treinador de corrida" fill sizes="(max-width: 720px) 80vw, 42vw" loading="lazy" /></div>
      <div className="coach-content" data-reveal><SectionIntro light kicker="quem corre ao seu lado" title={<>Conheça quem<br /><span>guia o caminho.</span></>} body="João Carlos Elisiário é o treinador responsável pela Correr Viver. A proposta é simples: unir orientação profissional, planejamento e acompanhamento para que cada pessoa encontre seu jeito de correr." /><div className="coach-credentials"><strong>João Carlos Elisiário</strong><span>Treinador responsável · {siteConfig.cref}</span><a className="text-link text-link--light" href={siteConfig.coachInstagram} target="_blank" rel="noreferrer">Instagram do treinador <Instagram size={17} /></a></div></div>
      <div className="coach-number">02<span>/</span>04</div>
    </section>

    <section className="services section-light page-pad" id="assessoria">
      <SectionIntro kicker="um treino com direção" title={<>Cada corredor.<br /><span>Um novo desafio.</span></>} body="Não existe uma única maneira de começar. Existe a próxima escolha certa para o seu momento." />
      <div className="service-list" data-reveal>{siteConfig.services.map((service, index) => <a className="service-row" href="#contato" key={service.title}><span className="service-index">0{index + 1}</span><span className="service-title">{service.title}</span><span className="service-tag">{service.tag}</span><span className="service-description">{service.description}</span><ArrowUpRight className="service-arrow" size={22} /></a>)}</div>
    </section>

    <section className="methodology section-red page-pad" id="metodo">
      <div className="method-head"><SectionIntro light kicker="o caminho" title={<>Seu ritmo.<br />Seu objetivo.<br /><span>Sua evolução.</span></>} /><p className="method-intro">A evolução não acontece em linha reta. Ela acontece quando o treino encontra a sua vida — e quando cada etapa faz sentido.</p></div>
      <div className="route"><div className="route-track"><div className="route-progress" /></div>{process.map((step) => <div className="route-step" key={step.number} data-reveal><div className="route-marker">{step.number}</div><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div>
    </section>

    <section className="locations section-light page-pad" id="locais">
      <SectionIntro kicker="onde a equipe se encontra" title={<>Encontre<br /><span>sua equipe.</span></>} body="Treinos presenciais em Taubaté e acompanhamento online para manter você em movimento, onde estiver." />
      <div className="location-grid" data-reveal>{siteConfig.locations.map((location, index) => <article className={`location-card location-card--${index + 1}`} key={location.name}><div className="location-art"><Image src={["/places/cti-track.png", "/places/sedes-park.png", "/places/taubate.png", "/places/online-coach.png"][index]} alt={["Pista de atletismo do CTI em Taubaté", "Área esportiva do Parque Municipal do Sedes", "Taubaté ao entardecer", "Treinador da Correr Viver acompanhando um treino"][index]} fill sizes="(max-width: 720px) 100vw, 25vw" loading="lazy" /><span>0{index + 1}</span></div><div className="location-info"><h3>{location.name}</h3><p>{location.city}</p><a href={location.map} target="_blank" rel="noreferrer">{index === 3 ? "Consultar disponibilidade" : "Ver no mapa"}<ExternalLink size={15} /></a></div></article>)}</div>
    </section>

    <section className="gallery section-ink page-pad" id="equipe">
      <div className="gallery-head"><SectionIntro light kicker="a comunidade" title={<>Juntos, vamos<br /><span>mais longe.</span></>} body="A corrida também é encontro: de pessoas, histórias, metas e novas versões de nós mesmos." /><a className="text-link text-link--light" href={siteConfig.instagram} target="_blank" rel="noreferrer">Acompanhe no Instagram <Instagram size={17} /></a></div>
      <div className="gallery-strip" data-reveal>{gallery.map((item, index) => <button className={`gallery-item gallery-item--${index + 1}`} key={item.src} onClick={() => setLightbox(index)} aria-label={`Abrir imagem ${item.label}`}><Image className="gallery-image" src={item.src} alt={item.alt} fill sizes="(max-width: 720px) 66vw, 25vw" loading="lazy" /><span className="gallery-label">{item.label}<ArrowUpRight size={17} /></span></button>)}</div>
    </section>

    <section className="testimonials section-light page-pad" id="depoimentos">
      <div className="testimonials-head"><SectionIntro kicker="histórias que movem" title={<>Resultados que<br /><span>começam por dentro.</span></>} body="Cada aluno tem um ponto de partida. O acompanhamento certo ajuda a transformar esforço em caminho, confiança e evolução." /><div className="testimonial-count"><strong>{String(testimonials.length).padStart(2, "0")}</strong><span>{testimonials.length === 1 ? "depoimento publicado" : "depoimentos publicados"}<br />mais histórias em breve</span></div></div>
      <div className="testimonial-stack" data-reveal>{testimonials.map((testimonial) => <article className="testimonial-card" key={testimonial.name}><div className={`testimonial-photo ${testimonial.images.length > 1 ? "testimonial-photo--split" : ""}`}>{testimonial.images.map((image, imageIndex) => <div className="testimonial-photo-frame" key={image}><Image src={image} alt={testimonial.alts[imageIndex]} fill sizes={testimonial.images.length > 1 ? "(max-width: 720px) 50vw, 23vw" : "(max-width: 720px) 100vw, 46vw"} loading="lazy" /></div>)}<span>uma história real</span></div><div className="testimonial-body"><div className="testimonial-topline"><span>Taubaté · SP</span><span>comunidade Correr Viver</span></div><blockquote>“{testimonial.quote}”</blockquote><div className="testimonial-stats">{testimonial.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div><div className="testimonial-byline"><strong>{testimonial.name}</strong><span>{testimonial.role}</span></div></div></article>)}</div>
    </section>

    <section className="plans section-light page-pad" id="planos">
      <SectionIntro kicker="o próximo passo" title={<>Comece a sua<br /><span>próxima conquista.</span></>} body="Escolha o formato que combina com sua rotina. A conversa começa no WhatsApp." />
      <div className="plan-grid" data-reveal>{siteConfig.plans.map((plan, index) => <article className={`plan-card ${selectedPlan === plan.name ? "plan-card--active" : ""}`} key={plan.name} onMouseEnter={() => setSelectedPlan(plan.name)}><div className="plan-top"><span>0{index + 1}</span><Check size={18} /></div><h3>{plan.name}</h3><p>{plan.note}</p><a className="button button--outline" href={whatsapp(`Olá, Correr Viver! Tenho interesse no plano ${plan.name}.`)} target="_blank" rel="noreferrer">Consultar pelo WhatsApp <ArrowUpRight size={17} /></a></article>)}</div>
    </section>

    {siteConfig.book.enabled && <section className="book section-blue page-pad"><div className="book-cover"><Image src="/book/correr-viver-book.png" alt={`Capa do livro ${siteConfig.book.title}`} fill sizes="(max-width: 720px) 74vw, 350px" /></div><div className="book-copy" data-reveal><SectionIntro light kicker="um livro para levar consigo" title={<>Correr Viver.<br /><span>Para a vida toda.</span></>} body="Experiências, histórias e aprendizados relacionados à corrida em uma edição de João Carlos Elisiário de Almeida." /><div className="book-meta"><span>Cabral</span><span>ISBN {siteConfig.book.isbn}</span><span>{siteConfig.book.pages}</span></div>{siteConfig.book.link ? <a className="button button--white" href={siteConfig.book.link} target="_blank" rel="noreferrer">Conheça o livro <ArrowUpRight size={17} /></a> : <p className="pending-note">Link oficial de compra a confirmar.</p>}</div></section>}

    <section className="faq section-light page-pad"><SectionIntro kicker="dúvidas comuns" title={<>Antes do primeiro<br /><span>passo.</span></>} /><div className="faq-list" data-reveal>{siteConfig.faq.map((item, index) => <div className={`faq-item ${activeFaq === index ? "faq-item--open" : ""}`} key={item.question}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>{item.question}</span><ChevronDown size={19} /></button><div className="faq-answer"><p>{item.answer}</p></div></div>)}</div></section>

    <section className="contact section-red page-pad" id="contato"><div className="contact-top"><div><div className="kicker kicker--light"><span className="kicker-line" />pronto para começar?</div><h2>Toda grande<br />conquista começa<br /><span>com um passo.</span></h2></div><p>Não importa se você está começando ou buscando novos desafios. Encontre seu ritmo e venha correr com a gente.</p></div><form className="contact-form" onSubmit={submitForm}><label>Seu nome<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Como podemos chamar você?" /></label><label>WhatsApp<input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="(00) 00000-0000" /></label><label>Cidade<input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label><label>Nível de experiência<select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}><option>Estou começando</option><option>Já corro regularmente</option><option>Tenho experiência em provas</option></select></label><label>Seu objetivo<select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })}><option>Começar a correr</option><option>Qualidade de vida</option><option>Melhorar condicionamento</option><option>Correr 5 KM</option><option>Correr 10 KM</option><option>Correr 21 KM</option><option>Correr 42 KM</option><option>Melhorar performance</option></select></label><label>Modalidade desejada<select value={form.modality} onChange={(e) => setForm({ ...form, modality: e.target.value })}><option>Presencial</option><option>Online</option><option>Quero entender as opções</option></select></label><button className="button button--dark form-submit" type="submit">Enviar para o WhatsApp <ArrowUpRight size={18} /></button></form></section>

    <footer className="footer page-pad"><div className="footer-main"><Logo inverse /><div className="footer-sign"><strong>Correr Viver</strong><span>Assessoria esportiva em Taubaté/SP</span><span>{siteConfig.responsible} · {siteConfig.cref}</span></div><div className="footer-contact"><a href={whatsapp("Olá, Correr Viver!")} target="_blank" rel="noreferrer"><MessageCircle size={17} /> {siteConfig.phone}</a><a href={siteConfig.instagram} target="_blank" rel="noreferrer"><Instagram size={17} /> @assessoriacorrerviver</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Correr Viver. Todos os direitos reservados.</span><span>Desenvolvido por <b>DBTECNOLOGIA</b></span><a href="#inicio">Voltar ao início <ArrowUpRight size={15} /></a></div></footer>

    {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Visualização da galeria" onClick={() => setLightbox(null)}><button onClick={() => setLightbox(null)} aria-label="Fechar visualização"><X /></button><div className="lightbox-image" onClick={(e) => e.stopPropagation()} style={{ backgroundImage: `url(${gallery[lightbox].src})` }} /><span>{gallery[lightbox].label}</span></div>}
    <a className="whatsapp-float" href={whatsapp("Olá, Correr Viver! Quero saber mais sobre a assessoria.")} target="_blank" rel="noreferrer" aria-label="Falar com a Correr Viver pelo WhatsApp"><svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.49 2 2 6.48 2 12.02c0 1.77.46 3.44 1.34 4.94L2 22l5.19-1.36A9.98 9.98 0 0 0 12.04 22C17.56 22 22 17.52 22 12S17.56 2 12.04 2Zm0 18.18c-1.56 0-3.09-.42-4.42-1.21l-.32-.19-3.08.81.82-3-.21-.33a8.19 8.19 0 1 1 7.21 3.92Zm4.49-6.14c-.25-.13-1.48-.73-1.71-.81-.23-.09-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.29.19-.54.06-.25-.13-1.03-.38-1.96-1.21-.72-.64-1.21-1.43-1.35-1.68-.14-.25-.01-.39.11-.52.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.57-1.37-.78-1.88-.21-.5-.42-.43-.57-.44h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.02 2.59c.13.17 1.76 2.69 4.26 3.77.6.26 1.08.41 1.45.53.61.19 1.17.16 1.61.1.49-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" /></svg><span>WhatsApp</span></a>
  </main>;
}


