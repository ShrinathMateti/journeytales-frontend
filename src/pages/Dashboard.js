import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    axios
      .get("http://localhost:8080/blogs")
      .then((response) => {
        const posts = response.data.map((post, index) => ({
          id: post.pid,
          title: post.title,
          publishedby: post.postby,
        }));
        setBlogPosts(posts);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Axios Error:", error);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      axios
        .delete(`http://localhost:8080/blog/${id}`)
        .then(() => {
          setBlogPosts((prev) => prev.filter((post) => post.id !== id));
          toast.success("Blog post deleted successfully!");
        })
        .catch((err) => console.error("Failed to delete blog", err));
    }
  };


  return (
    <div className="container py-5">
      <div className="row g-4">
        {/* User Profile Section */}
        <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 border-0">
            <div className="d-flex flex-column align-items-center">
              <img
                src="https://static.vecteezy.com/system/resources/previews/046/798/040/non_2x/red-user-account-profile-flat-icon-for-apps-and-websites-free-vector.jpg"
                alt="User Profile"
                className="rounded-circle mb-3"
                style={{
                  width: "130px",
                  height: "130px",
                  objectFit: "cover",
                  border: "4px solid #dc3545",
                }}
              />
              <h5 className="fw-bold mb-1">{user?.displayName || "User"}!</h5>
              <span className="text-muted mb-2">Blog Author</span>
              <p className="text-muted small mb-3 text-center px-2">
                Passionate developer and tech blogger sharing tips and tutorials
                to help fellow coders grow.
              </p>
              <button className="btn btn-outline-danger btn-sm px-4">
                User Profile
              </button>
            </div>
          </div>
        </div>

        {/* Blog Post Section */}
        <div className="col-md-8">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="mb-0">My Blog Posts</h4>
            <Link to="/newpost" className="btn btn-success btn-sm">
              New Post
            </Link>
          </div>

          {loading ? (
            <div className="text-center">Loading posts...</div>
          ) : blogPosts.length > 0 ? (
            blogPosts.map((post) => (
              <div className="card shadow-sm mb-4" key={post.id}>
                <div className="card-body">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="text-muted mb-1">
                    <small>Published By: {post.publishedby}</small>
                  </p>
                  <p className="card-text">{post.description}</p>
                  <div className="d-flex gap-2">
                    <Link to={`/viewpost/${post.id}`} className="btn btn-outline-primary btn-sm">
                      View
                    </Link>
                    <Link to={`/editpost/${post.id}`} className="btn btn-outline-secondary btn-sm">
                      Edit
                    </Link>
                    <Link to="/dashboard" onClick={() => handleDelete(post.id)} className="btn btn-outline-danger btn-sm">
                      Delete
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="alert alert-danger">No blog posts available.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
