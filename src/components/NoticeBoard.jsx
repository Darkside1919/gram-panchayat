import React, { useEffect, useState } from 'react';
import { newsAPI } from '../services/api';
import { FaCalendar, FaBell } from 'react-icons/fa';

const NoticeBoard = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await newsAPI.getAll({ type: 'Notice', limit: 5 });
      setNotices(response.data);
    } catch (error) {
      console.error('Error fetching notices:', error);
      // Set default notices if API fails
      setNotices([
        {
          title: 'ग्रामसभा बैठक',
          description: 'आगामी ग्रामसभा बैठक दि. १५/१२/२०२३ रोजी सकाळी ११ वाजता',
          date: new Date('2023-12-10')
        },
        {
          title: 'कर संकलन अभियान',
          description: 'गाव कर संकलन अभियान दि. १ ते १५ जानेवारी २०२४',
          date: new Date('2023-12-08')
        },
        {
          title: 'आरोग्य तपासणी शिबीर',
          description: 'मोफत आरोग्य तपासणी शिबीर दि. २० डिसेंबर २०२३',
          date: new Date('2023-12-05')
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('mr-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <p className="text-center">Loading notices...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title marathi-text">सूचना फलक</h2>
        <p className="text-center text-gray-600 mb-12 marathi-text">
          महत्त्वाच्या सूचना आणि परिपत्रके
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {notices.map((notice, index) => (
              <div
                key={index}
                className="card p-6 hover:border-l-4 hover:border-primary-600 transition-all"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <FaBell className="text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold mb-2 marathi-text">
                      {notice.title}
                    </h3>
                    <p className="text-gray-600 mb-3 marathi-text">
                      {notice.description}
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <FaCalendar className="mr-2" />
                      <span>{formatDate(notice.date)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticeBoard;
