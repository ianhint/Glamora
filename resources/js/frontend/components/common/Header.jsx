
import { useState } from 'react';
import { Link } from '@inertiajs/react';
import {
    Search,
    UserRound,
    ShoppingBag,
    Menu,
    X,
    ChevronDown,
} from 'lucide-react';

const serviceGroups = [
    {
        title: 'Hair Services',
        services: [
            { name: 'Hair Cut', slug: 'hair-cut' },
            { name: 'Hair Styling', slug: 'hair-styling' },
            { name: 'Hair Coloring', slug: 'hair-coloring' },
            { name: 'Hair Treatment', slug: 'hair-treatment' },
        ],
    },
    {
        title: 'Skin Care',
        services: [
            { name: 'Facial', slug: 'facial' },
            { name: 'Clean Up', slug: 'clean-up' },
            { name: 'Skin Treatment', slug: 'skin-treatment' },
            { name: 'Skin Polishing', slug: 'skin-polishing' },
        ],
    },
    {
        title: 'Makeup',
        services: [
            { name: 'Bridal Makeup', slug: 'bridal-makeup' },
            { name: 'Party Makeup', slug: 'party-makeup' },
            { name: 'Engagement Makeup', slug: 'engagement-makeup' },
        ],
    },
    {
        title: 'Nail & Body Care',
        services: [
            { name: 'Manicure', slug: 'manicure' },
            { name: 'Pedicure', slug: 'pedicure' },
            { name: 'Nail Art', slug: 'nail-art' },
            { name: 'Body Massage', slug: 'body-massage' },
        ],
    },
];

const navLinks = [
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
    { name: 'Our Team', url: '/team' },
    { name: 'Gallery', url: '/gallery' },
    { name: 'Shop', url: '/shop' },
    { name: 'Contact', url: '/contact' },
];

export default function Header() {
    const [mobileShopOpen, setMobileShopOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);


    return (
        <header className="glamora-header">
            <div className="container">
                <div className="glamora-header-main">

                    {/* Logo */}
                    <Link href="/" className="glamora-logo">
                        <span>Glamora</span>
                        <small>BEAUTY SALON & SHOP</small>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="glamora-nav d-none d-lg-flex">

                        {navLinks.slice(0, 2).map((link) => (
                            <Link
                                key={link.name}
                                href={link.url}
                                className="glamora-nav-link"
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Services Mega Menu */}
                        <div className="glamora-dropdown">
                            <Link
                                href="/services"
                                className="glamora-nav-link glamora-dropdown-trigger"
                            >
                                Services
                                <ChevronDown size={15} />
                            </Link>

                            <div className="glamora-mega-menu">
                                <div className="glamora-mega-heading">
                                    <div>
                                        <span>EXPLORE OUR SERVICES</span>
                                        <h5>Beauty & Self Care</h5>
                                    </div>

                                    <Link
                                        href="/services"
                                        className="glamora-view-all"
                                    >
                                        View All Services →
                                    </Link>
                                </div>

                                <div className="row g-4">
                                    {serviceGroups.map((group) => (
                                        <div
                                            className="col-6 col-xl-3"
                                            key={group.title}
                                        >
                                            <h6 className="glamora-mega-title">
                                                {group.title}
                                            </h6>

                                            {group.services.map((service) => (
                                                <Link
                                                    key={service.slug}
                                                    href={`/services/${service.slug}`}
                                                    className="glamora-mega-link"
                                                >
                                                    {service.name}
                                                </Link>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {navLinks.slice(2).map((link) => (
                            <Link
                                key={link.name}
                                href={link.url}
                                className="glamora-nav-link"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Header Actions */}
                    <div className="glamora-actions">
                        <button
                            className="glamora-icon-btn"
                            aria-label="Search"
                        >
                            <Search size={19} />
                        </button>

                        <Link
                            href="/login"
                            className="glamora-icon-btn"
                            aria-label="Account"
                        >
                            <UserRound size={19} />
                        </Link>

                        <Link
                            href="/shop"
                            className="glamora-icon-btn"
                            aria-label="Shopping Bag"
                        >
                            <ShoppingBag size={19} />
                        </Link>

                        <button
                            className="glamora-mobile-toggle d-lg-none"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle navigation"
                        >
                            {menuOpen ? <X size={23} /> : <Menu size={23} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div
                    className={`glamora-mobile-menu d-lg-none ${
                        menuOpen ? 'show' : ''
                    }`}
                >
                    {navLinks.slice(0, 2).map((link) => (
                        <Link
                            key={link.name}
                            href={link.url}
                            className="glamora-mobile-link"
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* Mobile Services Dropdown */}
                    <div className="glamora-mobile-dropdown">
                        <button
                            className="glamora-mobile-link glamora-mobile-service-btn"
                            onClick={() =>
                                setMobileServicesOpen(!mobileServicesOpen)
                            }
                        >
                            Services
                            <ChevronDown
                                size={17}
                                className={mobileServicesOpen ? 'rotate' : ''}
                            />
                        </button>

                        {mobileServicesOpen && (
                            <div className="glamora-mobile-submenu">
                                <Link
                                    href="/services"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    All Services
                                </Link>

                                {serviceGroups.map((group) => (
                                    <div key={group.title}>
                                        <strong>{group.title}</strong>

                                        {group.services.map((service) => (
                                            <Link
                                                key={service.slug}
                                                href={`/services/${service.slug}`}
                                                onClick={() => setMenuOpen(false)}
                                            >
                                                {service.name}
                                            </Link>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>


{/* Mobile Shop Dropdown */}
<div className="glamora-mobile-dropdown">
    <button
        className="glamora-mobile-link glamora-mobile-service-btn"
        onClick={() => setMobileShopOpen(!mobileShopOpen)}
    >
        Shop
        <ChevronDown
            size={17}
            className={mobileShopOpen ? 'rotate' : ''}
        />
    </button>

    {mobileShopOpen && (
        <div className="glamora-mobile-submenu">
            <Link
                href="/shop"
                onClick={() => setMenuOpen(false)}
            >
                All Products
            </Link>

            {shopGroups.map((group) => (
                <div key={group.title}>
                    <strong>{group.title}</strong>

                    {group.products.map((product) => (
                        <Link
                            key={product.slug}
                            href={`/shop/category/${product.slug}`}
                            onClick={() => setMenuOpen(false)}
                        >
                            {product.name}
                        </Link>
                    ))}
                </div>
            ))}
        </div>
    )}
</div>


{/* Shop Mega Menu */}
<div className="glamora-dropdown">
    <Link
        href="/shop"
        className="glamora-nav-link glamora-dropdown-trigger"
    >
        Shop
        <ChevronDown size={15} />
    </Link>

    <div className="glamora-mega-menu glamora-shop-menu">
        <div className="glamora-mega-heading">
            <div>
                <span>EXPLORE OUR COLLECTION</span>
                <h5>Beauty Essentials</h5>
            </div>

            <Link href="/shop" className="glamora-view-all">
                View All Products →
            </Link>
        </div>

        <div className="row g-4">
            {shopGroups.map((group) => (
                <div className="col-6 col-xl-3" key={group.title}>
                    <h6 className="glamora-mega-title">
                        {group.title}
                    </h6>

                    {group.products.map((product) => (
                        <Link
                            key={product.slug}
                            href={`/shop/category/${product.slug}`}
                            className="glamora-mega-link"
                        >
                            {product.name}
                        </Link>
                    ))}
                </div>
            ))}
        </div>
    </div>
</div>


                    {navLinks.slice(2).map((link) => (
                        <Link
                            key={link.name}
                            href={link.url}
                            className="glamora-mobile-link"
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </header>
    );
}

const shopGroups = [
    {
        title: 'Skincare',
        products: [
            { name: 'Face Wash', slug: 'face-wash' },
            { name: 'Face Serum', slug: 'face-serum' },
            { name: 'Moisturizer', slug: 'moisturizer' },
            { name: 'Sunscreen', slug: 'sunscreen' },
        ],
    },
    {
        title: 'Hair Care',
        products: [
            { name: 'Shampoo', slug: 'shampoo' },
            { name: 'Conditioner', slug: 'conditioner' },
            { name: 'Hair Oil', slug: 'hair-oil' },
            { name: 'Hair Mask', slug: 'hair-mask' },
        ],
    },
    {
        title: 'Makeup',
        products: [
            { name: 'Lipstick', slug: 'lipstick' },
            { name: 'Foundation', slug: 'foundation' },
            { name: 'Mascara', slug: 'mascara' },
            { name: 'Blush', slug: 'blush' },
        ],
    },
    {
        title: 'Body Care',
        products: [
            { name: 'Body Lotion', slug: 'body-lotion' },
            { name: 'Body Scrub', slug: 'body-scrub' },
            { name: 'Perfume', slug: 'perfume' },
            { name: 'Body Wash', slug: 'body-wash' },
        ],
    },
];
