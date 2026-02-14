import React, { useState } from 'react';
import { Minus, Plus, Trash2, MapPin, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
    // Using global cart state instead of local

    const subtotal = cartTotal;
    const deliveryFee = cart.length > 0 ? 40 : 0;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + deliveryFee + tax;

    return (
        <div className="cart-page">
            <div className="container">
                <h1 className="page-title">Shopping Cart</h1>

                <div className="cart-grid">
                    <div className="cart-items-column">
                        {cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-img" />
                                <div className="cart-item-info">
                                    <h3>{item.name}</h3>
                                    <p className="item-price-unit">₹{item.price} each</p>
                                </div>
                                <div className="quantity-controls">
                                    <button className="q-btn" onClick={() => updateQuantity(item.id, -1)}><Minus size={16} /></button>
                                    <span>{item.quantity}</span>
                                    <button className="q-btn" onClick={() => updateQuantity(item.id, 1)}><Plus size={16} /></button>
                                </div>
                                <div className="cart-item-price">
                                    ₹{item.price * item.quantity}
                                </div>
                                <button className="remove-btn" onClick={() => removeFromCart(item.id)}><Trash2 size={18} /></button>
                            </div>
                        ))}

                        <Link to="/restaurants" className="continue-shopping">
                            ← Continue Shopping
                        </Link>
                    </div>

                    <div className="cart-summary-column">
                        <div className="summary-card">
                            <h3>Order Summary</h3>
                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>₹{subtotal}</span>
                            </div>
                            <div className="summary-row">
                                <span>Delivery Fee</span>
                                <span>₹{deliveryFee}</span>
                            </div>
                            <div className="summary-row">
                                <span>Tax (5%)</span>
                                <span>₹{tax}</span>
                            </div>
                            <div className="promo-input">
                                <input type="text" placeholder="Promo Code" />
                                <button>Apply</button>
                            </div>
                            <div className="summary-total">
                                <span>Total</span>
                                <span>₹{total}</span>
                            </div>
                            <Link to="/checkout" className="btn btn-primary checkout-btn">
                                Proceed to Checkout
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
