import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log("User logged in:", userCredential.user);
      toast.success("Login Successful");
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (error) {
      console.error("Login failed:", error.message);
      toast.error("Login Failed");
    }
  };

  return (
    <div className="container py-5 mt-4">
      <ToastContainer position="top-center" autoClose={3000} />

      <div className="row justify-content-center mb-5">
        <div className="col-lg-6">
          <form onSubmit={handleSubmit}>
            <div className="row form-container bg-white rounded-4 shadow">
              <div className="col-md-6 p-0 d-none d-md-block">
                <img
                  src="https://www.shutterstock.com/image-photo/austria-salzkammergut-couple-hiking-mountains-600nw-2366330843.jpg"
                  alt="Login"
                  className="w-100 h-100 object-fit-cover rounded-start-4"
                />
              </div>

              <div className="col-md-6 p-5">
                <h3 className="text-center text-danger mb-4">Login</h3>

                <div className="mb-3">
                  <label className="form-label text-danger">
                    Email address
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="form-control border-danger"
                    placeholder="Enter Your Email"
                    value={email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label text-danger">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control border-danger"
                    placeholder="Enter Password"
                    value={password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-outline-danger w-100">
                  Login
                </button>

                <p className="text-center mt-3">
                  Don’t have an account?{" "}
                  <Link to="/register" className="text-danger">
                    Register
                  </Link>
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
