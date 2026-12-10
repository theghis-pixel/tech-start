import React from 'react'

function App() {
  const services = [
    {
      number: '01',
      title: 'Développement web',
      description: 'Des sites web modernes, rapides et adaptés aux ordinateurs, tablettes et téléphones.',
    },
    {
      number: '02',
      title: 'Design numérique',
      description: 'Des interfaces claires et agréables qui facilitent la navigation de vos utilisateurs.',
    },
    {
      number: '03',
      title: 'Accompagnement',
      description: 'Un accompagnement pratique pour transformer vos idées en projets numériques.',
    },
  ]

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
        <div className="container">
          <a className="navbar-brand fw-bold fs-4" href="#accueil">
            Tech<span className="brand-accent">Start.</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Ouvrir le menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              <a className="nav-link" href="#accueil">Accueil</a>
              <a className="nav-link" href="#services">Nos services</a>
              <a className="nav-link" href="#contact">Contact</a>
              <a className="btn btn-outline-light btn-sm px-3 ms-lg-2" href="#services">
                Découvrir
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <section id="accueil" className="hero-section text-white">
          <div className="container py-5">
            <div className="row align-items-center min-vh-50 py-5">
              <div className="col-lg-8">
                <span className="hero-label">
                  LE NUMÉRIQUE À VOTRE PORTÉE
                </span>

                <h1 className="display-3 fw-bold mt-3">
                  Construisez votre avenir numérique.
                </h1>

                <p className="lead hero-description mt-3">
                  Découvrez des solutions digitales pour développer vos projets
                  et donner vie à vos idées.
                </p>

                <a href="#services" className="btn btn-light btn-lg mt-3 fw-semibold">
                  Découvrir nos services →
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="services-section py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="section-eyebrow">
                CE QUE NOUS PROPOSONS
              </span>

              <h2 className="fw-bold display-6 mt-2">
                Nos services
              </h2>

              <p className="text-secondary mx-auto section-intro">
                Des solutions simples pour vous aider à avancer dans vos projets.
              </p>
            </div>

            <div className="row g-4">
              {services.map((service) => (
                <div className="col-md-6 col-lg-4" key={service.number}>
                  <article className="card service-card h-100 border-0 shadow-sm">
                    <div className="card-body p-4 p-lg-5">
                      <span className="service-number">
                        {service.number}
                      </span>

                      <h3 className="card-title h4 fw-bold mt-4">
                        {service.title}
                      </h3>

                      <p className="card-text text-secondary mt-3 mb-0">
                        {service.description}
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer-section text-white py-4">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <a className="footer-brand fw-bold fs-5" href="#accueil">
            Tech<span className="brand-accent">Start.</span>
          </a>

          <p className="mb-0 small text-white-50">
            © 2026 TechStart - Tous droits réservés.
          </p>
        </div>
      </footer>
    </>
  )
}

export default App