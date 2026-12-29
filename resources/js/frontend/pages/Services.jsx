
import { Link } from '@inertiajs/react';
import FrontendLayout from '../layouts/FrontendLayout';

const services = [
    'Hair Cut',
    'Hair Styling',
    'Hair Coloring',
    'Hair Treatment',
    'Facial',
    'Clean Up',
    'Skin Treatment',
    'Skin Polishing',
    'Bridal Makeup',
    'Party Makeup',
    'Engagement Makeup',
    'Manicure',
    'Pedicure',
    'Nail Art',
    'Body Massage',
];

export default function Services() {
    return (
        <FrontendLayout>
            <div className="container py-5">
                <div className="text-center mb-5">
                    <h1>Our Beauty Services</h1>
                    <p>Discover the perfect beauty treatment for you.</p>
                </div>

                <div className="row g-4">
                    {services.map((service) => {
                        const slug = service
                            .toLowerCase()
                            .replaceAll(' ', '-');

                        return (
                            <div className="col-md-4 col-lg-3" key={slug}>
                                <div className="card h-100 p-3">
                                    <h5>{service}</h5>

                                    <Link
                                        href={`/services/${slug}`}
                                        className="text-decoration-none"
                                    >
                                        Explore Service →
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </FrontendLayout>
    );
}
