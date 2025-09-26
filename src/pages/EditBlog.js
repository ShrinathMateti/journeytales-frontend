import { Link ,useNavigate } from "react-router-dom"
import { useParams } from "react-router-dom"
import { useState,useEffect } from "react"
import axios from "axios"
import { toast } from "react-toastify"


const EditBlog = () => {

  const {id} = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState({
    title:"",
    description:"",
    postby:"",
    url:""
  })


  // 1. Fetch blog, populate formData
  useEffect(() => {
    axios
      .get(`http://localhost:8080/blog/${id}`)
      .then((res) => {
        setBlog({
          title: res.data.title,
          description: res.data.description,
          postby: res.data.postby,
          url: res.data.url,
        });
      })
      .catch((err) => {
        console.error("Failed to fetch blog:", err);
      });
  }, [id]);
 
  // 2. Update formData as user types
  const handleChange = (e) => {
    const { name, value } = e.target;
    setBlog((prev) => ({ ...prev, [name]: value }));
  };

  // 3. Submit updated data
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:8080/blog/${id}`, blog)
      .then((res) => {
        toast.success("Blog post edited successfully!");
        setTimeout(() => {
        navigate("/dashboard");
       }, 2000);
        
      })
      .catch((err) => {
        console.error("Failed to update blog post :", err);
        toast.error("Blog post not updated")
      });
  };



  return (
   <div className="container py-4" style={{ maxWidth: "720px" }}>
      <div className="card border-0 shadow">
        <div className="card-header bg-danger text-white text-center py-3">
          <h6 className="mb-0">Edit Blog Post</h6>
        </div>
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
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
              <Link to="/dashboard"
                type="button"
                className="btn btn-outline-secondary"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditBlog
