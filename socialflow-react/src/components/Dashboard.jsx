
import PostCard from "./PostCard";

function Dashboard({ posts = [], clients = [] }) {
  const totalPosts = posts.length;

  const approvedPosts = posts.filter(
    (post) => post.status === "Approved"
  ).length;

  const pendingPosts = posts.filter(
    (post) => post.status === "Draft" || post.status === "Idea"
  ).length;

  const totalClients = clients.length;

  return (
    <div className="page-content">
      <div className="section-heading">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Welcome back! Here's what's happening with your content.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Posts</h4>
          <h2>{totalPosts}</h2>
          <p>All scheduled content</p>
        </div>

        <div className="stat-card">
          <h4>Approved Posts</h4>
          <h2>{approvedPosts}</h2>
          <p>Ready to publish</p>
        </div>

        <div className="stat-card">
          <h4>Pending Posts</h4>
          <h2>{pendingPosts}</h2>
          <p>Ideas and drafts</p>
        </div>

        <div className="stat-card">
          <h4>Total Clients</h4>
          <h2>{totalClients}</h2>
          <p>Active clients</p>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Recent Posts</h2>
          <p>Your latest social media content.</p>
        </div>
      </div>

      <div className="posts-grid">
        {posts.length > 0 ? (
          posts.slice(0, 4).map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <p>No posts available yet.</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
