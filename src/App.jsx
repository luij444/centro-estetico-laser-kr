
import { useState } from "react";

import {
  Menu,
  X,
  Sparkles,
  CalendarDays,
  ArrowRight,
  MapPin,
  Clock,
  MessageCircle
} from "lucide-react";

import "./App.css";

// ICONO DE INSTAGRAM
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

// ICONO DE FACEBOOK
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24"
      fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.6 1.6-1.6h1.7V3.5c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2H7v3.1h2.8v8h3.7Z" />
    </svg>
  );
}

// ICONO DE TIKTOK
function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24"
      fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 0 1-2.9 2.9 2.9 2.9 0 0 1-2.9-2.9 2.9 2.9 0 0 1 2.9-2.9c.3 0 .6.05.88.14V9.38a6.4 6.4 0 0 0-.88-.06 6.35 6.35 0 1 0 6.35 6.35V8.7a8.2 8.2 0 0 0 4.8 1.54V6.8a4.85 4.85 0 0 1-1.03-.11Z" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappNumber = "573052061552";

  const whatsappLink = (treatment) => {
    const message = `Hola, estoy interesado/a en ${treatment}. Me gustaría recibir más información.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  // ENVÍO DE RESERVAS POR WHATSAPP
  const handleBookingSubmit = (e) => {
    e.preventDefault();

    const formElement = e.currentTarget;
    const form = new FormData(formElement);

    const nombre = form.get("nombre");
    const servicio = form.get("servicio");
    const fecha = form.get("fecha");
    const hora = form.get("hora");

    const texto = `Hola, quiero solicitar una cita en Centro Estético Láser KR.

Nombre: ${nombre}
Tratamiento: ${servicio}
Día: ${fecha}
Hora: ${hora}

Quedo pendiente de la confirmación de mi cita.`;

    const enlace = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(texto)}`;

    window.open(enlace, "_blank", "noopener,noreferrer");
    formElement.reset();
  };

  // SERVICIOS
  const services = [
    {
      name: "Tratamientos faciales",
      icon: "✨",
      image: "/fotos/facial.jpeg",
      treatments: [
        { name: "Facial con bioestimuladores", price: "Desde $120.000" },
        { name: "Hollywood Peel láser", price: "$150.000" },
        { name: "Facial piel luminosa (Glow Skin)", price: "Desde $80.000" },
        { name: "Limpieza facial profunda", price: "Desde $80.000" },
        { name: "Dermapen", price: "Desde $80.000" }
      ]
    },
    {
      name: "Tratamientos reductores",
      icon: "✨",
      image: "/fotos/reductor.png",
      treatments: [
        { name: "Maderoterapia", price: "$60.000" },
        { name: "Maderoterapia + fajón térmico", price: "$80.000" },
        { name: "Aparatología reductora + ampolla quemadora", price: "$100.000" }
      ]
    },
    {
      name: "Depilación láser",
      icon: "✨",
      image: "/fotos/depilacionlaser.jpeg",
      treatments: [
        { name: "Sesiones de depilación láser", price: "Desde $99.900" },
        { name: "Paquete de 1 zona (3 zonas)", price: "$399.900" }
      ]
    },
    {
      name: "Micropigmentación",
      icon: "✨",
      image: "/fotos/cejas.png",
      treatments: [
        { name: "Micropigmentación de cejas", price: "$150.000" }
      ]
    },
    {
      name: "Rejuvenecimiento láser",
      icon: "✨",
      image: "/fotos/reju.png",
      treatments: [
        { name: "Sesión de rejuvenecimiento láser", price: "$150.000" }
      ]
    },
    {
      name: "Pestañas",
      icon: "✨",
      image: "/fotos/pestañas.jpeg",
      treatments: [
        { name: "Efecto Wispy punto a punto", price: "Desde $30.000" },
        { name: "Efectos personalizados", price: "Desde $30.000" }
      ]
    },
    {
      name: "Remoción",
      icon: "✨",
      image: "/fotos/tatto.png",
      treatments: [
        { name: "Sesión de remoción de cejas", price: "$200.000" },
        { name: "Remoción de tatuajes", price: "Desde $100.000" }
      ]
    }
  ];


  const logo = (
    <img
      src="/logo-kr.webp"
      alt="Centro Estético Láser KR"
      className="logo-kr"
    />
  );

  return (
    <div className="website">

      {/* NAVEGACIÓN */}
      <header className="navbar">
        <a href="#inicio" className="logo">{logo}</a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#inicio" onClick={() => setMenuOpen(false)}>Inicio</a>
          <a href="#nosotros" onClick={() => setMenuOpen(false)}>Nosotros</a>
          <a href="#servicios" onClick={() => setMenuOpen(false)}>Servicios</a>
          <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
          <a href="#reservas" className="nav-button" onClick={() => setMenuOpen(false)}>
            Reservar cita
          </a>
        </nav>
      </header>

      <main>

        {/* INICIO */}
        <section className="hero" id="inicio">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <span className="eyebrow">
              <Sparkles size={15} />
              BELLEZA · CUIDADO · BIENESTAR
            </span>

            <h1>
              El Futuro De La Medicina Estética No Es Cambiar Cómo Nos Vemos,
              <br />
              <span>Sino Reescribir Cómo Envejecemos.</span>
            </h1>

            <p>
              En Centro Estético Laser KR creemos que cada persona
              merece sentirse especial. Descubre una experiencia
              de cuidado diseñada para ti.
            </p>

            <div className="hero-buttons">
              <a href="#reservas" className="gold-button">
                Reservar una cita <ArrowRight size={17} />
              </a>
              <a href="#servicios" className="outline-button">
                Explorar servicios
              </a>
            </div>

            <div className="hero-note">
              <span></span>
              TU ESPACIO DE BELLEZA Y BIENESTAR
            </div>
          </div>

          <div className="hero-number">01 / KR BEAUTY</div>
        </section>

        {/* NOSOTROS */}
        <section className="welcome section" id="nosotros">
          <div className="welcome-image">
            <img
              src="/fotos/kro.png"
              alt="Ambiente de bienestar y estética"
            />
            <div className="image-label">
              <Sparkles size={19} />
              <span>Una experiencia para ti</span>
            </div>
          </div>

          <div className="welcome-content">
            <span className="section-label">BIENVENIDOS A LASER KR</span>
            <h2>Tu belleza merece una experiencia diferente.</h2>
            <p>
              Somos un centro estético dedicado al cuidado,
              la belleza y el bienestar. Queremos ofrecerte
              un espacio donde puedas dedicar tiempo a ti
              y disfrutar de una atención especial.
            </p>
            <a href="#servicios" className="text-link">
              Conoce nuestros servicios <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* SERVICIOS */}
        <section className="services section" id="servicios">
          <div className="section-heading">
            <span className="section-label">NUESTROS TRATAMIENTOS</span>
            <h2>Descubre nuestros servicios</h2>
            <p>Encuentra el tratamiento ideal para tu momento de cuidado.</p>
          </div>

          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.name}>
                <div className="service-image">
                  <img src={service.image} alt={service.name} />
                  <span>0{index + 1}</span>
                </div>

                <div className="service-info">
                  <h3>{service.icon} {service.name}</h3>

                  <div className="treatment-list">
                    {service.treatments.map((treatment) => (
                      <div className="treatment-item" key={treatment.name}>
                        <div className="treatment-details">
                          <span className="treatment-name">{treatment.name}</span>
                          <span className="treatment-price">{treatment.price}</span>
                        </div>

                        <a
                          href={whatsappLink(treatment.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="treatment-whatsapp"
                        >
                          Consultar <MessageCircle size={15} />
                        </a>
                      </div>
                    ))}
                  </div>

                  <a href="#reservas">
                    Consultar servicio <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>


        {/* RESERVAS */}
        <section className="booking" id="reservas">
          <div className="booking-content">
            <CalendarDays size={35} />

            <span className="section-label">TU MOMENTO ES AHORA</span>
            <h2>Regálate un momento para ti.</h2>

            <p>
              Agenda tu próxima experiencia en Centro Estético Laser KR.
              Completa tus datos y solicita tu cita por WhatsApp.
            </p>

            <form className="booking-form" onSubmit={handleBookingSubmit}>
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre completo"
                required
              />

              <select name="servicio" defaultValue="" required>
                <option value="" disabled>Selecciona el tratamiento</option>

                {services.map((service) => (
                  <optgroup key={service.name} label={service.name}>
                    {service.treatments.map((treatment) => (
                      <option key={treatment.name} value={treatment.name}>
                        {treatment.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>

              <input
                type="date"
                name="fecha"
                min={new Date().toLocaleDateString("en-CA")}
                required
              />

              <input type="time" name="hora" required />

              <button type="submit" className="gold-button">
                Reservar cita <ArrowRight size={17} />
              </button>
            </form>

            <p className="booking-note">
              Tu solicitud será enviada por WhatsApp para confirmar
              la disponibilidad de la cita.
            </p>
          </div>
        </section>

{/* CONTACTO */}
<section className="contact section" id="contacto">

  <div className="contact-info">
    <span className="section-label">ESTAMOS PARA TI</span>

    <h2>Conoce nuestro centro estético.</h2>

    <p>
      Contáctanos para conocer nuestros servicios,
      precios y disponibilidad de citas.
    </p>
  </div>

  <div className="contact-items">

    <a
      href="https://wa.me/573052061552"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-link"
    >
      <MessageCircle />
      <span>Atención por WhatsApp</span>
    </a>

    <a
      href="https://www.instagram.com/centroesteticolaser_kr/"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-link"
    >
      <InstagramIcon />
      <span>Síguenos en Instagram</span>
    </a>

    <a
      href="https://www.facebook.com/KarollRomeroCosmetologaCosmiatra/"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-link"
    >
      <FacebookIcon />
      <span>Encuéntranos en Facebook</span>
    </a>

    <a
      href="https://www.tiktok.com/@cosmiatra_karoll"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-link"
    >
      <TikTokIcon />
      <span>Síguenos en TikTok</span>
    </a>

    <div className="contact-link">
      <MapPin />
      <span>
        <strong>Visítanos</strong>
        <br />
        Cra. 27 #71-62
        <br />
        Barranquilla, Atlántico
      </span>
    </div>

    <div className="contact-link">
      <Clock />
      <span>
        <strong>Horario de atención</strong>
        <br />
        Lunes a sábado
        <br />
        8:30 a. m. – 7:00 p. m.
      </span>
    </div>

  </div>

  {/* MAPA A TODO EL ANCHO */}
  <div className="contact-map">

    <div className="map-heading">
      <div>
        <span className="section-label">ENCUÉNTRANOS</span>
        <h3>Estamos en Barranquilla</h3>
        <p>Cra. 27 #71-62, Barranquilla, Atlántico.</p>
      </div>
    </div>

    <iframe
      title="Ubicación Centro Estético Láser KR"
      src="https://maps.google.com/maps?q=Cra.%2027%20%2371-62%2C%20Barranquilla%2C%20Atl%C3%A1ntico%2C%20Colombia&output=embed"
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
    />

    <a
      href="https://www.google.com/maps/search/?api=1&query=Cra.+27+%2371-62%2C+Barranquilla%2C+Atl%C3%A1ntico%2C+Colombia"
      target="_blank"
      rel="noopener noreferrer"
      className="gold-button map-button"
    >
      Cómo llegar <ArrowRight size={17} />
    </a>

  </div>

</section>

      </main>

      {/* PIE DE PÁGINA */}
      <footer className="footer">
        <a href="#inicio" className="logo">{logo}</a>

        <p>Tu belleza, nuestra esencia.</p>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Centro Estético Laser KR.
          Todos los derechos reservados.
        </div>
      </footer>

      {/* WHATSAPP FLOTANTE */}
      <a
        href="https://wa.me/573052061552?text=Hola,%20quiero%20información%20sobre%20sus%20servicios."
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}

export default App;
