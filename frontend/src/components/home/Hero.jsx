import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            navigate(`/restaurants?search=${searchQuery}`);
        }
    };
    return (
        <div className="hero">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Discover the best food & drinks
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Explore top-rated restaurants, cafes, and bars in your city
                </motion.p>

                <motion.div
                    className="hero-search-container"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <div className="hero-location">
                        <MapPin size={20} className="icon-orange" />
                        <select>
                            <option>New Delhi</option>
                            <option>Mumbai</option>
                            <option>Bangalore</option>
                            <option>Chennai</option>
                        </select>
                    </div>
                    <div className="hero-divider"></div>
                    <div className="hero-search">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search for restaurant, cuisine or a dish"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={handleSearch}
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
