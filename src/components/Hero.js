import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-96 bg-gradient-to-r from-netflix-black via-netflix-darkGray to-netflix-black overflow-hidden mt-16">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 text-netflix-red animate-pulse">
          MovieMania
        </h1>
        
        <p className="text-xl md:text-2xl text-netflix-lightGray mb-8">
          Dive into Cinematic Worlds
        </p>
        
        <div className="flex space-x-4">
          <button className="bg-netflix-red hover:bg-red-700 text-white px-8 py-3 rounded transition-all transform hover:scale-105">
            Explore Movies
          </button>
          <button className="bg-netflix-darkGray hover:bg-netflix-gray text-white px-8 py-3 rounded transition-all transform hover:scale-105">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;