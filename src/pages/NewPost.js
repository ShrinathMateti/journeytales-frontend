import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const NewPost = () => {
  const navigate = useNavigate();

  const [blog, setBlog] = useState({
    title: "",
    description: "",
    postby: "",
    url: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBlog((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
    .post("http://localhost:8080/blog",blog)
    .then((res) => {
        toast.success("Blog Post added successfully!");
        setTimeout(() => {
        navigate("/dashboard");
       }, 2000);
      })
      .catch((err) => {
        toast.error("Error adding blog post!");
      });
  };

  return (
    <div className="container py-4" style={{ maxWidth: "720px" }}>
      <div className="card border-0 shadow">
        <div className="card-header bg-danger text-white text-center py-3">
          <h6 className="mb-0">Create New Blog Post</h6>
        </div>
        <div className="card-body p-4">
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-2">
              <label htmlFor="title" className="form-label">
                Blog Title <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                className="form-control"
                placeholder="Enter blog title"
                value={blog.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="description" className="form-label">
                Blog Description <span className="text-danger">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                className="form-control"
                placeholder="Write the blog content..."
                rows="5"
                value={blog.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="mb-3">
              <label htmlFor="postby" className="form-label">
                Author Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="postby"
                name="postby"
                className="form-control"
                placeholder="Shrinath Mateti"
                value={blog.postby}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="url" className="form-label">
                Image or Blog URL
              </label>
              <input
                type="url"
                id="url"
                name="url"
                className="form-control"
                placeholder="https://example.com/image.jpg"
                value={blog.url}
                onChange={handleChange}
              />
            </div>

            <div className="d-flex justify-content-between">
              <button type="submit" className="btn btn-danger px-4">
                Publish
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewPost;
