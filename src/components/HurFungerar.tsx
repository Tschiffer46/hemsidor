const steps = [
  {
    title: 'Kontakt',
    description: 'Vi pratar om din verksamhet, dina mål och vad du vill kommunicera. Inget tekniskt krångel.',
  },
  {
    title: 'Design & innehåll',
    description: 'Du levererar text och bilder (eller vi hjälper dig). Vi sätter ihop ett förslag på layout.',
  },
  {
    title: 'Utveckling',
    description: 'Vi bygger din sajt med modern teknik: snabb, säker och mobilanpassad från grunden.',
  },
  {
    title: 'Lansering & drift',
    description: 'Din sajt går live på din domän. Vi sköter hosting, SSL och löpande uppdateringar.',
  },
]

export default function HurFungerar() {
  return (
    <section className="section section-sky" id="hur-fungerar-det">
      <div className="wrap">
        <div className="section-head">
          <h2>Så fungerar det</h2>
          <p className="lead">Från första kontakt till färdig hemsida, enkelt och smidigt.</p>
        </div>
        <ol className="columns steps">
          {steps.map((step) => (
            <li className="column" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
