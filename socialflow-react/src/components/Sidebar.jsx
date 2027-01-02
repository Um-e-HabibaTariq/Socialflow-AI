
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  FileText,
  Sparkles,
  Settings,
  ChevronRight
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Calendar", icon: CalendarDays },
  { name: "Clients", icon: Users },
  { name: "All Posts", icon: FileText },
  { name: "AI Captions", icon: Sparkles }
];

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Sparkles size={22} />
        </div>

        <div>
          <h2>SocialFlow</h2>
          <span>AI CONTENT STUDIO</span>
        </div>
      </div>

      <div className="workspace">
        <div className="workspace-avatar">S</div>
        <div className="workspace-info">
          <strong>My Workspace</strong>
          <span>Free Plan</span>
        </div>
        <ChevronRight size={16} />
      </div>

      <p className="menu-heading">WORKSPACE</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button
          className={`menu-item ${
            activePage === "Settings" ? "active" : ""
          }`}
          onClick={() => setActivePage("Settings")}
        >
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="profile">
          <div className="profile-avatar">U</div>
          <div className="profile-info">
            <strong>Admin User</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
