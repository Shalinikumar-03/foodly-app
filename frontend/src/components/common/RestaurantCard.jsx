import React from 'react';
import { Star, Clock, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './RestaurantCard.css';

const RestaurantCard = ({ restaurant }) => {
    return (
        <motion.div
            className="restaurant-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
        >
            <Link to={`/restaurant/${restaurant.id}`}>
                <div className="card-image">
                    <img src={restaurant.image} alt={restaurant.name} />
                    {restaurant.tag && <span className="card-tag">{restaurant.tag}</span>}
                    <button className="wishlist-btn" onClick={(e) => { e.preventDefault(); }}>
                        <Heart size={18} />
                    </button>
                </div>
                <div className="card-info">
                    <div className="card-header">
                        <h3>{restaurant.name}</h3>
                        <div className="card-rating">
                            <Star size={14} fill="white" />
                            <span>{restaurant.rating}</span>
                        </div>
                    </div>
                    <p className="card-cuisine">{restaurant.cuisine}</p>
                    <div className="card-footer">
                        <div className="footer-item">
                            <Clock size={14} />
                            <span>{restaurant.delivery_time}</span>
                        </div>
                        <div className="footer-dot"></div>
                        <div className="footer-item">
                            <span>₹{restaurant.price_for_two} for two</span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default RestaurantCard;
