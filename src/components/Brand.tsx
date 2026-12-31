// Logotypen ligger i public/: logo.svg för ljus bakgrund, logo-vit.svg för mörk.
export default function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <a className="brand" href="https://agiletransition.se">
      <img src={onDark ? '/logo-vit.svg' : '/logo.svg'} width="876" height="100" alt="Agile Transition Hemsidor" />
    </a>
  )
}
