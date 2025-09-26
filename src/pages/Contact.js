import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const message = e.target.message.value.trim();

    if (!name || !email || !message) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      await addDoc(collection(db, "contacts"), {
        name,
        email,
        message,
        createdAt: new Date(),
      });

      toast.success("Message submitted! Redirecting...");

      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.error("Error submitting:", error);
      toast.error("Failed to submit. Try again.");
    }
  };

  return (
    <div className="container p-4">
      <ToastContainer position="top-right" autoClose={3000} />
      <button className="btn btn-outline-danger mx-auto d-block mt-3">
        Contact 
      </button>

      <div className="row mb-5">
        <div className="col-md-6">
          <img
            className="mt-5"
            src="https://img.freepik.com/free-photo/online-message-blog-chat-communication-envelop-graphic-icon-concept_53876-139717.jpg?semt=ais_hybrid&w=740"
            alt=""
            height="355px"
          />
        </div>
        <div className="col-md-6">
          <p className="mt-5">
            Got a question ? We'd love to hear from you. Send us message <br />
            and we will respond as soon as possible
          </p>
          <form onSubmit={handleSubmit}>
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              className="form-control mb-2"
              id="exampleInputName"
            />
            <label className="form-label">Email address</label>
            <input
              type="email"
              name="email"
              className="form-control mb-2"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
            />
            <label className="form-label">Message</label>
            <textarea className="form-control" name="message" />
            <button type="submit" className="btn btn-danger w-100 mt-1">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
