import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('आपला संदेश पाठवला गेला आहे. धन्यवाद!');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="py-16">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 marathi-text">
            संपर्क साधा
          </h1>
          <p className="text-xl text-gray-600 marathi-text">
            आम्हाला तुमच्या प्रश्न आणि सूचनांची प्रतीक्षा आहे
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold mb-6 marathi-text">संपर्क माहिती</h2>
            
            <div className="space-y-6">
              {/* Office Address */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <FaMapMarkerAlt className="text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 marathi-text">कार्यालय पत्ता</h3>
                  <p className="text-gray-600 marathi-text">
                    ग्रामपंचायत कार्यालय, ढोलकपूर<br />
                    ता. औंढा नागनाथ, जि. हिंगोली<br />
                    महाराष्ट्र - ४३१७०१
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <FaPhone className="text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 marathi-text">दूरध्वनी</h3>
                  <p className="text-gray-600">+91 1234567890</p>
                  <p className="text-gray-600">+91 0987654321</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <FaEnvelope className="text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 marathi-text">ईमेल</h3>
                  <p className="text-gray-600">dholakpur.gp@gmail.com</p>
                  <p className="text-gray-600">info@dholakpurgp.in</p>
                </div>
              </div>

              {/* Office Hours */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <FaClock className="text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 marathi-text">कार्यालय वेळ</h3>
                  <p className="text-gray-600 marathi-text">सोमवार - शुक्रवार: सकाळी १० ते संध्याकाळी ५</p>
                  <p className="text-gray-600 marathi-text">शनिवार: सकाळी १० ते दुपारी २</p>
                  <p className="text-gray-600 marathi-text">रविवार: बंद</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 rounded-lg overflow-hidden shadow-md">
              <div className="bg-gray-300 h-64 flex items-center justify-center">
                <p className="text-gray-600 marathi-text">नकाशा येथे दाखवला जाईल</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6 marathi-text">संदेश पाठवा</h2>
            
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2 marathi-text">
                  नाव *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="तुमचे पूर्ण नाव"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2 marathi-text">
                  ईमेल *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="phone" className="block text-gray-700 font-medium mb-2 marathi-text">
                  दूरध्वनी
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="+91 1234567890"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="subject" className="block text-gray-700 font-medium mb-2 marathi-text">
                  विषय *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="तुमच्या संदेशाचा विषय"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2 marathi-text">
                  संदेश *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="तुमचा संदेश येथे लिहा..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full btn-primary marathi-text"
              >
                संदेश पाठवा
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
