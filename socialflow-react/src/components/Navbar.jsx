
import { Search, Bell, Plus } from "lucide-react";

function Navbar({ onCreatePost }) {
  return (
    <header className="navbar">
      <div className="navbar-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search anything..."
        />
      </div>

      <div className="navbar-actions">
        <button className="notification-button" type="button">
          <Bell size={19} />
        </button>

        <button
          className="create-button"
          type="button"
          onClick={onCreatePost}
        >
          <Plus size={17} />
          Create Post
        </button>
      </div>
    </header>
  );
}

export default Navbar;
