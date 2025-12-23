import { CiSearch } from "react-icons/ci";
import { PiHeartThin } from "react-icons/pi";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { CiUser } from "react-icons/ci";

import './Header.css';

const Header = () => {
    return (    
        <header className="header-style">
            <div className="sub-header-one">
                <div className="sub-header-one-two">
            <img src="https://res.cloudinary.com/dasuvkmgv/image/upload/v1766461552/Logo_ytptgt.png" alt="" />
            <h1 className="heading">LOGO</h1>
            <div className="icons-container">
            <ul className="icons-list">
                <li><CiSearch /></li>
                <li><PiHeartThin /></li>
                <li><HiOutlineShoppingBag /></li>
                <li><CiUser /></li>
            </ul>
            <select className="language-select-element" name="language" id="language-select">
                <option value="ENG">ENG</option>
                <option value="ES">ES</option>
                <option value="FR">FR</option>
            </select>
            </div>
            </div>
            </div>
            
            <nav>
                <ul className="nav-list">
                    <li>SHOP</li>
                    <li>SKILLS</li>
                    <li>STORIES</li>
                    <li>ABOUT</li>
                    <li>CONTACT US</li>
                </ul>
            </nav>
        </header>
    )
};

export default Header;  