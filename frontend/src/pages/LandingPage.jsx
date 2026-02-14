import React from 'react';
import Hero from '../components/home/Hero';
import CategoryScroll from '../components/home/CategoryScroll';
import RestaurantCard from '../components/common/RestaurantCard';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
    const topRestaurants = [
        {
            id: 1,
            name: "Pizza Haven",
            rating: 4.5,
            cuisine: "Italian, Fast Food",
            delivery_time: "25-30 min",
            price_for_two: 500,
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop",
            tag: "Free Delivery"
        },
        {
            id: 2,
            name: "Burger King",
            rating: 4.2,
            cuisine: "American, Burgers",
            delivery_time: "20-25 min",
            price_for_two: 400,
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1998&auto=format&fit=crop",
            tag: "Top Rated"
        },
        {
            id: 3,
            name: "Spice Garden",
            rating: 4.8,
            cuisine: "Indian, North Indian",
            delivery_time: "35-40 min",
            price_for_two: 800,
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
            tag: "Trending"
        },
        {
            id: 4,
            name: "Sushi World",
            rating: 4.6,
            cuisine: "Japanese, Seafood",
            delivery_time: "40-45 min",
            price_for_two: 1200,
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop",
            tag: "Gourmet"
        }
    ];

    return (
        <div className="landing-page">
            <Hero />

            <section className="categories-section">
                <div className="container">
                    <h2 className="section-title">What's on your mind?</h2>
                    <CategoryScroll />
                </div>
            </section>

            <section className="offers-section">
                <div className="container">
                    <div className="offers-grid">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="offer-card promo-1"
                        >
                            <div className="offer-content">
                                <h3>60% OFF</h3>
                                <p>Up to $120 on your first order</p>
                                <Link to="/restaurants" className="btn-small">Order Now</Link>
                            </div>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="offer-card promo-2"
                        >
                            <div className="offer-content">
                                <h3>Free Delivery</h3>
                                <p>On orders above $500</p>
                                <Link to="/restaurants" className="btn-small">Browse</Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="top-rated-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Top rated restaurants</h2>
                        <Link to="/restaurants" className="view-all">View all</Link>
                    </div>
                    <div className="restaurant-grid">
                        {topRestaurants.map(restaurant => (
                            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
