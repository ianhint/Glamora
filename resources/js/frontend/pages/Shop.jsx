
import { Link } from '@inertiajs/react';
import FrontendLayout from '../layouts/FrontendLayout';

const categories = [
    'Skincare',
    'Hair Care',
    'Makeup',
    'Body Care',
];

export default function Shop() {
    return (
        <FrontendLayout>
            <div className="container py-5">
                <div className="text-center mb-5">
                    <h1>Glamora Beauty Shop</h1>
                    <p>Discover your everyday beauty essentials.</p>
                </div>

                <div className="row g-4">
                    {categories.map((category) => {
                        const slug = category
                            .toLowerCase()
                            .replaceAll(' ', '-');

                        return (
                            <div className="col-md-6 col-lg-3" key={slug}>
                                <div className="card h-100 p-4">
                                    <h5>{category}</h5>

                                    <Link
                                        href={`/shop/category/${slug}`}
                                        className="text-decoration-none"
                                    >
                                        Explore Products →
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
