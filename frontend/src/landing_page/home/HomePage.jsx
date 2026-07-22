import React from 'react';
import NavBar from '../Navbar';
import Hero from './Hero';
import Pricing from './Pricing';
import Stats from './Stats';
import OpenAccount from '../OpenAccount';
import Footer from '../Footer';
import Education from './Education';
import Awards from './Awards';


function HomePage() {
    return (  
        <>
        <NavBar/>
        <Hero/>
        <Awards/>
        
        <Pricing/>
        <Education/> 
        
        <OpenAccount/>
        <Footer/>
          

        </>
    );
} 

export default HomePage;