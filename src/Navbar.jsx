function Navbar({ page, setPage, theme, handleTheme }) {
  const links = ["home", "about", "contact"];

  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-logo">⛅</span>
        <span>Weatherly</span>
      </div>

      <nav className="nav-links" aria-label="Main navigation">
        {links.map((link) => (
          <button
            key={link}
            type="button"
            className={`nav-link ${page === link ? "active" : ""}`}
            onClick={() => setPage(link)}
          >
            {link.charAt(0).toUpperCase() + link.slice(1)}
          </button>
        ))}
      </nav>

      <button
        className="icon-button"
        type="button"
        onClick={handleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>
    </header>
  );
}

export default Navbar;