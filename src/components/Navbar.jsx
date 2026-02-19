import { NavLink } from "react-router-dom";
import wedding from "../assets/images/wedding.jpg";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg custom-navbar">
            <div className="container">
                {/* Brand with Logo */}
                <NavLink className="navbar-brand d-flex align-items-center fw-bold text-white" to="/">
                    <img
                        src={wedding}
                        alt="Dreamy Day Logo"
                        className="rounded-circle me-2"
                        width="45"
                        height="45"
                    />
                    <span className="fst-italic">Dreamy Day</span>
                </NavLink>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/">Home</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/about">About</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/services">Services</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/gallery">Gallery</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/timeline">Timeline</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/rsvp">RSVP</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contact">Contact</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="btn btn-outline-warning ms-3" to="/booking">
                                Book Now
                            </NavLink>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;

