import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Navbar = () => {
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async (e) => {
    e.preventDefault();
    await signOut(auth);
    toast.success("Logged Out");
    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-danger navbar-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <i className="bi bi-geo-alt-fill"></i> Journey Tales Blog
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo02"
          aria-controls="navbarTogglerDemo02"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarTogglerDemo02"
        >
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active fw-medium" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active fw-medium" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active fw-medium" to="/contact">
                Contact
              </Link>
            </li>
          </ul>
          <form className="d-flex mx-4" role="search">
            {!user ? (
              <>
                <Link className="btn btn-outline-light" to="/login">
                  Login
                </Link>
                <Link className="btn btn-outline-light ms-2" to="/register">
                  Register
                </Link>
              </>
            ) : (
              <>
                <p className="me-2 m-2 text-light fw-bold">
                  Hello, {user.displayName || "User"}!
                </p>
                <Link className="btn btn-outline-light" to="/dashboard">
                  Dashboard
                </Link>
                <button
                  type="button"
                  className="btn btn-outline-light ms-2"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
