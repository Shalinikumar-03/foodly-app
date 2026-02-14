import React from 'react';
import { motion } from 'framer-motion';
import './CategoryScroll.css';

const categories = [
    { id: 1, name: "Pizza", icon: "🍕" },
    { id: 2, name: "Burger", icon: "🍔" },
    { id: 3, name: "Biryani", icon: "🥘" },
    { id: 4, name: "Desserts", icon: "🍰" },
    { id: 5, name: "Chicken", icon: "🍗" },
    { id: 6, name: "Healthy", icon: "🥗" },
    { id: 7, name: "Coffee", icon: "☕" },
    { id: 8, name: "Rolls", icon: "🌯" },
    { id: 9, name: "Pasta", icon: "🍝" },
    { id: 10, name: "Sushi", icon: "🍱" }
];

const CategoryScroll = () => {
    return (
        <div className="category-scroll">
            {categories.map((cat, index) => (
                <motion.div
                    key={cat.id}
                    className="category-item"
                    whileHover={{ y: -5 }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                    <div className="category-icon">{cat.icon}</div>
                    <p>{cat.name}</p>
                </motion.div>
            ))}
        </div>
    );
};

export default CategoryScroll;
