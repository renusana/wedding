// About page

import aboutimg from "../assets/images/aboutimg.webp";
import couple1 from "../assets/images/couple1.webp";
import couple2 from "../assets/images/couple2.webp";
import couple3 from "../assets/images/couple3.webp";

function About() {
    return (
        <div>
            {/* ===== Banner Section ===== */}
            <div className="py-5 bg-danger-subtle">
                <div className="container">
                    <div className="row align-items-center">

                        {/* Left Side - Text */}
                        <div className="col-md-6 mb-4 mb-md-0">
                            <h1 className="fw-bold">
                                About Our Wedding Planner
                            </h1>

                            <p className="lead">
                                Crafting unforgettable wedding experiences
                                with elegance and perfection.
                            </p>

                            <p>
                                We specialize in turning your dream wedding
                                into a beautifully organized celebration
                                filled with love and joy.
                            </p>

                            <p>
                                From venue selection and décor design to catering,
                                photography, and complete event coordination,
                                our experienced team ensures every detail is handled
                                with care, creativity, and professionalism.
                            </p>
                        </div>

                        {/* Right Side - Image */}
                        <div className="col-md-6 text-center">
                            <img
                                src={aboutimg}
                                alt="Wedding Planning"
                                className="img-fluid rounded shadow"
                                style={{ maxHeight: "350px", objectFit: "cover" }}
                            />
                        </div>

                    </div>
                </div>
            </div>

            {/* ===== Mission & Vision ===== */}
            <div className="container my-5">
                <div className="row text-center">
                    <div className="col-md-6 mb-4">
                        <div className="card shadow h-100 p-4">
                            <h3 className="fw-bold mb-3">Our Mission</h3>
                            <p>
                                To deliver stress-free, personalized wedding planning
                                services that transform dreams into reality while
                                ensuring excellence in every detail.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-6 mb-4">
                        <div className="card shadow h-100 p-4">
                            <h3 className="fw-bold mb-3">Our Vision</h3>
                            <p>
                                To become the most trusted wedding planning brand,
                                known for creativity, professionalism, and unforgettable celebrations.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== Our Process ===== */}
            <div className="bg-light py-5">
                <div className="container">
                    <h2 className="text-center fw-bold mb-5">Our Process</h2>
                    <div className="row text-center">

                        <div className="col-md-3 mb-4">
                            <div className="card h-100 shadow p-4">
                                <div className="mb-3">
                                    <i className="bi bi-chat-dots-fill fs-1 text-primary"></i>
                                </div>
                                <h5 className="fw-bold">1. Consultation</h5>
                                <p>Understanding your vision, style, and budget.</p>
                            </div>
                        </div>

                        <div className="col-md-3 mb-4">
                            <div className="card h-100 shadow p-4">
                                <div className="mb-3">
                                    <i className="bi bi-pencil-square fs-1 text-success"></i>
                                </div>
                                <h5 className="fw-bold">2. Planning</h5>
                                <p>Designing themes, selecting vendors, and scheduling.</p>
                            </div>
                        </div>

                        <div className="col-md-3 mb-4">
                            <div className="card h-100 shadow p-4">
                                <div className="mb-3">
                                    <i className="bi bi-calendar-check-fill fs-1 text-warning"></i>
                                </div>
                                <h5 className="fw-bold">3. Execution</h5>
                                <p>Managing the entire event seamlessly on your big day.</p>
                            </div>
                        </div>

                        <div className="col-md-3 mb-4">
                            <div className="card h-100 shadow p-4">
                                <div className="mb-3">
                                    <i className="bi bi-stars fs-1 text-danger"></i>
                                </div>
                                <h5 className="fw-bold">4. Celebration</h5>
                                <p>Ensuring everything runs smoothly and perfectly.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* ===== Experience Section ===== */}
            <div className="container my-5">
                <h2 className="text-center fw-bold mb-5">Our Experience</h2>
                <div className="row text-center">

                    <div className="col-md-3 mb-4">
                        <h3 className="fw-bold text-primary">10+</h3>
                        <p>Years of Experience</p>
                    </div>

                    <div className="col-md-3 mb-4">
                        <h3 className="fw-bold text-primary">500+</h3>
                        <p>Weddings Organized</p>
                    </div>

                    <div className="col-md-3 mb-4">
                        <h3 className="fw-bold text-primary">100%</h3>
                        <p>Client Satisfaction</p>
                    </div>

                    <div className="col-md-3 mb-4">
                        <h3 className="fw-bold text-primary">200+</h3>
                        <p>Trusted Vendors</p>
                    </div>

                </div>
            </div>

            {/* ===== Testimonials ===== */}
            <div className="bg-secondary text-white py-5">
                <div className="container">
                    <h2 className="text-center fw-bold mb-5">
                        What Our Clients Say
                    </h2>

                    <div className="row text-center">

                        {/* Testimonial 1 */}
                        <div className="col-md-4 mb-4">
                            <div className="card bg-secondary text-white h-100 p-4 shadow">

                                <img
                                    src={couple1}
                                    alt="Priya & Arjun"
                                    className="rounded-circle mx-auto mb-3"
                                    width="100"
                                    height="100"
                                    style={{ objectFit: "cover" }}
                                />

                                <p>
                                    "They made our dream wedding come true.
                                    Everything was perfectly organized!"
                                </p>

                                <h6 className="mt-3 fw-bold">
                                    - Priya & Arjun
                                </h6>
                            </div>
                        </div>

                        {/* Testimonial 2 */}
                        <div className="col-md-4 mb-4">
                            <div className="card bg-secondary text-white h-100 p-4 shadow">

                                <img
                                    src={couple2}
                                    alt="Kavya & Rahul"
                                    className="rounded-circle mx-auto mb-3"
                                    width="100"
                                    height="100"
                                    style={{ objectFit: "cover" }}
                                />

                                <p>
                                    "Professional team with amazing creativity.
                                    Highly recommended!"
                                </p>

                                <h6 className="mt-3 fw-bold">
                                    - Kavya & Rahul
                                </h6>
                            </div>
                        </div>

                        {/* Testimonial 3 */}
                        <div className="col-md-4 mb-4">
                            <div className="card bg-secondary text-white h-100 p-4 shadow">

                                <img
                                    src={couple3}
                                    alt="Meena & Suresh"
                                    className="rounded-circle mx-auto mb-3"
                                    width="100"
                                    height="100"
                                    style={{ objectFit: "cover" }}
                                />

                                <p>
                                    "Stress-free planning and beautiful decoration.
                                    Thank you for the unforgettable day!"
                                </p>

                                <h6 className="mt-3 fw-bold">
                                    - Meena & Suresh
                                </h6>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
