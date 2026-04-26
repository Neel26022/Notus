import React from 'react';
import Hero from "./hero/Hero";
import Priceing from './pricing/Price';
import Navbar from './navbar/Navbar';

const Home = () => {
  return (
    <>
    <Navbar />
    <Hero />
    <Priceing />
    </>
  );
};

export default Home;