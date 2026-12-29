
import FrontendLayout from '../layouts/FrontendLayout';

export default function ShopCategory({ slug }) {
    const categoryName = slug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    return (
        <FrontendLayout>
            <div className="container py-5 text-center">
                <h1>{categoryName}</h1>

                <p>
                    Explore our {categoryName} collection at Glamora.
                </p>
            </div>
        </FrontendLayout>
    );
}
