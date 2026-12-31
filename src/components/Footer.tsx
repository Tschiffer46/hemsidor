import Brand from './Brand'
import { COMPANY_NAME } from '../company'

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="stack">
          <Brand onDark />
          <p>
            {COMPANY_NAME}
            <br />
            Org.nr 559378-3045
            <br />
            Hjärup, Skåne
          </p>
        </div>
        <ul>
          <li><a href="https://agiletransition.se/#uppdrag">Mindre uppdrag</a></li>
          <li><a href="https://hemsidor.agiletransition.se">Hemsidor</a></li>
          <li><a href="https://ehandel.agiletransition.se">E-handel</a></li>
          <li><a href="https://agiletransition.se/#projekt">Projekt</a></li>
        </ul>
        <ul>
          <li><a href="mailto:info@agiletransition.se">info@agiletransition.se</a></li>
          <li><a href="https://agiletransition.se/en/" lang="en" hrefLang="en">English</a></li>
        </ul>
        <p className="col-span-full">
          Vi samlar inte in personuppgifter utöver vad du frivilligt uppger i kontaktformuläret.
          Uppgifterna används enbart för att svara på din förfrågan och delas inte med tredje part.
          Hostar vi din sajt lagras ditt innehåll på Hetzner-servrar i EU.
        </p>
      </div>
    </footer>
  )
}
