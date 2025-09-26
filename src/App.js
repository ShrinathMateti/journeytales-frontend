import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import BlogPage from "./pages/BlogPage";
import Dashboard from "./pages/Dashboard";
import NewPost from "./pages/NewPost";
import ViewPost from "./pages/ViewPost";
import EditBlog from "./pages/EditBlog";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/blogpost/:id" element={<BlogPage/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/newpost" element={<NewPost/>} />
        <Route path="/viewpost/:id" element={<ViewPost/>} />
        <Route path="/editpost/:id" element={<EditBlog/>} />
      </Routes>
      <Footer/>

      <ToastContainer position="top-center" autoClose={3000} />
    </Router>
  );
}

export default App;
