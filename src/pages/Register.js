import { Link } from "react-router-dom";
import { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { fullName, email, password, confirmPassword } = formData;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Password Not Match");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: fullName,
      });

      toast.success("Registration Successful");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="container py-5">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <form onSubmit={handleSubmit}>
            <div className="row form-container bg-white rounded-4 shadow">
              <div className="col-md-6 p-0 d-none d-md-block">
                <img
                  src="https://drifttravel.com/wp-content/uploads/2021/08/Picture2.jpg"
                  alt="Registration"
                  className="w-100 h-100 object-fit-cover rounded-start-4"
                />
              </div>
              <div className="col-md-6 p-4">
                <h3 className="text-center text-danger mb-4">Create Account</h3>

                <div className="mb-3">
                  <label className="form-label text-danger">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    className="form-control border-danger"
                    placeholder="Enter Full Name"
                    value={fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label text-danger">
                    Email address
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="form-control border-danger"
                    placeholder="Enter Email"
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
                    placeholder="Enter Password"
                    className="form-control border-danger"
                    value={password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label text-danger">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Re-Enter Password"
                    className="form-control border-danger"
                    value={confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-outline-danger w-100">
                  Register
                </button>

                <p className="text-center mt-3">
                  Already have an account?{" "}
                  <Link to="/login" className="text-danger">
                    Login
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

export default Register;
