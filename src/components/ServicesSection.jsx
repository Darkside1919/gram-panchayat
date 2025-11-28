import React, { useEffect, useState } from 'react';
import { FaFileAlt, FaCertificate, FaRing, FaMoneyCheckAlt } from 'react-icons/fa';
import { servicesAPI } from '../services/api';

const ServicesSection = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await servicesAPI.getAll();
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
      // Set default services if API fails
      setServices([
        {
          serviceName: 'जन्म दाखला',
          description: 'जन्म दाखल्यासाठी अर्ज करा',
          iconName: 'certificate'
        },
        {
          serviceName: 'मृत्यू दाखला',
          description: 'मृत्यू दाखल्यासाठी अर्ज करा',
          iconName: 'certificate'
        },
        {
          serviceName: 'विवाह नोंदणी',
          description: 'विवाह नोंदणीसाठी अर्ज करा',
          iconName: 'ring'
        },
        {
          serviceName: 'थकबाकी नसल्याचा दाखला',
          description: 'थकबाकी नसल्याच्या दाखल्यासाठी अर्ज करा',
          iconName: 'document'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'certificate':
        return <FaCertificate className="w-12 h-12" />;
      case 'ring':
        return <FaRing className="w-12 h-12" />;
      case 'document':
        return <FaFileAlt className="w-12 h-12" />;
      case 'money':
        return <FaMoneyCheckAlt className="w-12 h-12" />;
      default:
        return <FaFileAlt className="w-12 h-12" />;
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="container-custom">
          <p className="text-center">Loading services...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <h2 className="section-title marathi-text">लोकसेवा</h2>
        <p className="text-center text-gray-600 mb-12 marathi-text">
          ग्रामपंचायतीद्वारे पुरविल्या जाणाऱ्या सेवा
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.slice(0, 8).map((service, index) => (
            <div
              key={index}
              className="card p-6 text-center hover:scale-105 transition-transform cursor-pointer"
            >
              <div className="text-primary-600 mb-4 flex justify-center">
                {getIcon(service.iconName)}
              </div>
              <h3 className="text-lg font-semibold mb-2 marathi-text">
                {service.serviceName}
              </h3>
              <p className="text-gray-600 text-sm marathi-text">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
