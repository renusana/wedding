// Time line page

import proposal from "../assets/images/proposal.webp";
import lovebanner from "../assets/images/lovebanner.avif"

function Timeline() {

    const storyEvents = [
        {
            title: "First Meet",
            date: "2022",
            description: "We met for the first time at a friend's wedding. A simple hello turned into something beautiful."
        },
        {
            title: "The Proposal",
            date: "2023",
            description: "Under the stars, with a heart full of love, he asked the most important question."
        },
        {
            title: "Engagement",
            date: "2024",
            description: "With our families by our side, we promised forever to each other."
        },
        {
            title: "Wedding Day",
            date: "2026",
            description: "The beginning of our forever journey together."
        }
    ];

    return (
        <>

            {/* HERO SECTION */}
            <div
                className="text-white text-center d-flex align-items-center"
                style={{
                    height: "60vh",
                    backgroundImage: `
            linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
            url(${lovebanner})
        `,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat"
                }}
            >
                <div className="container">
                    <h1 className="display-3 fw-bold">Our Love Story</h1>
                    <p className="lead fs-4">
                        Every moment led us to this beautiful forever ❤️
                    </p>
                </div>
            </div>


            {/* STORY TIMELINE */}
            <div className="container my-5">
                <h2 className="text-center mb-5">Our Journey</h2>

                <div className="row">
                    {storyEvents.map((event, index) => (
                        <div key={index} className="col-md-6 mb-4">
                            <div className="card shadow-sm h-100 bg-danger-subtle">
                                <div className="card-body">
                                    <h5 className="card-title fw-bold">
                                        {event.title} - {event.date}
                                    </h5>
                                    <p className="card-text">
                                        {event.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* PROPOSAL STORY */}
            <div className="bg-light py-5">
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-md-6 mb-4">
                            <img
                                src={proposal}
                                alt="proposal"
                                className="img-fluid rounded-4 shadow w-100"
                            />
                        </div>

                        <div className="col-md-6">
                            <h3 className="fw-bold mb-3">The Proposal</h3>
                            <p>
                                It was a magical evening filled with laughter and love.
                                Under the golden sunset, he went down on one knee and asked
                                the question that changed our lives forever.
                            </p>
                            <p>
                                With tears of joy and a heart full of happiness, she said YES! 💍
                            </p>
                            <p>
                                From that moment on, we knew our journey together would be filled
                                with endless love, dreams, and beautiful memories.
                            </p>
                        </div>

                    </div>
                </div>
            </div>

            {/* QUOTE SECTION */}
            <div className="text-center py-5 bg-primary-subtle">
                <div className="container">
                    <h3 className="mb-4">"❤️ Two souls, one heart. ❤️"</h3>
                    <p className="lead">— Our Forever Begins 2026 —</p>
                </div>
            </div>

        </>
    );
}

export default Timeline;
