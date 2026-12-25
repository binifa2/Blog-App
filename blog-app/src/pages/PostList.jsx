import { Link } from "react-router-dom";
import useFetch from "../useFetch.js";

export default function PostList({ myPosts }) {
  const { data, error, loading } = useFetch("https://dummyjson.com/posts?limit=10");
  const posts = [...myPosts, ...(data?.posts || [])];

  return (
    <>
      <h1>Latest posts</h1>
      {loading && <p>Loading posts…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && posts.length === 0 && <p>No posts yet. Write the first one.</p>}
      <ul className="posts">
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
            <p>{post.body.slice(0, 90)}…</p>
          </li>
        ))}
      </ul>
    </>
  );
}
