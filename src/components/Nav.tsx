import type { MouseEvent } from 'react'
import Brand from './Brand'

const links = [
  { label: 'Rådgivning', href: 'https://agiletransition.se/#uppdrag' },
  { label: 'Hemsidor', href: 'https://hemsidor.agiletransition.se' },
  { label: 'E-handel', href: 'https://ehandel.agiletransition.se' },
  { label: 'Projekt', href: 'https://agiletransition.se/#projekt' },
]

const CURRENT = 'Hemsidor'

function Menu({ onClick }: { onClick?: (e: MouseEvent<HTMLUListElement>) => void }) {
  return (
    <ul onClick={onClick}>
      {links.map((link) => (
        <li key={link.label}>
          {link.label === CURRENT ? (
            <a href="/" aria-current="page">{link.label}</a>
          ) : (
            <a href={link.href}>{link.label}</a>
          )}
        </li>
      ))}
      <li>
        <a className="button" href="#kontakt">Kontakt</a>
      </li>
    </ul>
  )
}

function closeOnLinkClick(e: MouseEvent<HTMLUListElement>) {
  if ((e.target as HTMLElement).closest('a')) {
    e.currentTarget.closest('details')?.removeAttribute('open')
  }
}

export default function Nav() {
  return (
    <header className="site-head">
      <div className="wrap">
        <Brand />
        <nav className="site-nav nav-wide" aria-label="Huvudmeny">
          <Menu />
        </nav>
        <details className="site-nav nav-small">
          <summary>Meny</summary>
          <Menu onClick={closeOnLinkClick} />
        </details>
      </div>
    </header>
  )
}
