export function Brand({ href, mark }: { href: string; mark: string }) {
  return <a className="brand" href={href} aria-label="PaisaRaah">
    <img src={mark} width="40" height="40" alt="" />
    <span>Paisa<span className="brand-raah">Raah</span></span>
  </a>;
}
