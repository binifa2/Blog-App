import { Link, useParams } from "react-router-dom";
import useFetch from "../useFetch.js";

export default function PostDetail({ myPosts }) {
  const { id } = useParams(); // the :id part of the URL (a string)
  const mine = myPosts.find((p) => String(p.id) === id);
  const { data, error, loading } = useFetch(
    mine ? null : `https://dummyjson.com/posts/${id}`
  );
  const post = mine || data;

  if (loading) return <p>Loading post…</p>;
  if (error) return <><p className="error" role="alert">{error}</p><Link to="/">Back to posts</Link></>;
  if (!post) return <p>This post is empty.</p>;

  return (
    <article>
      <h1>{post.title}</h1>
      <p className="body">{post.body}</p>
      <Link to="/">Back to posts</Link>
    </article>
  );
}
