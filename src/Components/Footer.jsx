import React from 'react';
import { FaFacebook, FaInstagram, FaPinterest } from 'react-icons/fa6';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-[#2f6658] text-base-100 rounded p-10">
  <nav className="grid grid-flow-col gap-4">
    <Link className="link link-hover">About us</Link>
    <Link className="link link-hover">Contact</Link>
    <Link className="link link-hover">Privacy Policy </Link>
  </nav>
  <nav>
    <div className="grid grid-flow-col gap-4 items-center justify-center">
      <Link>
        <FaInstagram className='text-3xl'/>
      </Link>
      <Link>
        <FaFacebook className='text-3xl'/>
      </Link>
      <Link>
        <FaPinterest className='text-3xl'/>
      </Link>
      
    </div>
  </nav>
  <aside>
    <p>&copy; Copyright {new Date().getFullYear()} - All right reserved by GreenNest </p>
  </aside>
</footer>
    );
};

export default Footer;