import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, MapPin, User, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { cart } = useCart();
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container nav-content">
                <Link to="/" className="logo">
                    Food<span>ly</span>
                </Link>

                <div className="location-selector">
                    <MapPin size={18} className="icon-orange" />
                    <span>New Delhi, India</span>
                </div>

                <div className="nav-search">
                    <Search size={18} className="search-icon" />
                    <input type="text" placeholder="Search for restaurants, cuisines..." />
                </div>

                <div className="nav-links">
                    <Link to="/restaurants" className="nav-item">Offers</Link>
                    <Link to="/login" className="nav-item">Sign In</Link>
                    <Link to="/cart" className="cart-btn">
                        <ShoppingCart size={20} />
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </Link>
                    <Link to="/profile" className="profile-icon">
                        <User size={20} />
                    </Link>
                </div>

                <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <Link to="/restaurants" onClick={() => setIsMobileMenuOpen(false)}>Browse Restaurants</Link>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)}>Cart</Link>
                <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)}>Profile</Link>
            </div>
        </nav>
    );
};

export default Navbar;
