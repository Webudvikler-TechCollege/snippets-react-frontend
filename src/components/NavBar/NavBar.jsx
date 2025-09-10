import { Link } from "react-router-dom"

export const NavBar = () => {
  return (
    <nav className="w-full p-4">
      <ul className="flex">
        <li className="px-4"><Link to="/">Forside</Link></li>
        <li className="px-4"><Link to="/profile">Profil</Link></li>
        <li className="px-4"><Link to="/login">Login</Link></li>
      </ul>
    </nav>
  )
}