import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const BlogPage = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/blog/${id}`);
        setBlog(response.data);
      } catch (error) {
        console.error("Error fetching blog:", error);
      }
    };

    fetchBlog();
  }, [id]);

  if (!blog) {
    return <div className="container text-center py-5">Loading blog...</div>;
  }

  return (
    <div className="container py-3">
      <button className="btn btn-outline-danger mx-auto d-block mt-3">
        Blog Post
      </button>
      <div className="row mt-4">
        <div className="col-md-8 mx-auto">
          <div className="card mb-3 shadow">
            {blog.url && (
              <img
                src={blog.url}
                className="card-img-top"
                alt={blog.title}
                height="380"
                style={{ objectFit: "cover" }}
              />
            )}
            <div className="card-body">
              <h5 className="card-title">{blog.title}</h5>
              <p className="card-text" style={{ textAlign: "justify" }}>
                {blog.description}
              </p>
              <p className="card-text">
                <small className="text-muted">Posted By {blog.postedBy}</small>
              </p>
              <div>
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => setLikes(likes + 1)}
                >
                  <i className="bi bi-hand-thumbs-up-fill"></i> {likes} Likes
                </button>
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm ms-2"
                  onClick={() => setDislikes(dislikes + 1)}
                >
                  <i className="bi bi-hand-thumbs-down-fill"></i> {dislikes} Dislikes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
