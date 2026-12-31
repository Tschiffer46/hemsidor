const references = [
  {
    name: 'Padel to Business',
    kind: 'Hemsida med anmälan',
    url: 'https://padeltobusiness.se',
    image: '/padeltobusiness.jpg',
    alt: 'Startsidan för Padel to Business',
    description:
      'Ett affärsnätverk som träffas över padel i Malmötrakten. På sidan finns kalendern, anmälan till träffarna och medlemskapen.',
  },
  {
    name: 'AZ Profil',
    kind: 'Företagshemsida',
    url: 'https://azprofil.se',
    image: '/azprofil.jpg',
    alt: 'Startsidan för AZ Profil',
    description:
      'Profilkläder, arbetskläder och tryck från Lund. Hemsidan finns på svenska, danska och engelska.',
  },
  {
    name: 'Qvistig',
    kind: 'Sökbart arkiv',
    url: 'https://fraganils.se',
    image: '/qvistig.jpg',
    alt: 'Ortnamnsregistret på Qvistig',
    description:
      'Nils Hörnqvists förklaringar av svenska ortnamn, samlade och sökbara. Besökare kan skicka in frågor om sin egen ort.',
  },
]

export default function Referenser() {
  return (
    <section className="section section-sky" id="referenser">
      <div className="wrap">
        <div className="section-head">
          <h2>Referenser</h2>
          <p className="lead">Här är några exempel på hemsidor vi har byggt.</p>
        </div>
        <div className="projects">
          {references.map((ref, index) => (
            <article className={index === 0 ? 'project project-lead' : 'project'} key={ref.name}>
              <div className="shot">
                <img src={ref.image} width="1279" height="640" loading="lazy" alt={ref.alt} />
              </div>
              <div className="stack">
                <p className="kind">{ref.kind}</p>
                <h3>{ref.name}</h3>
                <p>{ref.description}</p>
                <p>
                  <a href={ref.url}>{ref.url.replace('https://', '')}</a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
