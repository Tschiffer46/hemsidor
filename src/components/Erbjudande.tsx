const packages = [
  {
    name: 'Webbpaketet',
    price: '6 995 kr',
    monthly: '495 kr/mån',
    delivery: '1–2 veckor',
    features: [
      'Upp till 5 sidor',
      'Egen design, anpassad för mobil och dator',
      'Kontaktformulär',
      'Drift hos Hetzner i EU, med SSL-certifikat',
      'Grundläggande cookiehantering för GDPR',
      '2–3 innehållsuppdateringar per år',
    ],
  },
  {
    name: 'Webbpaketet Pro',
    price: '19 995 kr',
    monthly: '795 kr/mån',
    delivery: '2–3 veckor',
    features: [
      'Upp till 10 sidor',
      'Allt i Webbpaketet',
      'Utökade kontakt- och offertformulär',
      'Bildgalleri, animationer eller vanliga frågor',
      'SEO-optimering',
      '4 timmars webbanalys och rapportering',
      '5 innehållsuppdateringar per år',
      'Prioriterad support',
    ],
  },
]

export default function Erbjudande() {
  return (
    <section className="section" id="erbjudande">
      <div className="wrap">
        <div className="section-head">
          <h2>Paket och priser</h2>
          <p className="lead">Två paket, beroende på hur mycket du behöver.</p>
        </div>

        <div className="plans">
          {packages.map((pkg) => (
            <article className="plan" key={pkg.name}>
              <div className="stack">
                <h3>{pkg.name}</h3>
                <p className="price">{pkg.price}</p>
                <p className="small">+ moms, engångskostnad</p>
                <p>
                  <strong>+ {pkg.monthly}</strong> + moms för drift, support &amp; uppdateringar
                </p>
              </div>
              <ul className="ticks">
                {pkg.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="small">
                Leveranstid: <strong>{pkg.delivery}</strong> från godkänt innehåll
              </p>
              <a className="button button-quiet" href="#kontakt">
                Hör av dig
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
