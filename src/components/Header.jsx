function Header() {
  return (
    <header className="main-header">
      <div className="container main-header__inner">
        <div className="logo">FINAL TASK</div>

        <div className="header-actions">
          <a href="#users">
            <button className="main-button">Users</button>
          </a>

          <a href="#signup">
            <button className="main-button">Sign up</button>
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;