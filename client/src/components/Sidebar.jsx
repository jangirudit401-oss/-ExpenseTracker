import { NavLink } from 'react-router-dom';
import {
  HiOutlineHome,
  HiOutlineCreditCard,
  HiOutlinePlusCircle,
  HiOutlineUser,
} from 'react-icons/hi';

const Sidebar = ({ isOpen, onClose }) => {
  const navItems = [
    { path: '/', icon: <HiOutlineHome size={20} />, label: 'Dashboard' },
    { path: '/transactions', icon: <HiOutlineCreditCard size={20} />, label: 'Transactions' },
    { path: '/add-transaction', icon: <HiOutlinePlusCircle size={20} />, label: 'Add Transaction' },
    { path: '/profile', icon: <HiOutlineUser size={20} />, label: 'Profile' },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <h3>Menu</h3>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
              }
              onClick={onClose}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>© 2026 ExpenseTracker</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
