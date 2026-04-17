import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import logo from '../assets/Images/logo2.png';
import Footer from './Footer';

export default function Navbar() {
    const navigate = useNavigate();
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

    const logout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('loggedInUser');
        navigate("/login");
    };

    return (
        <>
            {storedUser ? (
                <nav className="navbar navbar-expand-sm bg-light navbar-light shadow sticky-top px-4">
                    <Link className="navbar-brand d-flex align-items-center" to="/dashboard">
                        {/* <img src={logo} width="40px" className="me-2 rounded" alt="Voxify Logo" /> */}
                        <img src="https://static.vecteezy.com/system/resources/previews/002/399/634/non_2x/v-letter-logo-business-template-icon-free-vector.jpg" width="40px" className="me-2 rounded" alt="Voxify Logo" />
                        <span className="h5 mb-0 text-dark logoTxt">Voxify Dashboard</span>
                    </Link>

                    <div className="ms-auto d-flex align-items-center gap-3">
                        <div className="dropdown">
                            <button 
                                className="btn btn-outline-dark dropdown-toggle" 
                                type="button" 
                                id="userDropdown" 
                                data-bs-toggle="dropdown" 
                                aria-expanded="false"
                            >
                                {storedUser.fullName}
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                                {/* <li>
                                    <Link className="dropdown-item" to="/profile">
                                        Profile
                                    </Link>
                                </li> */}
                                {/* <li><hr className="dropdown-divider" /></li> */}
                                <li>
                                    <button className="dropdown-item text-danger" onClick={logout}>
                                        Logout
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            ) : (
                <nav className="navbar navbar-expand-sm bg-light navbar-light sticky-top shadow-sm">
                    <div className="container-fluid">
                        <Link className="navbar-brand d-flex align-items-center" to="/">
                            {/* <img src={logo} width="50px" className="me-2 rounded" alt="Voxify Logo" /> */}
                            <img src="https://static.vecteezy.com/system/resources/previews/002/399/634/non_2x/v-letter-logo-business-template-icon-free-vector.jpg" width="50px" className="me-2 rounded" alt="Voxify Logo" />
                            <span className="h4 mb-0 logoTxt">Voxify - Online Voting Platform</span>
                        </Link>

                        <button
                            className="navbar-toggler" 
                            type="button" 
                            data-bs-toggle="collapse" 
                            data-bs-target="#collapsibleNavbar"
                            aria-controls="collapsibleNavbar"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div className="collapse navbar-collapse justify-content-end" id="collapsibleNavbar">
                            <ul className="navbar-nav">
                                <li className="nav-item mx-2">
                                    <Link className="nav-link" to="/">Home</Link>
                                </li>
                                <li className="nav-item mx-2">
                                    <Link className="nav-link" to="/about">About us</Link>
                                </li>
                                <li className="nav-item mx-2">
                                    <Link className="nav-link" to="/features">Features</Link>
                                </li>
                                
                                <li className="nav-item dropdown mx-2">
                                    <a 
                                        className="nav-link dropdown-toggle" 
                                        href="#" 
                                        role="button" 
                                        data-bs-toggle="dropdown" 
                                        aria-expanded="false"
                                    >
                                        Services
                                    </a>
                                    <ul className="dropdown-menu">
                                        <li><Link className="dropdown-item" to="/services/association-election">Association Election</Link></li>
                                        <li><Link className="dropdown-item" to="/services/housing-society-voting">Housing Society Voting</Link></li>
                                        <li><Link className="dropdown-item" to="/services/political-voting">Political Voting</Link></li>
                                        <li><Link className="dropdown-item" to="/services/shareholder-voting">Shareholder Voting</Link></li>
                                        <li><Link className="dropdown-item" to="/services/club-voting">Club Voting</Link></li>
                                        <li><Link className="dropdown-item" to="/services/student-voting">Student Voting</Link></li>
                                        <li><Link className="dropdown-item" to="/services/corporate-voting">Corporate Voting</Link></li>
                                        <li><Link className="dropdown-item" to="/services/ngo-voting">NGO Voting</Link></li>
                                        <li><Link className="dropdown-item" to="/services/government-elections">Government Elections</Link></li>
                                    </ul>
                                </li>
                                <li className="nav-item mx-2">
                                    <Link className="nav-link" to="/contact">Contact us</Link>
                                </li>
                                <li className="nav-item mx-2">
                                    <Link className="btn btn-primary" to="/login">Login</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            )}

            <Outlet />
            <Footer/>
        </>
    );
}
