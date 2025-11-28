import React from 'react';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import NewsSection from '../components/NewsSection';
import StaffSection from '../components/StaffSection';
import NoticeBoard from '../components/NoticeBoard';
import ProjectsSection from '../components/ProjectsSection';

const Home = () => {
  return (
    <div>
      <Hero />
      
      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="section-title marathi-text">आमच्याबद्दल</h2>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-700 leading-relaxed mb-6 marathi-text">
              ढोलकपूर हे औंढा नागनाथ तालुक्यातील एक समृद्ध गाव आहे. येथील ग्रामपंचायत 
              गावकऱ्यांच्या विकासासाठी आणि कल्याणासाठी सतत कार्यरत आहे. आमचे उद्दिष्ट 
              आहे की गावातील प्रत्येक नागरिकाला मूलभूत सुविधा उपलब्ध करून देणे आणि 
              गावाचा सर्वांगीण विकास साधणे.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed marathi-text">
              आम्ही शिक्षण, आरोग्य, स्वच्छता, पाणीपुरवठा आणि रस्ते यासारख्या मूलभूत 
              सुविधांच्या सुधारणेसाठी विविध योजना राबवत आहोत. ग्रामपंचायत आणि 
              गावकरी यांच्यातील सहकार्याने आम्ही एक आदर्श गाव निर्माण करण्याचे 
              स्वप्न पाहत आहोत.
            </p>
          </div>
        </div>
      </section>

      <ServicesSection />
      <NewsSection />
      <StaffSection />
      <NoticeBoard />
      <ProjectsSection />
    </div>
  );
};

export default Home;
