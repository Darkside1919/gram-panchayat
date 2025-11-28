import React from 'react';
import { FaHistory, FaUsers, FaEye, FaBullseye } from 'react-icons/fa';

const About = () => {
  return (
    <div className="py-16">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 marathi-text">
            आमच्याबद्दल
          </h1>
          <p className="text-xl text-gray-600 marathi-text">
            ग्रामपंचायत ढोलकपूर - एक परिचय
          </p>
        </div>

        {/* History Section */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-6">
            <FaHistory className="text-4xl text-primary-600 mr-4" />
            <h2 className="text-3xl font-bold text-gray-800 marathi-text">इतिहास</h2>
          </div>
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-4 marathi-text">
              ढोलकपूर हे हिंगोली जिल्ह्यातील औंढा नागनाथ तालुक्यातील एक ऐतिहासिक गाव आहे. 
              या गावाचा इतिहास अनेक शतकांपूर्वीचा आहे. गाव कृषी प्रधान असून येथील 
              शेतकरी मुख्यत्वे कापूस, सोयाबीन आणि तूर यासारखी पिके घेतात.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4 marathi-text">
              गावाची लोकसंख्या सुमारे ५००० आहे. येथे प्राथमिक शाळा, उच्च प्राथमिक शाळा, 
              प्राथमिक आरोग्य केंद्र, पोस्ट ऑफिस, बँक इ. सुविधा उपलब्ध आहेत. गावात 
              विविध जातीचे लोक प्रेमाने एकत्र राहतात आणि सर्व धार्मिक सणांचे 
              सामूहिकरित्या आयोजन केले जाते.
            </p>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Vision */}
          <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg shadow-lg p-8 text-white">
            <div className="flex items-center mb-6">
              <FaEye className="text-4xl mr-4" />
              <h2 className="text-3xl font-bold marathi-text">आमची दृष्टी</h2>
            </div>
            <p className="text-lg leading-relaxed marathi-text">
              ढोलकपूर गावाला एक आदर्श, स्वयंपूर्ण आणि समृद्ध गाव बनवणे. गावातील 
              प्रत्येक नागरिकाला मूलभूत सुविधा, शिक्षण, आरोग्य आणि रोजगाराच्या संधी 
              उपलब्ध करून देणे. तंत्रज्ञानाचा वापर करून गावाचा सर्वांगीण विकास साधणे.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-gradient-to-br from-secondary-500 to-secondary-700 rounded-lg shadow-lg p-8 text-white">
            <div className="flex items-center mb-6">
              <FaBullseye className="text-4xl mr-4" />
              <h2 className="text-3xl font-bold marathi-text">आमचे ध्येय</h2>
            </div>
            <ul className="space-y-3 text-lg marathi-text">
              <li>• सर्व नागरिकांना स्वच्छ पाणी पुरवठा सुनिश्चित करणे</li>
              <li>• रस्ते आणि पायाभूत सुविधांचा विकास</li>
              <li>• स्वच्छता आणि कचरा व्यवस्थापन सुधारणे</li>
              <li>• शिक्षण आणि आरोग्य सेवा बळकट करणे</li>
              <li>• महिला आणि बाल कल्याण योजना राबवणे</li>
            </ul>
          </div>
        </div>

        {/* Demographics */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-6">
            <FaUsers className="text-4xl text-primary-600 mr-4" />
            <h2 className="text-3xl font-bold text-gray-800 marathi-text">लोकसंख्या माहिती</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="card p-6 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">5000+</div>
              <p className="text-gray-700 marathi-text">एकूण लोकसंख्या</p>
            </div>
            <div className="card p-6 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">1200+</div>
              <p className="text-gray-700 marathi-text">कुटुंबे</p>
            </div>
            <div className="card p-6 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">8</div>
              <p className="text-gray-700 marathi-text">प्रभाग</p>
            </div>
            <div className="card p-6 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">75%</div>
              <p className="text-gray-700 marathi-text">साक्षरता दर</p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg shadow-xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4 marathi-text">
            आम्हाला संपर्क साधा
          </h2>
          <p className="text-lg mb-6 marathi-text">
            कोणत्याही प्रश्न किंवा सूचनांसाठी आमच्याशी संपर्क साधा
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors marathi-text"
          >
            संपर्क पृष्ठ →
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
