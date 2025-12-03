import React from 'react';
import { FaLinkedin } from 'react-icons/fa';
import { FaFacebook, FaGithub, FaInstagram, FaPinterest } from 'react-icons/fa6';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-[#2f6658] text-base-100 rounded p-10">
          <Link to={'/'} className='text-xl'>GreenNest</Link>
  <nav className="grid grid-flow-col gap-4">
    <Link to={'/about'} className="link link-hover">About us</Link>
    <Link to={'/contact'} className="link link-hover">Contact us</Link>
    
  </nav>
  <nav>
    <div className="grid grid-flow-col gap-4 items-center justify-center">
      <a href='https://www.linkedin.com/in/md-hashem/'>
        <FaLinkedin className='text-3xl'/>
      </a>
      <a href='https://www.facebook.com/hashem.hashem.56829'>
        <FaFacebook className='text-3xl'/>
      </a>
      <a href='https://github.com/hashemm621'>
        <FaGithub className='text-3xl'/>
      </a>
      
    </div>
  </nav>
  <aside>
    <p>&copy; Copyright {new Date().getFullYear()} - All right reserved by GreenNest </p>
  </aside>
</footer>
    );
};

export default Footer;