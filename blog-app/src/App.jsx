import { useState, useEffect } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import PostList from "./pages/PostList.jsx";
import PostDetail from "./pages/PostDetail.jsx";
import NewPost from "./pages/NewPost.jsx";
import { About, NotFound } from "./pages/Static.jsx";

// Posts you write are kept in the browser, because the demo API doesn't save them.
function loadMine() {
  try {
    return JSON.parse(localStorage.getItem("myPosts")) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [myPosts, setMyPosts] = useState(loadMine);

  useEffect(() => {
    localStorage.setItem("myPosts", JSON.stringify(myPosts));
  }, [myPosts]);

  function addPost(post) {
    setMyPosts((prev) => [{ ...post, id: Date.now() }, ...prev]);
  }

  return (
    <>
      <header>
        <strong>Margin Notes</strong>
        {/* NavLink adds class="active" to the current page's link */}
        <nav>
          <NavLink to="/" end>Posts</NavLink>
          <NavLink to="/new">New post</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<PostList myPosts={myPosts} />} />
          <Route path="/posts/:id" element={<PostDetail myPosts={myPosts} />} />
          <Route path="/new" element={<NewPost onAdd={addPost} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
