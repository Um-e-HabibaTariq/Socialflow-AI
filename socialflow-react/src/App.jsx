
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Calendar from "./components/Calendar";
import Clients from "./components/Clients";
import AllPosts from "./components/AllPosts";
import CreatePost from "./components/CreatePost";

import { clients as initialClients, posts as initialPosts } from "./data/mockData";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [clients] = useState(initialClients);
  const [posts, setPosts] = useState(initialPosts);
  const [showCreatePost, setShowCreatePost] = useState(false);

  const handleSavePost = (newPost) => {
    setPosts((previousPosts) => [newPost, ...previousPosts]);
  };

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard posts={posts} clients={clients} />;

      case "Calendar":
        return <Calendar posts={posts} />;

      case "Clients":
        return <Clients clients={clients} />;

      case "All Posts":
        return <AllPosts posts={posts} />;

      case "AI Captions":
        return (
          <div className="page-content">
            <h2>AI Caption Generator</h2>
            <p>AI caption generation will be implemented in Week 4.</p>
          </div>
        );

      case "Settings":
        return (
          <div className="page-content">
            <h2>Settings</h2>
            <p>Manage your application settings here.</p>
          </div>
        );

      default:
        return <Dashboard posts={posts} clients={clients} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Navbar
          onCreatePost={() => setShowCreatePost(true)}
        />

        {renderPage()}
      </main>

      {showCreatePost && (
        <CreatePost
          clients={clients}
          onSave={handleSavePost}
          onClose={() => setShowCreatePost(false)}
        />
      )}
    </div>
  );
}

export default App;
