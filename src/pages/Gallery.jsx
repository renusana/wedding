import "../App.css";
import gallery1 from "../assets/images/gallery1.jpg";
import gallery2 from "../assets/images/gallery2.jpg";
import gallery3 from "../assets/images/gallery3.jpg";
import gallery4 from "../assets/images/gallery4.webp";
import gallery5 from "../assets/images/gallery5.jpg";
import gallery6 from "../assets/images/gallery6.png";
import gallery7 from "../assets/images/gallery7.avif";
import gallery8 from "../assets/images/gallery8.jpg";
import gallery9 from "../assets/images/gallery9.jpg";

function Gallery() {

    const images = [
        gallery1,
        gallery2,
        gallery3,
        gallery4,
        gallery5,
        gallery6,
        gallery7,
        gallery8,
        gallery9
    ];

    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">Wedding Gallery</h2>

            <div className="row">
                {images.map((img, index) => (
                    <div key={index} className="col-md-4 col-sm-6 mb-4">
                        <div className="position-relative overflow-hidden rounded shadow-sm gallery-item">
                            <img
                                src={img}
                                alt="wedding"
                                className="img-fluid w-100"
                                style={{
                                    height: "300px",
                                    objectFit: "cover",
                                    transition: "transform 0.4s ease"
                                }}
                            />
                            <div className="gallery-overlay d-flex align-items-center justify-content-center text-white">
                                <h5>Beautiful Moments</h5>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Gallery;
