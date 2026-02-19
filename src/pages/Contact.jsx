// Contact page

import { useState } from "react";
import contactbanner from "../assets/images/contactbanner.avif"; 

function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        alert("Message Sent Successfully!");
    };

    return (
        <div>

            {/* ===== Banner Section ===== */}
            <div className="container-fluid p-0">
                <img
                    src={contactbanner}
                    alt="Contact Banner"
                    className="img-fluid w-100"
                    style={{ height: "450px", objectFit: "cover" }}
                />
            </div>

            {/* ===== Contact Form Section ===== */}
            <div className="container my-5">
                <div className="row justify-content-center">
                    <div className="col-md-8 shadow-lg p-5 rounded-4 bg-danger-subtle">

                        <h2 className="text-center mb-4 fw-bold">
                            <i className="bi bi-chat-dots-fill me-2 text-primary"></i>
                            Contact Us
                        </h2>

                        <form onSubmit={handleSubmit}>

                            {/* Name */}
                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-primary text-white">
                                        <i className="bi bi-person-fill"></i>
                                    </span>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-warning text-white">
                                        <i className="bi bi-envelope-fill"></i>
                                    </span>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="mb-3">
                                <label className="form-label">Phone Number</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-success text-white">
                                        <i className="bi bi-telephone-fill"></i>
                                    </span>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Enter your phone number"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Message */}
                            <div className="mb-4">
                                <label className="form-label">Message</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-danger text-white">
                                        <i className="bi bi-pencil-fill"></i>
                                    </span>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="form-control"
                                        rows="4"
                                        placeholder="Write your message..."
                                        required
                                    ></textarea>
                                </div>
                            </div>

                            <button className="btn btn-primary w-100 rounded-3">
                                <i className="bi bi-send-fill me-2"></i>
                                Send Message
                            </button>

                        </form>

                    </div>
                </div>
            </div>

        </div>
    );
}

export default Contact;
