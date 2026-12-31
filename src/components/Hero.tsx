export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-text">
        <h1>Enkla hemsidor för mindre företag.</h1>
        <p className="lead">
          Vi bygger hemsidor till fast pris och sköter driften i Europa. Just nu tar vi bara mindre uppdrag.
        </p>
        <div className="actions">
          <a className="button" href="#erbjudande">Se paket och priser</a>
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
