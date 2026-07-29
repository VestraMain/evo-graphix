"use client";

import { FormEvent, useEffect, useState } from "react";

type Language = "es" | "en";

type InstagramWindow = Window & {
  instgrm?: {
    Embeds?: {
      process: () => void;
    };
  };
};

const copy = {
  es: {
    nav: ["Servicios", "Wraps", "Instagram", "Proceso", "Contacto"],
    eyebrow: "EVO GRAPHIX · DENVER",
    heroTop: "TU MARCA.",
    heroAccent: "EN MOVIMIENTO.",
    heroBody:
      "Wraps, impresión y bordado premium hechos en Denver para marcas que quieren ser imposibles de ignorar.",
    quote: "Cotiza gratis",
    projects: "Ver proyectos",
    shipping: "Envíos a todo EE.UU.",
    location: "Denver, CO",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    ticker: [
      "CAR WRAPS",
      "FOOD TRUCK WRAPS",
      "GRAN FORMATO",
      "SERIGRAFÍA",
      "BORDADO",
    ],
    servicesLabel: "TODO LO QUE TU MARCA NECESITA",
    servicesTitle: "De una idea a algo imposible de ignorar.",
    servicesIntro:
      "Diseñamos, producimos e instalamos soluciones visuales con acabados profesionales y atención a cada detalle.",
    services: [
      {
        number: "01",
        title: "Wraps vehiculares",
        body: "Autos, vans, camionetas, trailers y flotillas convertidos en publicidad que se mueve contigo.",
        note: "Cobertura completa o parcial",
      },
      {
        number: "02",
        title: "Food truck wraps",
        body: "Diseños que abren el apetito, atraen miradas y hacen que tu cocina móvil se vuelva inolvidable.",
        note: "Diseño + impresión + instalación",
      },
      {
        number: "03",
        title: "Impresión gran formato",
        body: "Banners, gráficos para ventanas y paredes, señalización y piezas de alto impacto.",
        note: "Interior y exterior",
      },
      {
        number: "04",
        title: "Serigrafía",
        body: "Color nítido y resistente para playeras, uniformes, campañas, eventos y mercancía.",
        note: "Desde equipos hasta marcas",
      },
      {
        number: "05",
        title: "Bordado premium",
        body: "Gorras, polos, chamarras y uniformes con textura, precisión y una presencia más profesional.",
        note: "Acabado duradero",
      },
      {
        number: "06",
        title: "Impresión digital",
        body: "Stickers, decals, etiquetas y materiales promocionales creados para verse impecables.",
        note: "Formatos personalizados",
      },
    ],
    eventsLabel: "PRESENCIA QUE SE NOTA",
    eventsTitle: "Tu marca lista para cualquier evento.",
    eventsIntro:
      "Diseñamos y producimos sistemas completos para expos, festivales, activaciones y eventos corporativos. Todo coordinado, transportable y listo para destacar.",
    eventDisplays: [
      {
        title: "Stands y exhibidores",
        body: "Muros gráficos, mostradores y estructuras visuales para crear un espacio que atrae y vende.",
        image: "/assets/expo-booth.png",
        alt: "Stand de exposición premium con gráficos personalizados",
      },
      {
        title: "Carpas y activaciones",
        body: "Carpas, manteles, banderas y displays coordinados para eventos al aire libre y campañas móviles.",
        image: "/assets/pop-up-display.png",
        alt: "Carpa promocional y displays gráficos para evento",
      },
      {
        title: "Banners y backdrops",
        body: "Retráctiles, step-and-repeat, señalización y fondos fotográficos con acabado profesional.",
        image: "/assets/banner-backdrop.png",
        alt: "Banners y backdrop personalizados para evento corporativo",
      },
    ],
    eventsCta: "Cotizar displays para mi evento",
    wrapLabel: "WRAPS QUE TRABAJAN POR TU NEGOCIO",
    wrapTitle: "Tu vehículo no solo transporta. Vende.",
    wrapBody:
      "Convertimos cada recorrido en una oportunidad para que te reconozcan. Desde el concepto hasta la instalación final, cuidamos el color, los cortes y cada curva.",
    wrapTags: ["Autos", "Vans", "Flotillas", "Food trucks", "Trailers"],
    wrapCta: "Quiero envolver mi vehículo",
    wrapCaption: "COBERTURA COMPLETA · DISEÑO PERSONALIZADO",
    qualityLabel: "PRODUCCIÓN BAJO UN MISMO TECHO",
    qualityTitle: "Se ve premium porque está hecho con precisión.",
    qualityBody:
      "Impresión, serigrafía y bordado con un mismo estándar: color fuerte, detalles limpios y una presentación que eleva tu marca.",
    qualityPoints: [
      "Materiales seleccionados para cada aplicación",
      "Revisión de arte antes de producir",
      "Atención local y envíos nacionales",
    ],
    qualityCta: "Explorar servicios",
    instagramLabel: "TRABAJO REAL · PROCESO REAL",
    instagramTitle: "Síguenos en Instagram.",
    instagramIntro:
      "Mira nuestros proyectos más recientes, instalaciones, procesos de producción y transformaciones antes y después.",
    instagramFollow: "Seguir @evo.graphix",
    instagramProfile: "Perfil oficial",
    instagramFallback: "Ver los proyectos más recientes en Instagram",
    instagramVisual: "Wraps, impresión y bordado desde Denver",
    processLabel: "ASÍ HACEMOS QUE SUCEDA",
    processTitle: "Claro. Ágil. Sin complicaciones.",
    process: [
      {
        number: "01",
        title: "Cuéntanos",
        body: "Comparte tu idea, medidas, vehículo o producto y el resultado que buscas.",
      },
      {
        number: "02",
        title: "Diseñamos",
        body: "Creamos una solución visual alineada a tu marca y lista para producir.",
      },
      {
        number: "03",
        title: "Producimos",
        body: "Imprimimos, bordamos o preparamos tus piezas con control de calidad.",
      },
      {
        number: "04",
        title: "Entregamos",
        body: "Instalamos en Denver o enviamos tu proyecto a cualquier parte de EE.UU.",
      },
    ],
    nationalEyebrow: "DE DENVER PARA TODO EE.UU.",
    nationalTitle: "Tu próxima gran impresión empieza aquí.",
    nationalBody:
      "Ya sea un food truck completo, la imagen de tu flotilla o uniformes para todo tu equipo, estamos listos para darle forma.",
    formTitle: "Cuéntanos qué quieres crear.",
    formIntro:
      "Completa lo esencial y prepararemos tu solicitud para enviarla directamente por mensaje.",
    fields: {
      name: "Nombre",
      phone: "Teléfono",
      service: "Servicio",
      details: "Cuéntanos sobre tu proyecto",
      select: "Selecciona una opción",
    },
    formServices: [
      "Car wrap",
      "Food truck wrap",
      "Gran formato",
      "Serigrafía",
      "Bordado",
      "Impresión digital",
      "Displays para eventos",
      "Otro",
    ],
    send: "Solicitar cotización",
    notice: "Abriremos tu aplicación de mensajes con la información del proyecto.",
    direct: "¿Prefieres hablar?",
    call: "Llámanos",
    visit: "Visítanos",
    follow: "Síguenos",
    footerLine: "Impresión digital · Serigrafía · Bordado · Wraps",
    rights: "EVO Graphix. Todos los derechos reservados.",
    carAlt: "Vehículo comercial con wrap personalizado en turquesa y rojo",
    productionAlt:
      "Proceso de bordado, serigrafía y producción de vinil en el taller",
  },
  en: {
    nav: ["Services", "Wraps", "Instagram", "Process", "Contact"],
    eyebrow: "EVO GRAPHIX · DENVER",
    heroTop: "YOUR BRAND.",
    heroAccent: "IN MOTION.",
    heroBody:
      "Premium wraps, printing and embroidery made in Denver for brands that want to be impossible to ignore.",
    quote: "Get a free quote",
    projects: "View projects",
    shipping: "Shipping across the U.S.",
    location: "Denver, CO",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    ticker: [
      "CAR WRAPS",
      "FOOD TRUCK WRAPS",
      "LARGE FORMAT",
      "SCREEN PRINTING",
      "EMBROIDERY",
    ],
    servicesLabel: "EVERYTHING YOUR BRAND NEEDS",
    servicesTitle: "From an idea to impossible to ignore.",
    servicesIntro:
      "We design, produce and install visual solutions with professional finishes and careful attention to every detail.",
    services: [
      {
        number: "01",
        title: "Vehicle wraps",
        body: "Cars, vans, trucks, trailers and fleets transformed into advertising that moves with you.",
        note: "Full or partial coverage",
      },
      {
        number: "02",
        title: "Food truck wraps",
        body: "Designs that spark appetites, attract attention and make your mobile kitchen unforgettable.",
        note: "Design + print + installation",
      },
      {
        number: "03",
        title: "Large-format printing",
        body: "Banners, window and wall graphics, signage and high-impact visual pieces.",
        note: "Indoor and outdoor",
      },
      {
        number: "04",
        title: "Screen printing",
        body: "Crisp, durable color for shirts, uniforms, campaigns, events and merchandise.",
        note: "From teams to brands",
      },
      {
        number: "05",
        title: "Premium embroidery",
        body: "Caps, polos, jackets and uniforms with texture, precision and a more professional presence.",
        note: "A lasting finish",
      },
      {
        number: "06",
        title: "Digital printing",
        body: "Stickers, decals, labels and promotional materials created to look flawless.",
        note: "Custom formats",
      },
    ],
    eventsLabel: "A PRESENCE PEOPLE NOTICE",
    eventsTitle: "Your brand, ready for any event.",
    eventsIntro:
      "We design and produce complete display systems for expos, festivals, activations and corporate events. Coordinated, portable and built to stand out.",
    eventDisplays: [
      {
        title: "Booths and displays",
        body: "Graphic walls, counters and visual structures that create a space designed to attract and sell.",
        image: "/assets/expo-booth.png",
        alt: "Premium trade show booth with custom graphics",
      },
      {
        title: "Tents and activations",
        body: "Tents, table covers, flags and coordinated displays for outdoor events and mobile campaigns.",
        image: "/assets/pop-up-display.png",
        alt: "Promotional event tent and custom graphic displays",
      },
      {
        title: "Banners and backdrops",
        body: "Retractable banners, step-and-repeat walls, signage and photo backdrops with a professional finish.",
        image: "/assets/banner-backdrop.png",
        alt: "Custom banners and backdrop for a corporate event",
      },
    ],
    eventsCta: "Quote displays for my event",
    wrapLabel: "WRAPS THAT WORK FOR YOUR BUSINESS",
    wrapTitle: "Your vehicle doesn’t just drive. It sells.",
    wrapBody:
      "We turn every route into a chance to be recognized. From concept to final installation, we focus on color, clean cuts and every curve.",
    wrapTags: ["Cars", "Vans", "Fleets", "Food trucks", "Trailers"],
    wrapCta: "I want to wrap my vehicle",
    wrapCaption: "FULL COVERAGE · CUSTOM DESIGN",
    qualityLabel: "PRODUCTION UNDER ONE ROOF",
    qualityTitle: "It looks premium because it’s made with precision.",
    qualityBody:
      "Printing, screen printing and embroidery held to one standard: bold color, clean details and a presentation that elevates your brand.",
    qualityPoints: [
      "Materials selected for every application",
      "Artwork review before production",
      "Local service and nationwide shipping",
    ],
    qualityCta: "Explore services",
    instagramLabel: "REAL WORK · REAL PROCESS",
    instagramTitle: "Follow us on Instagram.",
    instagramIntro:
      "See our latest projects, installations, production process and before-and-after transformations.",
    instagramFollow: "Follow @evo.graphix",
    instagramProfile: "Official profile",
    instagramFallback: "View the latest projects on Instagram",
    instagramVisual: "Wraps, printing and embroidery from Denver",
    processLabel: "HOW WE MAKE IT HAPPEN",
    processTitle: "Clear. Fast. No unnecessary friction.",
    process: [
      {
        number: "01",
        title: "Tell us",
        body: "Share your idea, dimensions, vehicle or product and the result you need.",
      },
      {
        number: "02",
        title: "We design",
        body: "We create a visual solution aligned with your brand and ready to produce.",
      },
      {
        number: "03",
        title: "We produce",
        body: "We print, embroider or prepare every piece with quality control.",
      },
      {
        number: "04",
        title: "We deliver",
        body: "We install in Denver or ship your project anywhere in the U.S.",
      },
    ],
    nationalEyebrow: "FROM DENVER TO THE ENTIRE U.S.",
    nationalTitle: "Your next big impression starts here.",
    nationalBody:
      "Whether it’s a complete food truck, your fleet identity or uniforms for the whole team, we’re ready to bring it to life.",
    formTitle: "Tell us what you want to create.",
    formIntro:
      "Complete the essentials and we’ll prepare your request to send directly by message.",
    fields: {
      name: "Name",
      phone: "Phone",
      service: "Service",
      details: "Tell us about your project",
      select: "Choose an option",
    },
    formServices: [
      "Car wrap",
      "Food truck wrap",
      "Large format",
      "Screen printing",
      "Embroidery",
      "Digital printing",
      "Event displays",
      "Other",
    ],
    send: "Request a quote",
    notice: "We’ll open your messaging app with the project details.",
    direct: "Prefer to talk?",
    call: "Call us",
    visit: "Visit us",
    follow: "Follow us",
    footerLine: "Digital printing · Screen printing · Embroidery · Wraps",
    rights: "EVO Graphix. All rights reserved.",
    carAlt: "Commercial vehicle with a custom turquoise and red wrap",
    productionAlt:
      "Embroidery, screen printing and vinyl production process in the workshop",
  },
} as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("es");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formNotice, setFormNotice] = useState(false);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const instagramWindow = window as InstagramWindow;
    const processEmbeds = () => instagramWindow.instgrm?.Embeds?.process();
    const existingScript = document.getElementById("instagram-embed-script");

    if (existingScript) {
      existingScript.addEventListener("load", processEmbeds);
      processEmbeds();
      return () => existingScript.removeEventListener("load", processEmbeds);
    }

    const script = document.createElement("script");
    script.id = "instagram-embed-script";
    script.async = true;
    script.src = "https://www.instagram.com/embed.js";
    script.addEventListener("load", processEmbeds);
    document.body.appendChild(script);

    return () => script.removeEventListener("load", processEmbeds);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const service = String(data.get("service") ?? "");
    const details = String(data.get("details") ?? "");
    const message =
      language === "es"
        ? `Hola EVO Graphix. Soy ${name}. Me interesa: ${service}. Mi teléfono es ${phone}. Detalles: ${details || "Por definir"}.`
        : `Hi EVO Graphix. I'm ${name}. I'm interested in: ${service}. My phone is ${phone}. Details: ${details || "To be discussed"}.`;

    setFormNotice(true);
    window.location.href = `sms:+17203315621?body=${encodeURIComponent(message)}`;
  }

  const navTargets = ["servicios", "wraps", "instagram", "proceso", "contacto"];

  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="EVO Graphix — inicio">
          <img
            src="/assets/evo-graphix-logo.jpg"
            alt="EVO Graphix"
            width="240"
            height="120"
          />
        </a>

        <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
          {t.nav.map((item, index) => (
            <a
              key={item}
              href={`#${navTargets[index]}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div
            className="language-switch"
            aria-label={
              language === "es" ? "Seleccionar idioma" : "Select language"
            }
          >
            <button
              className={language === "es" ? "active" : ""}
              onClick={() => setLanguage("es")}
              aria-pressed={language === "es"}
            >
              ES
            </button>
            <span>/</span>
            <button
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
          </div>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-image" aria-hidden="true">
          <img src="/assets/hero-food-truck.png" alt="" />
        </div>
        <div className="hero-texture" aria-hidden="true" />
        <div className="hero-sweep" aria-hidden="true" />

        <div className="hero-content">
          <div className="eyebrow">
            <span>{t.eyebrow}</span>
            <i />
            <b />
          </div>
          <h1>
            <span>{t.heroTop}</span>
            <strong>{t.heroAccent}</strong>
          </h1>
          <p className="hero-copy">{t.heroBody}</p>
          <div className="hero-ctas">
            <a className="button button-primary" href="#contacto">
              {t.quote}
              <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href="#wraps">
              {t.projects}
              <span aria-hidden="true">↘</span>
            </a>
          </div>
          <div className="proof-row">
            <div>
              <span className="proof-icon" aria-hidden="true">
                ◇
              </span>
              {t.shipping}
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=1005+Federal+Blvd+Denver+CO+80204"
              target="_blank"
              rel="noreferrer"
            >
              <span className="proof-icon" aria-hidden="true">
                ◎
              </span>
              {t.location}
            </a>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...t.ticker, ...t.ticker].map((item, index) => (
            <span key={`${item}-${index}`}>
              {item}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <section className="services-section section-pad" id="servicios">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">{t.servicesLabel}</p>
          <h2>{t.servicesTitle}</h2>
          <p className="section-intro">{t.servicesIntro}</p>
        </div>

        <div className="service-grid">
          {t.services.map((service, index) => (
            <article
              className={`service-card ${index < 2 ? "service-featured" : ""}`}
              key={service.number}
              data-reveal
            >
              <div className="service-topline">
                <span>{service.number}</span>
                <i aria-hidden="true">↗</i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
              <small>{service.note}</small>
              <div className="card-slashes" aria-hidden="true">
                <b />
                <b />
                <b />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="events-section section-pad" id="eventos">
        <div className="events-heading" data-reveal>
          <div>
            <p className="section-kicker">{t.eventsLabel}</p>
            <h2>{t.eventsTitle}</h2>
          </div>
          <div>
            <p>{t.eventsIntro}</p>
            <a className="text-link" href="#contacto">
              {t.eventsCta}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="events-grid">
          {t.eventDisplays.map((display, index) => (
            <article className="event-card" key={display.title} data-reveal>
              <div className="event-card-image">
                <img src={display.image} alt={display.alt} />
                <span>0{index + 1}</span>
              </div>
              <div className="event-card-copy">
                <h3>{display.title}</h3>
                <p>{display.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap-section" id="wraps">
        <div className="wrap-media" data-reveal>
          <img src="/assets/car-wrap.png" alt={t.carAlt} />
          <div className="wrap-media-grid" aria-hidden="true" />
          <p>{t.wrapCaption}</p>
        </div>
        <div className="wrap-content" data-reveal>
          <p className="section-kicker">{t.wrapLabel}</p>
          <h2>{t.wrapTitle}</h2>
          <p>{t.wrapBody}</p>
          <div className="tag-row">
            {t.wrapTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <a className="text-link" href="#contacto">
            {t.wrapCta}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="quality-section section-pad">
        <div className="quality-copy" data-reveal>
          <p className="section-kicker">{t.qualityLabel}</p>
          <h2>{t.qualityTitle}</h2>
          <p>{t.qualityBody}</p>
          <ul>
            {t.qualityPoints.map((point) => (
              <li key={point}>
                <span aria-hidden="true">✦</span>
                {point}
              </li>
            ))}
          </ul>
          <a className="text-link" href="#servicios">
            {t.qualityCta}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="quality-image" data-reveal>
          <img src="/assets/print-embroidery.png" alt={t.productionAlt} />
          <div className="quality-badge">
            <strong>PREMIUM</strong>
            <span>PRINT · STITCH · WRAP</span>
          </div>
        </div>
      </section>

      <section className="instagram-section section-pad" id="instagram">
        <div className="instagram-heading" data-reveal>
          <div>
            <p className="section-kicker">{t.instagramLabel}</p>
            <h2>{t.instagramTitle}</h2>
          </div>
          <div>
            <p>{t.instagramIntro}</p>
            <a
              className="instagram-heading-link"
              href="https://www.instagram.com/evo.graphix/"
              target="_blank"
              rel="noreferrer"
            >
              {t.instagramFollow}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="instagram-layout">
          <a
            className="instagram-visual"
            href="https://www.instagram.com/evo.graphix/"
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            <img src="/assets/car-wrap.png" alt={t.carAlt} />
            <div className="instagram-visual-grid" aria-hidden="true" />
            <div className="instagram-visual-copy">
              <span className="instagram-glyph" aria-hidden="true">
                ◎
              </span>
              <small>{t.instagramVisual}</small>
              <strong>@evo.graphix</strong>
              <b>
                {t.instagramFollow}
                <span aria-hidden="true">↗</span>
              </b>
            </div>
          </a>

          <div className="instagram-embed-shell" data-reveal>
            <div className="instagram-embed-top">
              <span className="instagram-avatar">E</span>
              <div>
                <strong>@evo.graphix</strong>
                <small>{t.instagramProfile}</small>
              </div>
              <span className="instagram-status" aria-hidden="true" />
            </div>
            <blockquote
              className="instagram-media"
              data-instgrm-permalink="https://www.instagram.com/evo.graphix/"
              data-instgrm-version="14"
            >
              <a
                href="https://www.instagram.com/evo.graphix/"
                target="_blank"
                rel="noreferrer"
              >
                {t.instagramFallback}
              </a>
            </blockquote>
            <a
              className="instagram-fallback-link"
              href="https://www.instagram.com/evo.graphix/"
              target="_blank"
              rel="noreferrer"
            >
              {t.instagramFallback}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="process-section section-pad" id="proceso">
        <div className="section-heading process-heading" data-reveal>
          <p className="section-kicker">{t.processLabel}</p>
          <h2>{t.processTitle}</h2>
        </div>
        <div className="process-grid">
          {t.process.map((step) => (
            <article key={step.number} data-reveal>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="national-section">
        <div className="national-art" aria-hidden="true">
          <span>EVO</span>
        </div>
        <div className="national-copy" data-reveal>
          <p>{t.nationalEyebrow}</p>
          <h2>{t.nationalTitle}</h2>
          <span>{t.nationalBody}</span>
        </div>
        <a className="button button-dark" href="#contacto">
          {t.quote}
          <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="contact-section section-pad" id="contacto">
        <div className="contact-copy" data-reveal>
          <p className="section-kicker">LET&apos;S CREATE</p>
          <h2>{t.formTitle}</h2>
          <p>{t.formIntro}</p>

          <div className="contact-options">
            <a href="tel:+17203315621">
              <small>{t.call}</small>
              <strong>720 331-5621</strong>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=1005+Federal+Blvd+Denver+CO+80204"
              target="_blank"
              rel="noreferrer"
            >
              <small>{t.visit}</small>
              <strong>1005 Federal Blvd<br />Denver, CO 80204</strong>
            </a>
            <a
              href="https://www.instagram.com/evo.graphix/"
              target="_blank"
              rel="noreferrer"
            >
              <small>{t.follow}</small>
              <strong>@evo.graphix</strong>
            </a>
          </div>
        </div>

        <form className="quote-form" onSubmit={handleSubmit} data-reveal>
          <div className="field-row">
            <label>
              <span>{t.fields.name}</span>
              <input name="name" type="text" required autoComplete="name" />
            </label>
            <label>
              <span>{t.fields.phone}</span>
              <input name="phone" type="tel" required autoComplete="tel" />
            </label>
          </div>
          <label>
            <span>{t.fields.service}</span>
            <select name="service" required defaultValue="">
              <option value="" disabled>
                {t.fields.select}
              </option>
              {t.formServices.map((service) => (
                <option value={service} key={service}>
                  {service}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{t.fields.details}</span>
            <textarea name="details" rows={5} />
          </label>
          <button className="button button-primary form-button" type="submit">
            {t.send}
            <span aria-hidden="true">↗</span>
          </button>
          <p className="form-notice" aria-live="polite">
            {formNotice ? t.notice : `${t.direct} 720 331-5621`}
          </p>
        </form>
      </section>

      <footer>
        <a className="footer-logo" href="#inicio" aria-label="EVO Graphix">
          <img
            src="/assets/evo-graphix-logo.jpg"
            alt="EVO Graphix"
            width="240"
            height="120"
          />
        </a>
        <p>{t.footerLine}</p>
        <div>
          <span>© {new Date().getFullYear()} {t.rights}</span>
          <a href="tel:+17203315621">720 331-5621</a>
          <a
            href="https://www.instagram.com/evo.graphix/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
