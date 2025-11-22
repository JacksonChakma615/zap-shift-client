 import React from 'react';
import Banner from './banner/Banner';
import HowItWorks from './HowItWorks/HowItWorks';
import OurServices from './OurServices/OurServices';
import Barnds from '../Barnds/Barnds';
import Features from './Features/Features';
import Herofesart from './Herofecarst/Herofesart';
import Reviews from '../reviews/reviews';
import { FaC } from 'react-icons/fa6';
// import { Features } from 'tailwindcss';

const reviewsPromises = fetch("/reviews.json").then(res=>res.json())
 
 const Home = () => {
    return (
        <div>
           <Banner></Banner>
           <HowItWorks></HowItWorks>
           <OurServices></OurServices>
           <Barnds></Barnds>
           <Features></Features>
           <Herofesart></Herofesart>
           <Reviews reviewsPromises={reviewsPromises}></Reviews>
        </div>
    );
 };
 
 export default Home;