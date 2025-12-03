import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';

const RootLayout = () => {
    return (
        <div className='flex flex-col min-h-screen bg-base-300'>
            <header className='sticky top-0 shadow-md z-50'>
                <Navbar/>
                
                
            </header>

            <main className='grow mt-10'>
                <Outlet/>
            </main>

            <footer className=''>
                <Footer/>
            </footer>
        </div>
    );
};

export default RootLayout;