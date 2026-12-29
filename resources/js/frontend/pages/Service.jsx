
import FrontendLayout from '../layouts/FrontendLayout';

export default function Service({ slug }) {
    const serviceName = slug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    return (
        <FrontendLayout>
            <div className="container py-5">
                <div className="text-center">
                    <h1>{serviceName}</h1>

                    <p className="mt-3">
                        Discover our professional {serviceName} service
                        at Glamora Beauty Salon.
                    </p>
                </div>
            </div>
        </FrontendLayout>
    );
}
