import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  let user = null;
  try { user = JSON.parse(localStorage.getItem('user')); } catch (e) { user = null }

  const handleSignOut = () => {
    localStorage.removeItem('user');
    navigate('/signin');
  };

  return (
    <header className="container">
      <div className="navbar">
        <div className="brand">
          <div className="logo">LS</div>
          <div>
            <div style={{fontWeight:800}}>LifeSaver</div>
            <div style={{fontSize:12,color:'#9ca3af'}}>BLOOD DONATION</div>
          </div>
        </div>

        <nav className="nav-links">
          {!user && <Link className={location.pathname === '/' ? 'active':''} to="/">Home</Link>}
          <Link className={location.pathname.startsWith('/donor') ? 'active':''} to="/donor">Donor</Link>
          <Link className={location.pathname.startsWith('/request') ? 'active':''} to="/request">Request Blood</Link>
          <Link className={location.pathname.startsWith('/dashboard') ? 'active':''} to="/dashboard">Dashboard</Link>
          {user && user.role === 'admin' && <Link className={location.pathname.startsWith('/admin') ? 'active':''} to="/admin">Donors</Link>}
        </nav>

        <div className="user-actions">
          {user ? (
            <>
              <div style={{textAlign:'right'}}>
                <div style={{fontSize:13}}>Hi, {user.name || 'User'}</div>
                <div style={{fontSize:12,color:'#9ca3af'}}>{user.role}</div>
              </div>
              <div className="avatar"/>
              <button onClick={handleSignOut} className="btn-secondary">Logout</button>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
