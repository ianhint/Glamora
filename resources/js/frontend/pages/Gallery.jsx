
import { useState, useEffect } from 'react';
import FrontendLayout from '../layouts/FrontendLayout';

const galleryItems = [
    {
        title: 'Luxury Salon Interior',
        category: 'Interior',
        image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=800',
    },
    {
        title: 'Professional Hair Styling',
        category: 'Hair',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800',
    },
    {
        title: 'Bridal Makeup',
        category: 'Makeup',
        image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800',
    },
    {
        title: 'Beauty Treatment',
        category: 'Skincare',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800',
    },
    {
        title: 'Hair Care Experience',
        category: 'Hair',
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800',
    },
    {
        title: 'Professional Makeup',
        category: 'Makeup',
        image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800',
    },
    {
        title: 'Relaxing Facial',
        category: 'Skincare',
        image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800',
    },
    {
        title: 'Our Beautiful Salon',
        category: 'Interior',
        image: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d4?w=800',
    },
];

const categories = ['All', 'Interior', 'Hair', 'Makeup', 'Skincare'];

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedImage, setSelectedImage] = useState(null);

    const filteredItems =
        activeCategory === 'All'
            ? galleryItems
            : galleryItems.filter(
                  (item) => item.category === activeCategory,
              );

    const showPrevious = () => {
        const currentIndex = filteredItems.findIndex(
            (item) => item.title === selectedImage.title,
        );

        const previousIndex =
            (currentIndex - 1 + filteredItems.length) %
            filteredItems.length;

        setSelectedImage(filteredItems[previousIndex]);
    };

    const showNext = () => {
        const currentIndex = filteredItems.findIndex(
            (item) => item.title === selectedImage.title,
        );

        const nextIndex = (currentIndex + 1) % filteredItems.length;

        setSelectedImage(filteredItems[nextIndex]);
    };


    // Keyboard Navigation
    useEffect(() => {
        if (!selectedImage) return;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSelectedImage(null);
            }

            if (event.key === 'ArrowLeft') {
                showPrevious();
            }

            if (event.key === 'ArrowRight') {
                showNext();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedImage, filteredItems]);


    return (
        <FrontendLayout>
            {/* Gallery Banner */}
            <section className="glamora-gallery-banner">
                <div className="container text-center">
                    <span>OUR BEAUTY COLLECTION</span>
                    <h1>Glamora Gallery</h1>
                    <p>
                        Explore our salon, beauty treatments and
                        unforgettable transformations.
                    </p>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="glamora-gallery-section">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="glamora-section-subtitle">
                            OUR GALLERY
                        </span>

                        <h2 className="glamora-section-title">
                            Beauty In Every Detail
                        </h2>

                        <p className="text-muted">
                            Discover the world of beauty and elegance
                            at Glamora.
                        </p>
                    </div>

                    {/* Category Filter */}
                    <div className="glamora-gallery-filters">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={
                                    activeCategory === category
                                        ? 'active'
                                        : ''
                                }
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Gallery Images */}
                    <div className="row g-4">
                        {filteredItems.map((item) => (
                            <div
                                className="col-sm-6 col-lg-4"
                                key={item.title}
                            >
                                <div
                                    className="glamora-gallery-card"
                                    onClick={() => setSelectedImage(item)}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                    />

                                    <div className="glamora-gallery-overlay">
                                        <span>{item.category}</span>
                                        <h4>{item.title}</h4>
                                        <small>Click to View</small>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {selectedImage && (
                <div
                    className="glamora-lightbox"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="glamora-lightbox-close"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Close image"
                    >
                        &times;
                    </button>

                    <button
                        className="glamora-lightbox-prev"
                        onClick={(e) => {
                            e.stopPropagation();
                            showPrevious();
                        }}
                        aria-label="Previous image"
                    >
                        &#10094;
                    </button>

                    <div
                        className="glamora-lightbox-content"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedImage.image}
                            alt={selectedImage.title}
                        />

                        
<div className="glamora-lightbox-caption">
    <span>{selectedImage.category}</span>
    <h4>{selectedImage.title}</h4>

    <p>
        {filteredItems.findIndex(
            (item) => item.title === selectedImage.title
        ) + 1}
        {' / '}
        {filteredItems.length}
    </p>
</div>

                    </div>

                    <button
                        className="glamora-lightbox-next"
                        onClick={(e) => {
                            e.stopPropagation();
                            showNext();
                        }}
                        aria-label="Next image"
                    >
                        &#10095;
                    </button>
                </div>
            )}
        </FrontendLayout>
    );
}
