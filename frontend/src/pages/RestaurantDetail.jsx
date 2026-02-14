import React, { useState } from 'react';
import { Star, Clock, Info, Search, Heart, Share2, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './RestaurantDetail.css';

const RestaurantDetail = () => {
    const [activeCategory, setActiveCategory] = useState('Recommended');
    const { cart, addToCart, updateQuantity, cartTotal } = useCart();

    const restaurant = {
        name: "Pizza Haven",
        cuisine: "Italian, Fast Food, Desserts",
        rating: 4.5,
        reviews: "10k+",
        delivery_time: "25-30 min",
        price_for_two: 500,
        offer: "60% OFF up to ₹120",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop"
    };

    const menu = [
        {
            category: "Recommended",
            items: [
                { id: 101, name: "Margherita Pizza", price: 299, desc: "Classic delight with 100% real mozzarella cheese", rating: 4.2, image: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?q=80&w=2070&auto=format&fit=crop", isVeg: true },
                { id: 102, name: "Pepperoni Passion", price: 499, desc: "Loaded with extra pepperoni and mozzarella", rating: 4.8, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=2080&auto=format&fit=crop", isVeg: false }
            ]
        },
        {
            category: "Garlic Breads",
            items: [
                { id: 103, name: "Stuffed Garlic Bread", price: 199, desc: "Freshly baked bread with cheese, sweet corn and jalapeños", rating: 4.5, image: "https://images.unsplash.com/photo-1619860860774-1e2e17343432?q=80&w=2070&auto=format&fit=crop", isVeg: true }
            ]
        }
    ];

    return (
        <div className="restaurant-detail">
            <div className="container">
                <div className="breadcrumb">
                    Home / New Delhi / Pizza Haven
                </div>

                <section className="res-header">
                    <div className="res-info">
                        <h1>{restaurant.name}</h1>
                        <p className="res-cuisine">{restaurant.cuisine}</p>
                        <p className="res-address">Sector 23, Rohini, New Delhi</p>
                        <div className="res-stats">
                            <div className="stat-item rating-box">
                                <Star size={16} fill="white" />
                                <span>{restaurant.rating} ({restaurant.reviews} reviews)</span>
                            </div>
                            <div className="stat-item border-left">
                                <Clock size={16} />
                                <span>{restaurant.delivery_time}</span>
                            </div>
                            <div className="stat-item border-left">
                                <span>₹{restaurant.price_for_two} for two</span>
                            </div>
                        </div>
                    </div>
                    <div className="res-actions">
                        <button className="icon-btn"><Heart size={20} /></button>
                        <button className="icon-btn"><Share2 size={20} /></button>
                    </div>
                </section>

                <section className="offers-res">
                    <div className="offer-tag">
                        <span className="offer-code">{restaurant.offer}</span>
                        <span className="offer-use">USE WELCOME60</span>
                    </div>
                </section>

                <div className="menu-layout">
                    <aside className="menu-sidebar">
                        {menu.map(cat => (
                            <button
                                key={cat.category}
                                className={`menu-cat-btn ${activeCategory === cat.category ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat.category)}
                            >
                                {cat.category}
                            </button>
                        ))}
                    </aside>

                    <main className="menu-content">
                        <div className="menu-search">
                            <Search size={18} />
                            <input type="text" placeholder="Search for dishes..." />
                        </div>

                        {menu.map(cat => (
                            <div key={cat.category} className="menu-category-section" id={cat.category}>
                                <h2 className="category-title">{cat.category}</h2>
                                <div className="menu-items">
                                    {cat.items.map(item => (
                                        <div key={item.id} className="menu-item-card">
                                            <div className="item-details">
                                                <div className={item.isVeg ? "veg-icon" : "non-veg-icon"}></div>
                                                <h3>{item.name}</h3>
                                                <p className="item-price">₹{item.price}</p>
                                                <p className="item-desc">{item.desc}</p>
                                            </div>
                                            <div className="item-image-wrapper">
                                                <img src={item.image} alt={item.name} />
                                                <button
                                                    className="add-btn"
                                                    onClick={() => addToCart(item)}
                                                >
                                                    ADD <Plus size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </main>

                    <aside className="cart-sidebar">
                        <div className="cart-preview">
                            <h3>Cart</h3>
                            {cart.length > 0 ? (
                                <div className="cart-full">
                                    <div className="cart-items-mini">
                                        {cart.map(item => (
                                            <div key={item.id} className="mini-cart-item">
                                                <div className="item-name-qty">
                                                    <div className={item.isVeg ? "veg-icon-small" : "non-veg-icon-small"}></div>
                                                    <span>{item.name}</span>
                                                </div>
                                                <div className="mini-qty-controls">
                                                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                                                    <span>{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                                                </div>
                                                <div className="mini-item-price">₹{item.price * item.quantity}</div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="cart-mini-footer">
                                        <div className="mini-subtotal">
                                            <span>Subtotal</span>
                                            <span>₹{cartTotal}</span>
                                        </div>
                                        <p className="extra-charges">Extra charges may apply</p>
                                        <Link to="/cart" className="btn btn-primary checkout-mini-btn">
                                            Checkout
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                <div className="empty-cart">
                                    <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-5521508-4610092.png" alt="Empty Cart" />
                                    <p>Your cart is empty</p>
                                    <span>Add some items from the menu to build your cart!</span>
                                </div>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default RestaurantDetail;
