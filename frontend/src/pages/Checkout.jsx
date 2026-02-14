import React, { useState } from 'react';
import { MapPin, Plus, CreditCard, Wallet, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
    const [paymentMethod, setPaymentMethod] = useState('card');
    const navigate = useNavigate();

    return (
        <div className="checkout-page">
            <div className="container">
                <h1 className="page-title">Checkout</h1>

                <div className="checkout-grid">
                    <div className="checkout-left">
                        <section className="checkout-section">
                            <div className="section-header">
                                <div className="step-num">1</div>
                                <h2>Delivery Address</h2>
                            </div>
                            <div className="address-grid">
                                <div className="address-card active">
                                    <div className="address-type">
                                        <MapPin size={18} />
                                        <span>Home</span>
                                    </div>
                                    <p>H.No 123, Street 4, Sector 7, Rohini, New Delhi - 110085</p>
                                    <button className="deliver-here">Deliver Here</button>
                                </div>
                                <div className="address-card add-new">
                                    <Plus size={32} />
                                    <span>Add New Address</span>
                                </div>
                            </div>
                        </section>

                        <section className="checkout-section">
                            <div className="section-header">
                                <div className="step-num">2</div>
                                <h2>Payment Method</h2>
                            </div>
                            <div className="payment-options">
                                <div
                                    className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}
                                    onClick={() => setPaymentMethod('card')}
                                >
                                    <CreditCard size={24} />
                                    <div className="payment-info">
                                        <p className="payment-name">Credit / Debit Card</p>
                                        <p className="payment-desc">Safe & Secure Payment</p>
                                    </div>
                                </div>
                                <div
                                    className={`payment-option ${paymentMethod === 'upi' ? 'selected' : ''}`}
                                    onClick={() => setPaymentMethod('upi')}
                                >
                                    <Wallet size={24} />
                                    <div className="payment-info">
                                        <p className="payment-name">UPI / Net Banking</p>
                                        <p className="payment-desc">Pay using Google Pay, PhonePe etc.</p>
                                    </div>
                                </div>
                                <div
                                    className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}
                                    onClick={() => setPaymentMethod('cod')}
                                >
                                    <Truck size={24} />
                                    <div className="payment-info">
                                        <p className="payment-name">Cash on Delivery</p>
                                        <p className="payment-desc">Pay when your food arrives</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div className="checkout-right">
                        <div className="order-summary-card">
                            <h3>Order From</h3>
                            <p className="res-name">Pizza Haven</p>

                            <div className="order-items-mini">
                                <div className="mini-item">
                                    <span>2 x Margherita Pizza</span>
                                    <span>₹598</span>
                                </div>
                                <div className="mini-item">
                                    <span>1 x Stuffed Garlic Bread</span>
                                    <span>₹199</span>
                                </div>
                            </div>

                            <div className="bill-details">
                                <div className="bill-row">
                                    <span>Item Total</span>
                                    <span>₹797</span>
                                </div>
                                <div className="bill-row">
                                    <span>Delivery Fee</span>
                                    <span>₹40</span>
                                </div>
                                <div className="bill-row">
                                    <span>Govt. Taxes</span>
                                    <span>₹40</span>
                                </div>
                                <div className="bill-row total">
                                    <span>Total Amount</span>
                                    <span>₹877</span>
                                </div>
                            </div>

                            <button
                                className="btn btn-primary place-order-btn"
                                onClick={() => navigate('/order-tracking')}
                            >
                                Place Order
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
