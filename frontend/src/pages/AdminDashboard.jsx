import React from 'react';
import { LayoutDashboard, Utensils, ShoppingCart, Users, Plus } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const stats = [
        { label: "Total Orders", value: "1,280", icon: <ShoppingCart />, color: "#4f46e5" },
        { label: "Active Restaurants", value: "45", icon: <Utensils />, color: "#ff4d24" },
        { label: "Total Revenue", value: "₹45.2k", icon: "💰", color: "#10b981" },
        { label: "New Users", value: "150", icon: <Users />, color: "#f59e0b" }
    ];

    return (
        <div className="admin-page">
            <div className="container admin-container">
                <aside className="admin-sidebar">
                    <div className="admin-logo">Admin Panel</div>
                    <nav className="admin-nav">
                        <button className="nav-item active"><LayoutDashboard size={20} /> Dashboard</button>
                        <button className="nav-item"><Utensils size={20} /> Restaurants</button>
                        <button className="nav-item"><ShoppingCart size={20} /> Orders</button>
                        <button className="nav-item"><Users size={20} /> Customers</button>
                    </nav>
                </aside>

                <main className="admin-main">
                    <header className="admin-header">
                        <h1>Overview</h1>
                        <button className="btn btn-primary"><Plus size={18} /> Add Restaurant</button>
                    </header>

                    <div className="stats-grid">
                        {stats.map((stat, i) => (
                            <div key={i} className="stat-card">
                                <div className="stat-icon" style={{ backgroundColor: stat.color }}>
                                    {stat.icon}
                                </div>
                                <div className="stat-info">
                                    <p>{stat.label}</p>
                                    <h3>{stat.value}</h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="table-container">
                        <h3>Recent Orders</h3>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Restaurant</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>#FD-928374</td>
                                    <td>Shalini</td>
                                    <td>Pizza Haven</td>
                                    <td>₹877</td>
                                    <td><span className="badge-success">Delivered</span></td>
                                </tr>
                                <tr>
                                    <td>#FD-928375</td>
                                    <td>Rahul S.</td>
                                    <td>Burger King</td>
                                    <td>₹450</td>
                                    <td><span className="badge-warning">Preparing</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
