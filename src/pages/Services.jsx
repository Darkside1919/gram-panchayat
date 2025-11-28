import React, { useEffect, useState } from 'react';
import { servicesAPI } from '../services/api';
import { FaFileAlt } from 'react-icons/fa';

const Services = () => {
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
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 marathi-text">
            लोकसेवा
          </h1>
          <p className="text-xl text-gray-600 marathi-text">
            ग्रामपंचायतीद्वारे पुरविल्या जाणाऱ्या सेवा
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Loading services...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card p-6 hover:scale-105 transition-transform">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                    <FaFileAlt className="text-2xl text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold mb-2 marathi-text">
                      {service.serviceName}
                    </h3>
                    <p className="text-gray-600 mb-4 marathi-text">
                      {service.description}
                    </p>
                    {service.requirements && service.requirements.length > 0 && (
                      <div className="mb-3">
                        <p className="font-semibold text-gray-800 mb-2 marathi-text">
                          आवश्यक कागदपत्रे:
                        </p>
                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 marathi-text">
                          {service.requirements.map((req, idx) => (
                            <li key={idx}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {service.processingTime && (
                      <p className="text-sm text-gray-500 marathi-text">
                        <strong>प्रक्रिया वेळ:</strong> {service.processingTime}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
