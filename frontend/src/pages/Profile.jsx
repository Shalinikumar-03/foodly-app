import React from 'react';
import { User, ShoppingBag, MapPin, Settings, LogOut, ChevronRight } from 'lucide-react';
import './Profile.css';

const Profile = () => {
    const pastOrders = [
        { id: "FD-928374", resName: "Pizza Haven", items: "2 x Margherita Pizza...", date: "14 Feb, 10:30 PM", amount: 877, status: "Delivered" },
        { id: "FD-928312", resName: "Burger King", items: "1 x Whopper Combo", date: "12 Feb, 08:15 PM", amount: 450, status: "Delivered" }
    ];

    return (
        <div className="profile-page">
            <div className="container">
                <div className="profile-layout">
                    <aside className="profile-sidebar">
                        <div className="user-profile-header">
                            <div className="avatar-large">
                                <User size={40} />
                            </div>
                            <div className="user-info-text">
                                <h2>Shalini</h2>
                                <p>shalini@example.com</p>
                            </div>
                            <button className="edit-profile">Edit</button>
                        </div>

                        <nav className="profile-nav">
                            <button className="nav-link active"><ShoppingBag size={20} /> Orders</button>
                            <button className="nav-link"><MapPin size={20} /> Addresses</button>
                            <button className="nav-link"><User size={20} /> Profile Info</button>
                            <button className="nav-link"><Settings size={20} /> Settings</button>
                            <div className="nav-divider"></div>
                            <button className="nav-link logout-link"><LogOut size={20} /> Logout</button>
                        </nav>
                    </aside>

                    <main className="profile-content">
                        <h1 className="section-title">Past Orders</h1>
                        <div className="orders-list">
                            {pastOrders.map(order => (
                                <div key={order.id} className="order-history-card">
                                    <div className="order-res-info">
                                        <h3>{order.resName}</h3>
                                        <p>{order.items}</p>
                                        <span className="order-date">{order.date}</span>
                                    </div>
                                    <div className="order-meta">
                                        <span className="order-amount">₹{order.amount}</span>
                                        <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
                                    </div>
                                    <button className="reorder-btn">
                                        Reorder <ChevronRight size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <h1 className="section-title" style={{ marginTop: '48px' }}>Saved Addresses</h1>
                        <div className="saved-addresses">
                            <div className="address-item">
                                <div className="address-icon"><MapPin size={20} /></div>
                                <div className="address-details">
                                    <h3>Home</h3>
                                    <p>H.No 123, Street 4, Sector 7, Rohini, New Delhi - 110085</p>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Profile;
