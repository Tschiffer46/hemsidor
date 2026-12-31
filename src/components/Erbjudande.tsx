const packages = [
  {
    name: 'Webbpaketet',
    price: '6 995 kr',
    monthly: '495 kr/mån',
    delivery: '1–2 veckor',
    highlighted: false,
    features: [
      'Upp till 5 specialdesignade sidor, varje sida unik, inga mallar',
      'Modern teknik (React/Vite): snabb, säker och framtidssäkrad',
      '100% europeisk hosting (Hetzner, EU) med full GDPR-efterlevnad',
      'SSL-certifikat inkluderat',
      'Responsiv design: mobil, surfplatta och desktop',
      'Kontaktformulär',
      'Grundläggande cookiehantering för GDPR',
      '2–3 innehållsuppdateringar per år ingår i månadsavgiften',
      'Ytterligare uppdateringar kan köpas till löpande',
    ],
  },
  {
    name: 'Webbpaketet Pro',
    badge: 'Populärast',
    price: '19 995 kr',
    monthly: '795 kr/mån',
    delivery: '2–3 veckor',
    highlighted: true,
    features: [
      'Upp till 10 specialdesignade sidor, varje sida unik, inga mallar',
      'Modern teknik (React/Vite): snabb, säker och framtidssäkrad',
      '100% europeisk hosting (Hetzner, EU) med full GDPR-efterlevnad',
      'SSL-certifikat inkluderat',
      'Responsiv design: mobil, surfplatta och desktop',
      'Avancerade kontakt- och offertformulär',
      'Grundläggande cookiehantering för GDPR',
      'SEO-optimering: synlighet i Google från dag ett',
      '4 timmars webbanalys & rapportering: vi analyserar trafik och ger konkreta förbättringsförslag',
      'Interaktiva sektioner: bildgalleri, animationer, FAQ-accordion',
      '5 innehållsuppdateringar per år ingår i månadsavgiften',
      'Prioriterad support med snabbare svarstid',
    ],
  },
]

export default function Erbjudande() {
  return (
    <section className="section" id="erbjudande">
      <div className="wrap">
        <div className="section-head">
          <h2>Vårt erbjudande</h2>
          <p className="lead">
            Välj det paket som passar din verksamhet, från grundläggande närvaro till avancerad
            digital satsning.
          </p>
        </div>

        <div className="plans">
          {packages.map((pkg) => (
            <article className="plan" key={pkg.name}>
              <div className="stack">
                <h3>{pkg.name}</h3>
                {pkg.badge && <p className="small">{pkg.badge}</p>}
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
              <a className={pkg.highlighted ? 'button' : 'button button-quiet'} href="#kontakt">
                Kom igång
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
