
function PostCard({ post }) {
  return (
    <article className="post-card">
      <div className="post-card-top">
        <span className="post-platform">
          {post.platform}
        </span>

        <span className={`status ${post.status.toLowerCase()}`}>
          {post.status}
        </span>
      </div>

      <h3>{post.title}</h3>

      <p>{post.caption}</p>

      <div className="post-card-footer">
        <span>{post.client}</span>
        <span>{post.date}</span>
      </div>
    </article>
  );
}

export default PostCard;
