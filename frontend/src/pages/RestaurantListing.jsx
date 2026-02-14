import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import RestaurantCard from '../components/common/RestaurantCard';
import './RestaurantListing.css';

const RestaurantListing = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const search = params.get('search');
        if (search) {
            setSearchQuery(search);
        }
    }, [location]);

    const restaurants = [
        { id: 1, name: "Pizza Haven", rating: 4.5, cuisine: "Italian, Fast Food", delivery_time: "25-30 min", price_for_two: 500, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
        { id: 2, name: "Burger King", rating: 4.2, cuisine: "American, Burgers", delivery_time: "20-25 min", price_for_two: 400, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1998&auto=format&fit=crop" },
        { id: 3, name: "Spice Garden", rating: 4.8, cuisine: "Indian, North Indian", delivery_time: "35-40 min", price_for_two: 800, image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" },
        { id: 4, name: "Sushi World", rating: 4.6, cuisine: "Japanese, Seafood", delivery_time: "40-45 min", price_for_two: 1200, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop" },
        { id: 5, name: "Taco Bell", rating: 4.0, cuisine: "Mexican, Fast Food", delivery_time: "20-25 min", price_for_two: 300, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=2080&auto=format&fit=crop" },
        { id: 6, name: "Healthy Bites", rating: 4.4, cuisine: "Healthy Food, Salads", delivery_time: "25-30 min", price_for_two: 600, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },
        { id: 7, name: "Sweet Dreams", rating: 4.9, cuisine: "Desserts, Ice Cream", delivery_time: "15-20 min", price_for_two: 350, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=2070&auto=format&fit=crop" },
        { id: 8, name: "Cafe Coffee Day", rating: 4.1, cuisine: "Coffee, Snacks", delivery_time: "20-25 min", price_for_two: 450, image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop" }
    ];

    const filters = ["All", "Rating 4.0+", "Pure Veg", "Offers", "Price: Low to High", "Delivery Time"];

    const filteredRestaurants = restaurants.filter(res => {
        const matchesSearch = res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            res.cuisine.toLowerCase().includes(searchQuery.toLowerCase());

        if (activeFilter === 'Rating 4.0+') return matchesSearch && res.rating >= 4.0;
        // Simplified filter logic for other options as it's a mock
        return matchesSearch;
    });

    return (
        <div className="listing-page">
            <div className="filter-sticky">
                <div className="container filter-container">
                    <div className="filter-list">
                        <button className="filter-pill main-filter">
                            <Filter size={16} />
                            <span>Filters</span>
                        </button>
                        {filters.map(filter => (
                            <button
                                key={filter}
                                className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
                                onClick={() => setActiveFilter(filter)}
                            >
                                {filter}
                                {filter === "Price: Low to High" && <ChevronDown size={14} />}
                            </button>
                        ))}
                    </div>
                    <div className="listing-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search in this list..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="container">
                <h1 className="listing-title">Restaurants in New Delhi</h1>
                <div className="restaurant-grid">
                    {filteredRestaurants.length > 0 ? (
                        filteredRestaurants.map(res => (
                            <RestaurantCard key={res.id} restaurant={res} />
                        ))
                    ) : (
                        <div className="no-results">
                            <p>No restaurants found matching "{searchQuery}"</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RestaurantListing;
