import { useState,useEffect } from "react";
import { useParams,Link } from "react-router-dom";
import axios from "axios";


const ViewPost = () => {

  const {id} = useParams();
  const [blog, setblog] = useState(null)
 

  useEffect(() => {

      const viewpost = async () =>{
           try{
             const res = await axios.get(`http://localhost:8080/blog/${id}`);
             setblog(res.data)
           }catch(error){
             console.error("Error fetching blog:", error);
           }
      }
  
      viewpost()
    
  }, [id])
  
  if (!blog) return <p>Loading blog post...</p>;

  return (
    <div className="p-4">
      <button className="btn btn-outline-danger mx-auto d-block mt-2 mb-3">
        Blog Post
      </button>

      <div className="row">
        <div className="col-md-7 mx-auto d-block">
          <div className="card mb-3">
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
              <p className="card-text">
                {blog.description}
              </p>
              <p className="card-text">
                <small className="text-muted">Posted By {blog.postby}</small>
              </p>
              <p >
                <Link to="/dashboard" className="btn btn-secondary btn-sm">Back to Dashboard</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPost;
