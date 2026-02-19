// footer page

import { Link } from "react-router-dom";
import wedding from "../assets/images/wedding.jpg";

function Footer() {
    return (
        <footer className="bg-dark text-white pt-5 mt-5">
            <div className="container">
                <div className="row text-center text-md-start">

                    {/* Brand Section */}
                    <div className="col-md-4 mb-4">
                        <img
                            src={wedding}
                            alt="Wedding Planner Logo"
                            width="60"
                            className="mb-3 rounded-circle"
                        />
                        <p>
                            Making your special day unforgettable with
                            elegant planning and perfect execution.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold mb-3 text-info">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li>
                                <Link to="/" className="text-white text-decoration-none">Home</Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-white text-decoration-none">About</Link>
                            </li>
                            <li>
                                <Link to="/services" className="text-white text-decoration-none">Services</Link>
                            </li>
                            <li>
                                <Link to="/booking" className="text-white text-decoration-none">Book Event</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold mb-3 text-info">Contact Us</h5>
                        <p className="mb-1"><i className="bi bi-geo-alt-fill"></i> Chennai, Tamil Nadu</p>
                        <p className="mb-1"><i className="bi bi-telephone-fill"></i> +91 98765 43210</p>
                        <p className="mb-1"><i className="bi bi-envelope-fill"></i> info@weddingplanner.com</p>
                    </div>

                </div>

                {/* Copyright */}
                <div className="text-center border-top pt-3 pb-3 mt-3">
                    © 2026 Wedding Planner | All Rights Reserved
                </div>
            </div>
        </footer>
    );
}

export default Footer;
