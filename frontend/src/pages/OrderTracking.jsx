import React from 'react';
import { Check, Clock, MapPin, Phone, User } from 'lucide-react';
import './OrderTracking.css';

const OrderTracking = () => {
    const steps = [
        { label: "Order Confirmed", time: "10:30 PM", status: "completed" },
        { label: "Preparing your food", time: "10:35 PM", status: "completed" },
        { label: "Picked up by delivery partner", time: "10:45 PM", status: "current" },
        { label: "Arriving in 10 mins", time: "-", status: "upcoming" }
    ];

    return (
        <div className="tracking-page">
            <div className="container">
                <div className="tracking-card">
                    <div className="tracking-header">
                        <div className="order-id">
                            <span>Order #FD-928374</span>
                            <h1>Arriving in 12 mins</h1>
                        </div>
                        <div className="preptime-badge">
                            <Clock size={16} />
                            <span>On Time</span>
                        </div>
                    </div>

                    <div className="live-status">
                        <div className="status-line"></div>
                        {steps.map((step, index) => (
                            <div key={index} className={`status-step ${step.status}`}>
                                <div className="step-marker">
                                    {step.status === 'completed' ? <Check size={14} /> : null}
                                </div>
                                <div className="step-content">
                                    <h3>{step.label}</h3>
                                    <p>{step.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="delivery-partner">
                        <div className="partner-info">
                            <div className="partner-avatar">
                                <User size={24} />
                            </div>
                            <div className="partner-details">
                                <p className="label">Your Delivery Partner</p>
                                <h3>Rahul Sharma</h3>
                                <p className="rating">★ 4.9</p>
                            </div>
                        </div>
                        <button className="call-btn">
                            <Phone size={18} /> Call
                        </button>
                    </div>

                    <div className="delivery-address-mini">
                        <div className="address-header">
                            <MapPin size={18} />
                            <h3>Delivery Address</h3>
                        </div>
                        <p>H.No 123, Street 4, Sector 7, Rohini, New Delhi - 110085</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderTracking;
