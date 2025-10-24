import { Search, User } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@assets/logo.svg";
import "../styles/global.css";
import "../styles/Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <img src={logo} alt="Logo" className="logo" />
        <h1 className="app-name">CriptoGrid</h1>

      <Link to="/" className="nav-btn home-inline">
      <span>Home</span>
      </Link>
      </div>

      <nav className="header-right">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Procure uma coin"
            className="search-input"
          />
        </div>
        <Link to="/perfil" className="nav-btn">
          <User size={22} />
          <span>Perfil</span>
        </Link>
      </nav>
    </header>
  );
}