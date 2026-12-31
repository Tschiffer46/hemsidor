export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-text">
        <h1>En hemsida som är byggd för just ditt företag.</h1>
        <p className="lead">
          Professionella hemsidor för småföretag: specialdesignade, snabba och hostade i Europa. Fast
          pris, ingen WordPress, leverans på 1–2 veckor.
        </p>
        <div className="actions">
          <a className="button" href="#erbjudande">Se paket och priser</a>
          <a className="button button-quiet" href="#kontakt">Kontakta oss</a>
        </div>
      </div>
      <div className="horizon">
        <div className="wrap horizon-row">
          <div className="shot">
            <img src="/azprofil.jpg" width="1279" height="640" alt="Startsidan för AZ Profil" />
          </div>
          <div className="shot">
            <img src="/padeltobusiness.jpg" width="1279" height="640" alt="Startsidan för Padel to Business" />
          </div>
          <div className="shot">
            <img src="/qvistig.jpg" width="1279" height="640" alt="Ortnamnsregistret på Qvistig" />
          </div>
        </div>
      </div>
    </section>
  )
}
