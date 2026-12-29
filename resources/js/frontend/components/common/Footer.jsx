
import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer className="glamora-footer">
            <div className="container">
                <div className="row g-4">

                    <div className="col-lg-4 col-md-6">
                        <h2 className="glamora-footer-logo">
                            Glamora<span>.</span>
                        </h2>

                        <p className="glamora-footer-about">
                            Discover your beauty with Glamora.
                            We provide premium beauty treatments,
                            professional salon services and quality
                            beauty products.
                        </p>

                        <div className="glamora-footer-socials">
                            <a href="#">f</a>
                            <a href="#">◎</a>
                            <a href="#">▶</a>
                            <a href="#">in</a>
                        </div>
                    </div>

                    <div className="col-lg-2 col-md-6">
                        <h5>Quick Links</h5>
                        <ul>
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/team">Our Team</Link></li>
                            <li><Link href="/gallery">Gallery</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <h5>Our Services</h5>
                        <ul>
                            <li><Link href="/services/hair-cut">Hair Styling</Link></li>
                            <li><Link href="/services/facial">Facial Treatment</Link></li>
                            <li><Link href="/services/bridal-makeup">Bridal Makeup</Link></li>
                            <li><Link href="/services/manicure">Manicure</Link></li>
                            <li><Link href="/services/body-massage">Body Massage</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <h5>Contact Information</h5>
                        <ul>
                            <li>Address: Dhaka, Bangladesh</li>
                            <li>Phone: +880 1234-567890</li>
                            <li>Email: info@glamora.com</li>
                        </ul>

                        <h6>Opening Hours</h6>
                        <p className="glamora-footer-hours">
                            Monday - Friday: 10 AM - 9 PM
                            <br />
                            Saturday - Sunday: 10 AM - 10 PM
                        </p>
                    </div>

                </div>

                <div className="glamora-footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Glamora Beauty Salon & Shop.
                        All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
