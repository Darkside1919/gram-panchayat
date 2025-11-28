import React from 'react';

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="absolute inset-0 bg-black opacity-30"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920')"
        }}
      ></div>
      
      <div className="relative container-custom py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 marathi-text">
            स्वागत आहे
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 marathi-text">
            ग्रामपंचायत ढोलकपूर
          </h2>
          <p className="text-lg md:text-xl mb-8 marathi-text">
            ता. औंढा नागनाथ, जि. हिंगोली, महाराष्ट्र
          </p>
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 inline-block">
            <p className="text-xl md:text-2xl font-medium marathi-text italic">
              "शिक्षण म्हणजे अंधारातून प्रकाशाकडे जाणे"
            </p>
            <p className="text-sm mt-2 marathi-text">- स्वामी विवेकानंद</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
