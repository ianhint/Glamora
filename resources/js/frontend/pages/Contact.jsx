
import FrontendLayout from '../layouts/FrontendLayout';

export default function Contact() {
    return (
        <FrontendLayout>
            {/* Contact Banner */}
            <section className="glamora-contact-banner">
                <div className="container text-center">
                    <span>GET IN TOUCH</span>
                    <h1>Contact Glamora</h1>
                    <p>
                        We would love to hear from you. Get in touch
                        with our beauty experts.
                    </p>
                </div>
            </section>

            {/* Contact Information */}
            <section className="glamora-contact-section">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="glamora-section-subtitle">
                            CONTACT US
                        </span>
                        <h2 className="glamora-section-title">
                            Let's Talk About Beauty
                        </h2>
                    </div>

                    <div className="row g-4 mb-5">
                        <div className="col-md-4">
                            <div className="glamora-contact-card">
                                <h5>Our Address</h5>
                                <p>Dhaka, Bangladesh</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="glamora-contact-card">
                                <h5>Phone Number</h5>
                                <p>+880 1234-567890</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="glamora-contact-card">
                                <h5>Email Address</h5>
                                <p>info@glamora.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="row g-5">
                        <div className="col-lg-6">
                            <div className="glamora-contact-form">
                                <h3>Send Us a Message</h3>
                                <p>
                                    Fill out the form below and our team
                                    will contact you.
                                </p>

                                <form onSubmit={(e) => e.preventDefault()}>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Your Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter your name"
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            placeholder="Enter your email"
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            className="form-control"
                                            placeholder="Enter your phone number"
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Message
                                        </label>
                                        <textarea
                                            className="form-control"
                                            rows="5"
                                            placeholder="Write your message..."
                                            required
                                        ></textarea>
                                    </div>

                                    <button type="submit">
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Business Hours */}
                        <div className="col-lg-6">
                            <div className="glamora-business-hours">
                                <h3>Opening Hours</h3>
                                <p>
                                    Visit us during our business hours.
                                </p>

                                <div className="hours-row">
                                    <span>Monday - Friday</span>
                                    <strong>10:00 AM - 9:00 PM</strong>
                                </div>

                                <div className="hours-row">
                                    <span>Saturday</span>
                                    <strong>10:00 AM - 10:00 PM</strong>
                                </div>

                                <div className="hours-row">
                                    <span>Sunday</span>
                                    <strong>11:00 AM - 8:00 PM</strong>
                                </div>

                                <div className="glamora-map-placeholder">
                                    <h4>Our Location</h4>
                                    <p>Dhaka, Bangladesh</p>
                                    <span>Google Map will be connected later.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </FrontendLayout>
    );
}
