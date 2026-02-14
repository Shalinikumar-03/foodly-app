import React from 'react';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h2 className="logo">Food<span>ly</span></h2>
                        <p>The best restaurants in your city, delivered to your doorstep.</p>
                        <div className="social-links">
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Youtube size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h3>Company</h3>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Team</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Blog</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h3>Contact</h3>
                        <ul>
                            <li><a href="#">Help & Support</a></li>
                            <li><a href="#">Partner with us</a></li>
                            <li><a href="#">Ride with us</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h3>Legal</h3>
                        <ul>
                            <li><a href="#">Terms & Conditions</a></li>
                            <li><a href="#">Cookie Policy</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 Foodly Technologies Pvt. Ltd.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
