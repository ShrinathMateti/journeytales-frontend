import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/blogs")
      .then((res) => {
        setBlogs(res.data);
      })
      .catch((err) => {
        console.error("Error fetching blogs:", err);
      });
  }, []);

  return (
    <div className="container mt-5">
      <div className="row">
        {blogs.length > 0 ? (
          blogs.map((blog, index) => (
            <div className="col-md-4 mb-4" key={blog.id || index}>
              <div className="card h-100">
                {blog.url && (
                  <img
                    src={blog.url}
                    className="card-img-top"
                    alt={blog.title}
                    height="250"
                    style={{ objectFit: "cover" }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{blog.title}</h5>
                  {blog.description.split(" ").slice(0, 38).join(" ")}...
                  <div className="mt-3">
                    <Link to={`/blogpost/${blog.pid}`} className="btn btn-danger">
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="alert alert-danger text-center">No blogs available.</div>
        )}
      </div>
    </div>
  );
};

export default Home;
