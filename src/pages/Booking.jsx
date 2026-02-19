// Booking page

import { useState, useRef } from "react";
import book from "../assets/images/book.jpg";
import { Modal } from "bootstrap";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Booking() {

    const [formData, setFormData] = useState({
        names: "",
        date: "",
        location: "",
        package: ""
    });

    const modalRef = useRef(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const modal = new Modal(modalRef.current);
        modal.show();

        // Optional: Reset form after submit
        setFormData({
            names: "",
            date: "",
            location: "",
            package: ""
        });
    };

    return (
        <div
            className="container-fluid py-5"
            style={{
                backgroundImage: `linear-gradient(rgba(55, 55, 55, 0.6), rgba(46, 45, 45, 0.6)), url(${book})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh"
            }}
        >
            <div className="row justify-content-center">
                <div className="col-md-6 bg-transparent p-5 rounded-4 shadow-lg">

                    <h2 className="text-center mb-4 fw-bold text-white">
                        <i className="bi bi-calendar-heart-fill text-warning me-2"></i>
                        Book Your Wedding
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label className="form-label text-white">Bride & Groom Name</label>
                            <div className="input-group">
                                <span className="input-group-text bg-primary text-white">
                                    <i className="bi bi-people-fill"></i>
                                </span>
                                <input
                                    type="text"
                                    name="names"
                                    value={formData.names}
                                    onChange={handleChange}
                                    className="form-control"
                                    placeholder="Enter names"
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label text-white">Wedding Date</label>
                            <div className="input-group">
                                <span className="input-group-text bg-success text-white">
                                    <i className="bi bi-calendar-event-fill"></i>
                                </span>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    className="form-control"
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label text-white">Event Location</label>
                            <div className="input-group">
                                <span className="input-group-text bg-danger text-white">
                                    <i className="bi bi-geo-alt-fill"></i>
                                </span>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="form-control"
                                    placeholder="Enter location"
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label text-white">Select Package</label>
                            <div className="input-group">
                                <span className="input-group-text bg-warning text-white">
                                    <i className="bi bi-gem"></i>
                                </span>
                                <select
                                    name="package"
                                    value={formData.package}
                                    onChange={handleChange}
                                    className="form-select"
                                    required
                                >
                                    <option value="">Select Package</option>
                                    <option>Silver</option>
                                    <option>Gold</option>
                                    <option>Platinum</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-outline-warning w-100 rounded-3 fw-bold"
                        >
                            <i className="bi bi-check-circle-fill me-2"></i>
                            Confirm Booking
                        </button>

                    </form>
                </div>
            </div>

            {/* ===== Success Modal ===== */}
            <div className="modal fade" ref={modalRef} tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content rounded-4">

                        <div className="modal-header">
                            <h5 className="modal-title text-success">
                                <i className="bi bi-check-circle-fill me-2"></i>
                                Booking Confirmed
                            </h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                            ></button>
                        </div>

                        <div className="modal-body text-center">
                            <p>Your wedding booking has been successfully submitted!</p>
                            <p className="fw-bold text-primary">
                                We will contact you soon 💍
                            </p>
                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-success w-100"
                                data-bs-dismiss="modal"
                            >
                                OK
                            </button>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}

export default Booking;
