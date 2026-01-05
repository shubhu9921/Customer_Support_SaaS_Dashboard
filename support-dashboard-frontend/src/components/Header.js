function Header({ user, onLogout }) {
  return (
    <nav className="navbar navbar-light bg-light justify-content-between px-4">
      <span>Welcome, {user?.email || "User"}</span>
      <button className="btn btn-outline-danger btn-sm" onClick={onLogout}>Logout</button>
    </nav>
  );
}

export default Header;
