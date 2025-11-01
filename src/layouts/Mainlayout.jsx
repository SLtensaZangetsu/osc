// src/layouts/MainLayout.jsx
import Sidebar from '../components/Sidebar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  const styles = {
    container: {
      display: 'flex',
    },
    content: {
      flex: 1,
      padding: '2rem',
    },
  };

  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.content}>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
