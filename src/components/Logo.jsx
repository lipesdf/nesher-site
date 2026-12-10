import { empresa } from '../content.js'

export default function Logo() {
  return (
    <span className="logo">
      <img src="/img/mark.png" alt="" className="logo__mark" width="48" height="27" />
      <span className="logo__text">
        <strong>{empresa.nome}</strong>
        <small>{empresa.sub}</small>
      </span>
    </span>
  )
}
