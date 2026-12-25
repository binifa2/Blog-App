import { Link } from "react-router-dom";

export function About() {
  return (
    <>
      <h1>About</h1>
      <p>Margin Notes is a small blog built with React, React Router and the DummyJSON demo API.</p>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <h1>404: page not found</h1>
      <Link to="/">Go to posts</Link>
    </>
  );
}
