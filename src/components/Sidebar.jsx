import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const toggleSidebar = () => setOpen(prev => !prev);

  const styles = {
    container: {
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      width: open ? '220px' : '60px',
      backgroundColor: '#ffffff',
      borderRight: '1px solid #ddd',
      transition: 'width 0.3s ease',
      boxShadow: open ? '4px 0 20px rgba(0, 0, 0, 0.1)' : 'none',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '1rem 0.5rem',
    },
    toggleButton: {
      fontSize: '1.2rem',
      cursor: 'pointer',
      padding: '0.5rem',
      borderRadius: '8px',
      border: 'none',
      backgroundColor: '#eeeeee',
      margin: '0 auto 1.5rem',
    },
    nav: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.2rem',
      marginLeft: open ? '1rem' : '0',
      transition: 'margin 0.3s ease',
    },
    link: {
      textDecoration: 'none',
      color: '#333',
      fontSize: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '0.6rem 0.8rem',
      borderRadius: '8px',
      transition: '0.3s',
    },
    logoutBtn: {
      backgroundColor: '#f44336',
      color: '#fff',
      border: 'none',
      padding: '0.5rem',
      borderRadius: '6px',
      margin: '1rem',
      cursor: 'pointer',
      fontSize: '0.95rem',
    },
    iconOnly: {
      justifyContent: 'center',
    }
  };

  return (
    <aside style={styles.container}>
      <div>
        <button onClick={toggleSidebar} style={styles.toggleButton}>
          {open ? '←' : '→'}
        </button>

        <nav style={styles.nav}>
          <Link to="/" style={styles.link}>
           🏠{open && 'Home'}
          </Link>
          <Link to="/stats" style={styles.link}>
           📊{open && 'Stats'}
          </Link>
          <Link to="/teams" style={styles.link}>
            👥 {open && 'Teams'}
          </Link>
          <Link to="/profile" style={styles.link}>
            🙍 {open && 'Profile'}
          </Link>
        </nav>
      </div>

      {isLoggedIn && (
        <button onClick={handleLogout} style={styles.logoutBtn}>
          🚪 {open && 'Logout'}
        </button>
      )}
    </aside>
  );
};

export default Sidebar;
