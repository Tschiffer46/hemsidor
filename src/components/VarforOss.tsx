const usps = [
  {
    title: 'Specialdesignat, inte mallar',
    description:
      'Varje hemsida byggs unik för din verksamhet. Inget WordPress, inga trötta teman, bara ren, skräddarsydd kod.',
  },
  {
    title: '100% europeisk hosting',
    description:
      'Dina data och din sajt hostas hos Hetzner i Europa. Full GDPR-efterlevnad och inga transatlantiska dataöverföringar.',
  },
  {
    title: 'Snabb och effektiv leverans',
    description:
      'Från första möte till färdig sajt på 1–2 veckor. Vi är ett litet, rörligt team utan onödig byråkrati.',
  },
  {
    title: 'Fast pris, inga överraskningar',
    description:
      'Du vet exakt vad du betalar: engångskostnad för bygget och en fast månadsavgift för drift och support.',
  },
  {
    title: 'Affärserfarenhet',
    description:
      'Vi förstår att en hemsida är ett affärsverktyg. Vi fokuserar på det som faktiskt hjälper din verksamhet att växa.',
  },
]

export default function VarforOss() {
  return (
    <section className="section" id="varfor-oss">
      <div className="wrap">
        <div className="section-head">
          <h2>Varför välja oss?</h2>
          <p className="lead">
            Vi är inte en stor byrå. Vi är ett litet, engagerat team som bryr oss om ditt resultat.
          </p>
        </div>
        <dl className="terms">
          {usps.map((usp) => (
            <div key={usp.title}>
              <dt>{usp.title}</dt>
              <dd>{usp.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
