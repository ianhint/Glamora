
import FrontendLayout from '../layouts/FrontendLayout';
import { Sparkles, Heart, Award, Users } from 'lucide-react';

const features = [
    {
        icon: Sparkles,
        title: 'Premium Beauty Care',
        description:
            'We provide premium beauty treatments using quality products and modern techniques.',
    },
    {
        icon: Heart,
        title: 'Customer Satisfaction',
        description:
            'Our priority is to make every customer feel comfortable, confident and beautiful.',
    },
    {
        icon: Award,
        title: 'Professional Team',
        description:
            'Our experienced beauty professionals are dedicated to delivering excellent service.',
    },
    {
        icon: Users,
        title: 'Personalized Service',
        description:
            'Every customer receives personalized care according to their beauty needs.',
    },
];

export default function About() {
    return (
        <FrontendLayout>
            {/* Page Banner */}
            <section className="glamora-about-banner">
                <div className="container text-center">
                    <span>DISCOVER OUR STORY</span>
                    <h1>About Glamora</h1>
                    <p>Beauty, Elegance & Confidence</p>
                </div>
            </section>

            {/* About Section */}
            <section className="glamora-about-section">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <div className="glamora-about-image">
                                <img
                                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900"
                                    alt="Beauty salon interior"
                                />
                                <div className="glamora-about-experience">
                                    <h3>Glamora</h3>
                                    <p>Beauty & Care</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <span className="glamora-section-subtitle">
                                WELCOME TO GLAMORA
                            </span>

                            <h2 className="glamora-section-title">
                                Your Beauty, Our Passion
                            </h2>

                            <p className="glamora-about-text">
                                Welcome to Glamora Beauty Salon & Shop, your
                                destination for beauty, elegance and self-care.
                                We believe that everyone deserves to feel
                                beautiful and confident.
                            </p>

                            <p className="glamora-about-text">
                                Our goal is to provide a comfortable beauty
                                experience through professional salon services,
                                quality beauty products and personalized care.
                            </p>

                            <p className="glamora-about-text">
                                From skincare and hair treatments to makeup
                                and beauty essentials, Glamora brings everything
                                together in one place.
                            </p>

                            <a href="/services" className="glamora-about-btn">
                                Explore Our Services
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="glamora-mission-section">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="glamora-mission-card">
                                <span>01</span>
                                <h3>Our Mission</h3>
                                <p>
                                    To provide quality beauty services and
                                    products that help our customers feel
                                    confident, comfortable and beautiful.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="glamora-mission-card">
                                <span>02</span>
                                <h3>Our Vision</h3>
                                <p>
                                    To become a trusted beauty destination
                                    known for excellent service, customer
                                    satisfaction and quality beauty products.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="glamora-why-section">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="glamora-section-subtitle">
                            WHY GLAMORA
                        </span>
                        <h2 className="glamora-section-title">
                            Why Choose Us?
                        </h2>
                        <p className="text-muted">
                            We care about your beauty, comfort and confidence.
                        </p>
                    </div>

                    <div className="row g-4">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div className="col-md-6 col-lg-3" key={index}>
                                    <div className="glamora-feature-card">
                                        <div className="glamora-feature-icon">
                                            <Icon size={28} />
                                        </div>

                                        <h5>{feature.title}</h5>
                                        <p>{feature.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </FrontendLayout>
    );
}
