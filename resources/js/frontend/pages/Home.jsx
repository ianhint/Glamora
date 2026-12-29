
import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import FrontendLayout from '../layouts/FrontendLayout';

const slides = [
    {
        subtitle: 'WELCOME TO GLAMORA',
        title: 'Discover Your Natural Beauty',
        description:
            'Experience luxury beauty treatments and professional salon services designed just for you.',
        image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=1800',
        button: 'Explore Services',
        link: '/services',
    },
    {
        subtitle: 'FEEL BEAUTIFUL EVERY DAY',
        title: 'Your Beauty, Our Passion',
        description:
            'Refresh your look with our expert hairstylists and professional beauty specialists.',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1800',
        button: 'Meet Our Team',
        link: '/team',
    },
    {
        subtitle: 'PREMIUM BEAUTY EXPERIENCE',
        title: 'Elegance Starts With You',
        description:
            'Enjoy a relaxing beauty experience with premium products and personalized care.',
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1800',
        button: 'Book Appointment',
        link: '/contact',
    },
];

const services = [
    {
        title: 'Hair Styling',
        description: 'Professional haircuts, styling and hair treatments.',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=700',
        link: '/services/hair-styling',
    },
    {
        title: 'Facial Treatment',
        description: 'Refresh your skin with our relaxing facial treatments.',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700',
        link: '/services/facial',
    },
    {
        title: 'Bridal Makeup',
        description: 'Look stunning on your most special occasions.',
        image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=700',
        link: '/services/bridal-makeup',
    },
    {
        title: 'Manicure & Pedicure',
        description: 'Give your hands and feet the care they deserve.',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700',
        link: '/services/manicure',
    },
];

const products = [
    {
        name: 'Hydrating Face Serum',
        category: 'Skincare',
        price: '৳ 850',
        image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700',
    },
    {
        name: 'Luxury Hair Shampoo',
        category: 'Hair Care',
        price: '৳ 650',
        image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700',
    },
    {
        name: 'Premium Face Cream',
        category: 'Skincare',
        price: '৳ 950',
        image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700',
    },
    {
        name: 'Beauty Makeup Kit',
        category: 'Makeup',
        price: '৳ 1,250',
        image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700',
    },
];

const testimonials = [
    {
        name: 'Nusrat Jahan',
        position: 'Regular Customer',
        review: 'Amazing experience! The staff are very professional and the salon environment is beautiful.',
    },
    {
        name: 'Sarah Ahmed',
        position: 'Happy Customer',
        review: 'I loved my bridal makeup. The team understood exactly what I wanted. Highly recommended!',
    },
    {
        name: 'Ayesha Rahman',
        position: 'Regular Customer',
        review: 'Excellent service and very friendly staff. I always feel special whenever I visit Glamora.',
    },
];

export default function Home() {
    const [activeSlide, setActiveSlide] = useState(0);

    // Automatic Hero Slider
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide((previous) =>
                (previous + 1) % slides.length
            );
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const previousSlide = () => {
        setActiveSlide((previous) =>
            (previous - 1 + slides.length) % slides.length
        );
    };

    const nextSlide = () => {
        setActiveSlide((previous) =>
            (previous + 1) % slides.length
        );
    };

    return (
        <FrontendLayout>

            {/* ================= HERO SLIDER ================= */}

            <section className="glamora-hero">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`glamora-hero-slide ${
                            activeSlide === index ? 'active' : ''
                        }`}
                        style={{
                            backgroundImage: `linear-gradient(
                                rgba(35, 20, 25, 0.55),
                                rgba(35, 20, 25, 0.55)
                            ), url("${slide.image}")`,
                        }}
                    >
                        <div className="container">
                            <div className="glamora-hero-content">
                                <span>{slide.subtitle}</span>

                                <h1>{slide.title}</h1>

                                <p>{slide.description}</p>

                                <Link
                                    href={slide.link}
                                    className="glamora-primary-btn"
                                >
                                    {slide.button}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}

                <button
                    className="glamora-hero-arrow prev"
                    onClick={previousSlide}
                    aria-label="Previous slide"
                >
                    &#10094;
                </button>

                <button
                    className="glamora-hero-arrow next"
                    onClick={nextSlide}
                    aria-label="Next slide"
                >
                    &#10095;
                </button>

                <div className="glamora-hero-dots">
                    {slides.map((slide, index) => (
                        <button
                            key={index}
                            className={activeSlide === index ? 'active' : ''}
                            onClick={() => setActiveSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* ================= FEATURED SERVICES ================= */}

            <section className="glamora-home-services">
                <div className="container">

                    <div className="glamora-home-heading text-center">
                        <span>WHAT WE OFFER</span>
                        <h2>Our Featured Services</h2>
                        <p>
                            Discover our professional beauty services
                            designed to make you feel confident and beautiful.
                        </p>
                    </div>

                    <div className="row g-4">
                        {services.map((service) => (
                            <div
                                className="col-sm-6 col-lg-3"
                                key={service.title}
                            >
                                <div className="glamora-service-card">
                                    <div className="glamora-service-image">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                        />
                                    </div>

                                    <div className="glamora-service-info">
                                        <h4>{service.title}</h4>
                                        <p>{service.description}</p>

                                        <Link href={service.link}>
                                            Explore Service →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-5">
                        <Link
                            href="/services"
                            className="glamora-outline-btn"
                        >
                            View All Services
                        </Link>
                    </div>

                </div>
            </section>

            {/* ================= POPULAR PRODUCTS ================= */}

            <section className="glamora-home-products">
                <div className="container">

                    <div className="glamora-home-heading text-center">
                        <span>OUR BEAUTY SHOP</span>
                        <h2>Popular Beauty Products</h2>
                        <p>
                            Explore our selected beauty and skincare products.
                        </p>
                    </div>

                    <div className="row g-4">
                        {products.map((product) => (
                            <div
                                className="col-sm-6 col-lg-3"
                                key={product.name}
                            >
                                <div className="glamora-product-card">
                                    <div className="glamora-product-image">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                        />
                                        <span>Popular</span>
                                    </div>

                                    <div className="glamora-product-info">
                                        <small>{product.category}</small>
                                        <h5>{product.name}</h5>
                                        <strong>{product.price}</strong>

                                        <Link href="/shop">
                                            Explore Shop →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-5">
                        <Link
                            href="/shop"
                            className="glamora-outline-btn"
                        >
                            Explore All Products
                        </Link>
                    </div>

                </div>
            </section>

            {/* ================= WHY CHOOSE US ================= */}

            <section className="glamora-why-section">
                <div className="container">
                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">
                            <div className="glamora-why-image">
                                <img
                                    src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1000"
                                    alt="Glamora Beauty Experience"
                                />
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="glamora-why-content">
                                <span>WHY CHOOSE GLAMORA</span>

                                <h2>
                                    Beauty Care That Makes You Feel Special
                                </h2>

                                <p>
                                    At Glamora, we believe everyone deserves
                                    to feel beautiful and confident. Our
                                    professional team provides personalized
                                    care in a relaxing environment.
                                </p>

                                <div className="glamora-why-item">
                                    <div className="glamora-why-number">01</div>
                                    <div>
                                        <h5>Professional Experts</h5>
                                        <p>
                                            Skilled beauty professionals
                                            dedicated to quality service.
                                        </p>
                                    </div>
                                </div>

                                <div className="glamora-why-item">
                                    <div className="glamora-why-number">02</div>
                                    <div>
                                        <h5>Premium Products</h5>
                                        <p>
                                            Carefully selected beauty products
                                            for your personal care.
                                        </p>
                                    </div>
                                </div>

                                <div className="glamora-why-item">
                                    <div className="glamora-why-number">03</div>
                                    <div>
                                        <h5>Relaxing Environment</h5>
                                        <p>
                                            Enjoy a comfortable and welcoming
                                            salon experience.
                                        </p>
                                    </div>
                                </div>

                                <Link
                                    href="/about"
                                    className="glamora-primary-btn"
                                >
                                    Learn More About Us
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ================= TESTIMONIALS ================= */}

            <section className="glamora-testimonial-section">
                <div className="container">

                    <div className="glamora-home-heading text-center">
                        <span>CLIENT TESTIMONIALS</span>
                        <h2>What Our Customers Say</h2>
                        <p>
                            Real experiences from people who love Glamora.
                        </p>
                    </div>

                    <div className="row g-4">
                        {testimonials.map((item) => (
                            <div
                                className="col-md-4"
                                key={item.name}
                            >
                                <div className="glamora-testimonial-card">
                                    <div className="glamora-review-stars">
                                        ★★★★★
                                    </div>

                                    <p>"{item.review}"</p>

                                    <h5>{item.name}</h5>
                                    <span>{item.position}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* ================= SALON STATISTICS ================= */}

            <section className="glamora-stats-section">
                <div className="container">
                    <div className="row g-4 text-center">

                        <div className="col-6 col-lg-3">
                            <div className="glamora-stat-card">
                                <h2>5+</h2>
                                <p>Years Experience</p>
                            </div>
                        </div>

                        <div className="col-6 col-lg-3">
                            <div className="glamora-stat-card">
                                <h2>2K+</h2>
                                <p>Happy Customers</p>
                            </div>
                        </div>

                        <div className="col-6 col-lg-3">
                            <div className="glamora-stat-card">
                                <h2>15+</h2>
                                <p>Beauty Experts</p>
                            </div>
                        </div>

                        <div className="col-6 col-lg-3">
                            <div className="glamora-stat-card">
                                <h2>20+</h2>
                                <p>Beauty Services</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ================= FAQ SECTION ================= */}

            <section className="glamora-faq-section">
                <div className="container">

                    <div className="glamora-home-heading text-center">
                        <span>FREQUENTLY ASKED QUESTIONS</span>
                        <h2>Have Any Questions?</h2>
                        <p>
                            Find answers to some common questions about
                            our salon and beauty services.
                        </p>
                    </div>

                    <div className="glamora-faq-list">

                        <details className="glamora-faq-item">
                            <summary>
                                How can I book an appointment?
                            </summary>
                            <p>
                                You can contact us through our Contact
                                page to request a beauty appointment.
                            </p>
                        </details>

                        <details className="glamora-faq-item">
                            <summary>
                                What beauty services does Glamora offer?
                            </summary>
                            <p>
                                We offer hair styling, facial treatment,
                                bridal makeup, manicure, pedicure and
                                many other beauty services.
                            </p>
                        </details>

                        <details className="glamora-faq-item">
                            <summary>
                                Can I purchase beauty products online?
                            </summary>
                            <p>
                                Yes, Glamora includes an online beauty
                                shop where customers can explore our
                                beauty and skincare products.
                            </p>
                        </details>

                        <details className="glamora-faq-item">
                            <summary>
                                What are your salon opening hours?
                            </summary>
                            <p>
                                Our salon opening hours are Monday to
                                Friday from 10 AM to 9 PM and weekends
                                from 10 AM to 10 PM.
                            </p>
                        </details>

                        <details className="glamora-faq-item">
                            <summary>
                                Do you provide bridal makeup services?
                            </summary>
                            <p>
                                Yes, we provide professional bridal
                                makeup and special occasion makeup services.
                            </p>
                        </details>

                    </div>

                </div>
            </section>


            {/* ================= BOOKING CTA ================= */}

            <section className="glamora-booking-cta">
                <div className="container text-center">
                    <span>YOUR BEAUTY JOURNEY STARTS HERE</span>

                    <h2>
                        Ready to Experience the Glamora Difference?
                    </h2>

                    <p>
                        Book your beauty appointment today and let our
                        professionals take care of you.
                    </p>

                    <Link
                        href="/contact"
                        className="glamora-cta-btn"
                    >
                        Book Your Appointment →
                    </Link>
                </div>
            </section>

        </FrontendLayout>
    );
}
