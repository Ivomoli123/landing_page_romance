import React from 'react'
import { Link } from 'react-router-dom';
import '../styles/Navbar.css'
import logo from '../assets/logo.png';

const Navbar = () => {

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <img src={logo} alt='Distribuidora Teresa Gaona Samaniego'/>
                    <span>Distribuidora Autorizada Teresa Gaona Samaniego</span>
                </Link>

                <div className='navbar-contact'>
                    <a href='https://wa.me/595986886200' target='_blank' rel='nooopener noreferrer'>Contáctame al WhatsApp</a>
                </div>
            </div>
        </nav>
            
    );
};

export default Navbar;