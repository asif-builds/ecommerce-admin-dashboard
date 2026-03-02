import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  Package,
  ShoppingCart,
  Users,
  Settings,
  LogOut,
} from "lucide-react";
import { signOut } from "../services/auth";

export const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut();
      navigate("/signin");
    } catch (error) {
      alert("Error signing out: " + error.message);
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-logo">MerchantPro</h1>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-wrapper">
          <h2 className="sidebar-section">Overview</h2>
          <ul className="sidebar-list">
            <li className="sidebar-item">
              <Link to="/" className="sidebar-link">
                <LayoutDashboard className="sidebar-icon" />
                <span>Dashboard</span>
              </Link>
            </li>
            <li className="sidebar-item">
              <Link to="/analytics" className="sidebar-link">
                <BarChart3 className="sidebar-icon" />
                <span>Analytics</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="sidebar-section-wrapper">
          <h2 className="sidebar-section">Management</h2>
          <ul className="sidebar-list">
            <li className="sidebar-item">
              <Link to="/products" className="sidebar-link">
                <Package className="sidebar-icon" />
                <span>Products</span>
              </Link>
            </li>
            <li className="sidebar-item">
              <Link to="/orders" className="sidebar-link">
                <ShoppingCart className="sidebar-icon" />
                <span>Orders</span>
              </Link>
            </li>
            <li className="sidebar-item">
              <Link to="/customers" className="sidebar-link">
                <Users className="sidebar-icon" />
                <span>Customers</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="sidebar-section-wrapper">
          <h2 className="sidebar-section">Settings</h2>
          <ul className="sidebar-list">
            <li className="sidebar-item">
              <Link to="/settings" className="sidebar-link">
                <Settings className="sidebar-icon" />
                <span>Settings</span>
              </Link>
            </li>
          </ul>
        </div>
        <div className="sidebar-section-wrapper mt-auto">
          <ul className="sidebar-list">
            <li className="sidebar-item">
              <button onClick={handleLogout} className="sidebar-link w-full">
                <LogOut className="sidebar-icon" />
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};
