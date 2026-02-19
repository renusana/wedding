// Services page

import servicebanner from "../assets/images/servicebanner.webp";
import decorateimg from "../assets/images/decorateimg.jpg";
import cateringimg from "../assets/images/cateringimg.jpeg";
import photoimg from "../assets/images/photoimg.avif";
import venueimg from "../assets/images/venueimg.webp";
import entertainment from "../assets/images/entertainment.jpeg";
import bridalimg from "../assets/images/bridalimg.webp";
import { useState } from "react";

function Services() {

    const [search, setSearch] = useState("");

    const services = [
        {
            title: "Decoration",
            description: "Elegant wedding decorations with floral themes and modern styling.",
            image: decorateimg
        },
        {
            title: "Catering",
            description: "Delicious and customized food arrangements for your guests.",
            image: cateringimg
        },
        {
            title: "Photography",
            description: "Capture your special moments with professional photographers.",
            image: photoimg
        },
        {
            title: "Venue Selection",
            description: "Helping you find the perfect venue for your dream wedding.",
            image: venueimg
        },
        {
            title: "Entertainment",
            description: "Live music, DJs, and cultural performances for your celebration.",
            image: entertainment
        },
        {
            title: "Bridal Makeup",
            description: "Professional bridal makeup and styling services.",
            image: bridalimg
        }
    ];

    // Filter services dynamically
    const filteredServices = services.filter(service =>
        service.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>

            {/* ===== Banner Section ===== */}
            <div
                className="text-white d-flex align-items-center justify-content-center"
                style={{
                    backgroundImage: `linear-gradient(rgba(55, 55, 55, 0.6), rgba(46, 45, 45, 0.6)), url(${servicebanner})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "60vh"
                }}
            >
                <div className="text-center bg-dark bg-opacity-50 p-4 rounded">
                    <h1 className="fw-bold">Our Premium Wedding Services</h1>
                    <p>We provide complete wedding planning solutions for your big day.</p>
                </div>
            </div>
            <div className="container my-5">

                <h2 className="text-center mb-4">What We Offer</h2>

                {/* ===== Search Bar ===== */}
                <div className="row mb-4">
                    <div className="col-md-6 mx-auto">
                        <div className="input-group">
                            <span className="input-group-text bg-danger-subtle">
                                <i className="bi bi-search"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control bg-danger-subtle"
                                placeholder="Search services..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                </div>

                {/* ===== Services Grid ===== */}
                <div className="row">
                    {filteredServices.length > 0 ? (
                        filteredServices.map((service, index) => (
                            <div className="col-md-4 mb-4" key={index}>
                                <div className="card h-100 shadow-sm">

                                    <img
                                        src={service.image}
                                        className="card-img-top"
                                        alt={service.title}
                                        style={{ height: "220px", objectFit: "cover" }}
                                    />

                                    <div className="card-body text-center">
                                        <h5 className="fw-bold">{service.title}</h5>
                                        <p>{service.description}</p>
                                    </div>

                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center">
                            <p>No services found.</p>
                        </div>
                    )}
                </div>
            </div>


            {/* ===== Why Choose Us Section ===== */}
            <div className="bg-light py-5">
                <div className="container text-center">
                    <h2 className="mb-4">Why Choose Us?</h2>
                    <div className="row">

                        <div className="col-md-4 mb-4">
                            <div className="p-4 shadow-sm h-100 bg-white rounded">
                                <i className="bi bi-people-fill fs-1 text-primary mb-3"></i>
                                <h4>Experienced Team</h4>
                                <p>Professional planners with years of wedding experience.</p>
                            </div>
                        </div>

                        <div className="col-md-4 mb-4">
                            <div className="p-4 shadow-sm h-100 bg-white rounded">
                                <i className="bi bi-heart-fill fs-1 text-danger mb-3"></i>
                                <h4>Customized Planning</h4>
                                <p>Every wedding is designed uniquely as per your vision.</p>
                            </div>
                        </div>

                        <div className="col-md-4 mb-4">
                            <div className="p-4 shadow-sm h-100 bg-white rounded">
                                <i className="bi bi-cash-stack fs-1 text-success mb-3"></i>
                                <h4>Affordable Packages</h4>
                                <p>Premium services at budget-friendly pricing.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Services;


