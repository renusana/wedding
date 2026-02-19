// form page

import { useState } from "react";
import rsvpimg from "../assets/images/rsvpimg.jpg";

function RSVP() {

    const [formData, setFormData] = useState({
        name: "",
        guests: "",
        email: "",
        attending: "Yes"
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
        alert("RSVP Submitted Successfully!");
    };

    return (
        <div className="container my-5">
            <div className="row align-items-center shadow-lg rounded-4 overflow-hidden">

                {/* Left Side Image */}
                <div className="col-md-6 p-0">
                    <img
                        src={rsvpimg}
                        alt="RSVP Event"
                        className="img-fluid w-100 h-100"
                        style={{ objectFit: "cover", minHeight: "350px" }}
                    />
                </div>

                {/* Right Side Form */}
                <div className="col-md-6 bg-light p-5">
                    <h2 className="mb-4 text-center fw-bold">
                        <i className="bi bi-envelope-heart me-2 text-danger"></i>
                        RSVP Now
                    </h2>

                    <form onSubmit={handleSubmit}>

                        {/* Name */}
                        <div className="mb-3">
                            <label className="form-label">Your Name</label>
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

                        {/* Guests */}
                        <div className="mb-3">
                            <label className="form-label">Number of Guests</label>
                            <div className="input-group">
                                <span className="input-group-text bg-success text-white">
                                    <i className="bi bi-people-fill"></i>
                                </span>
                                <input
                                    type="number"
                                    name="guests"
                                    value={formData.guests}
                                    onChange={handleChange}
                                    className="form-control"
                                    min="1"
                                    placeholder="Enter number of guests"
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

                        {/* Attendance */}
                        <div className="mb-4">
                            <label className="form-label">Will you attend?</label>
                            <div className="input-group">
                                <span className="input-group-text bg-success text-white">
                                    <i className="bi bi-check2-circle"></i>
                                </span>
                                <select
                                    name="attending"
                                    value={formData.attending}
                                    onChange={handleChange}
                                    className="form-select"
                                >
                                    <option value="Yes">Yes, I will attend</option>
                                    <option value="No">Sorry, I can't make it</option>
                                </select>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button className="btn btn-success w-100 rounded-3">
                            <i className="bi bi-send-fill me-2"></i>
                            Submit RSVP
                        </button>

                    </form>

                </div>

            </div>
        </div>
    );
}

export default RSVP;

