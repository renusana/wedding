// Home page

import { Link } from "react-router-dom";
import homebanner from "../assets/images/homebanner.jpg";
import decorateimg from "../assets/images/decorateimg.jpg";
import cateringimg from "../assets/images/cateringimg.jpeg";
import photoimg from "../assets/images/photoimg.avif";

function Home() {
    const features = [
        {
            title: "Elegant Decorations",
            desc: "Beautiful floral and stage decorations for your big day.",
            image: decorateimg
        },
        {
            title: "Premium Catering",
            desc: "Delicious multi-cuisine menu with luxury presentation.",
            image: cateringimg
        },
        {
            title: "Professional Photography",
            desc: "Capture every magical moment forever.",
            image: photoimg
        }
    ];

    const stats = [
        { number: "500+", label: "Weddings Planned" },
        { number: "1000+", label: "Happy Clients" },
        { number: "10+", label: "Years Experience" }
    ];

    return (
        <>
            {/* ===== Banner Section ===== */}
            <div
                className="position-relative text-center text-white d-flex align-items-center justify-content-center"
                style={{
                    backgroundImage: `url(${homebanner})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "80vh"
                }}
            >
                {/* Dark Overlay */}
                <div
                    className="position-absolute top-0 start-0 w-100 h-100 bg-dark"
                    style={{ opacity: 0.6 }}
                ></div>

                {/* Text Content */}
                <div className="position-relative">
                    <h1 className="display-3 fw-bold">Dreamy Day Weddings</h1>
                    <p className="lead">Making Your Special Day Truly Unforgettable 💍</p>
                    <Link to="/booking" className="btn btn-warning btn-lg mt-3">
                        Book Your Event
                    </Link>
                </div>
            </div>

            {/* ===== About Section ===== */}
            <div className="container text-center my-5">
                <h2 className="fw-bold">Why Choose Us?</h2>
                <p className="text-muted">
                    We create magical wedding experiences with creativity,
                    elegance, and attention to every detail.
                </p>
            </div>

            {/* ===== Dynamic Features Section ===== */}
            <div className="container mb-5">
                <div className="row text-center">
                    {features.map((item, index) => (
                        <div className="col-md-4 mb-4" key={index}>
                            <div className="card shadow h-100">

                                {/* Card Image */}
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="card-img-top"
                                    style={{
                                        height: "250px",
                                        objectFit: "cover"
                                    }}
                                />

                                <div className="card-body">
                                    <h5 className="card-title fw-bold">
                                        {item.title}
                                    </h5>
                                    <p className="card-text text-muted">
                                        {item.desc}
                                    </p>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ===== Stats Section ===== */}
            <div className="bg-light py-5">
                <div className="container">
                    <h2 className="text-center mb-4">Stats</h2>
                    <div className="row text-center">
                        {stats.map((item, index) => (
                            <div className="col-md-4 mb-3" key={index}>
                                <h3 className="fw-bold text-warning">{item.number}</h3>
                                <p className="text-muted">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ===== Call To Action Section ===== */}
            <div className="bg-danger-subtle text-white text-center py-5">
                <h3 className="fw-bold text-dark">Let's Plan Your Dream Wedding</h3>
                <Link to="/contact" className="btn btn-outline-dark mt-3">
                    Contact Us
                </Link>
            </div>
        </>
    );
}

export default Home;
