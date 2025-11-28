import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 marathi-text">ग्रामपंचायत ढोलकपूर</h3>
            <p className="text-gray-300 mb-4 marathi-text">
              ता. औंढा नागनाथ, जि. हिंगोली, महाराष्ट्र
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition-colors">
                <FaFacebook size={24} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <FaTwitter size={24} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <FaInstagram size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 marathi-text">त्वरित दुवे</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary-400 transition-colors marathi-text">
                  मुख्यपृष्ठ
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-primary-400 transition-colors marathi-text">
                  आमच्याबद्दल
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-primary-400 transition-colors marathi-text">
                  लोकसेवा
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-gray-300 hover:text-primary-400 transition-colors marathi-text">
                  विकासकामे
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-primary-400 transition-colors marathi-text">
                  संपर्क
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 marathi-text">संपर्क माहिती</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="mt-1 flex-shrink-0" />
                <p className="text-gray-300 marathi-text">
                  ग्रामपंचायत कार्यालय, ढोलकपूर<br />
                  ता. औंढा नागनाथ, जि. हिंगोली<br />
                  पिन: ४३१७०१
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="flex-shrink-0" />
                <p className="text-gray-300">+91 1234567890</p>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="flex-shrink-0" />
                <p className="text-gray-300">dholakpur.gp@gmail.com</p>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="flex-shrink-0" />
                <p className="text-gray-300">info@dholakpurgp.in</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} <span className="marathi-text">ग्रामपंचायत ढोलकपूर</span>. All rights reserved.
          </p>
          <p className="text-gray-400 mt-2 text-sm">
            Powered by MERN Stack | <Link to="/admin/login" className="hover:text-primary-400">Admin</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
