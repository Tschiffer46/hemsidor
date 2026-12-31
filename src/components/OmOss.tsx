import { COMPANY_NAME } from '../company'

export default function OmOss() {
  return (
    <section className="section" id="om-oss">
      <div className="wrap stack">
        <h2>Om oss</h2>
        <p className="lead">
          {COMPANY_NAME} är ett konsultbolag med bas i södra Sverige. Vi hjälper organisationer att
          arbeta smartare, och nu hjälper vi också småföretag att synas online med professionella
          hemsidor.
        </p>
        <p className="lead">
          Vi har lång erfarenhet av digital produktutveckling och affärsutveckling. Vårt mål är att
          göra professionell webbutveckling tillgänglig för alla företag, oavsett storlek.
        </p>
        <p>
          <a href="https://agiletransition.se">agiletransition.se</a>
        </p>
      </div>
    </section>
  )
}
