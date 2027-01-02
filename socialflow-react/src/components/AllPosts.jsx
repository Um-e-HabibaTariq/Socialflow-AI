
import { useState } from "react";
import PostCard from "./PostCard";

function AllPosts({ posts = [] }) {
  const [clientFilter, setClientFilter] = useState("All");
  const [platformFilter, setPlatformFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredPosts = posts.filter((post) => {
    return (
      (clientFilter === "All" || post.client === clientFilter) &&
      (platformFilter === "All" || post.platform === platformFilter) &&
      (statusFilter === "All" || post.status === statusFilter)
    );
  });

  const clients = [...new Set(posts.map((post) => post.client))];
  const platforms = [...new Set(posts.map((post) => post.platform))];

  return (
    <div className="page-content">
      <div className="section-heading">
        <div>
          <h2>All Posts</h2>
          <p>Manage and filter your social media content.</p>
        </div>
      </div>

      <div className="filters">
        <select
          value={clientFilter}
          onChange={(e) => setClientFilter(e.target.value)}
        >
          <option value="All">All Clients</option>
          {clients.map((client) => (
            <option key={client} value={client}>{client}</option>
          ))}
        </select>

        <select
          value={platformFilter}
          onChange={(e) => setPlatformFilter(e.target.value)}
        >
          <option value="All">All Platforms</option>
          {platforms.map((platform) => (
            <option key={platform} value={platform}>{platform}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          {["Idea", "Draft", "Approved", "Posted"].map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      <p className="results-count">
        Showing {filteredPosts.length} posts
      </p>

      <div className="posts-grid">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <p>No posts match your selected filters.</p>
        )}
      </div>
    </div>
  );
}

export default AllPosts;
