import React, { useEffect, useState } from 'react';
import { newsAPI } from '../services/api';
import { FaCalendar, FaNewspaper } from 'react-icons/fa';

const NewsSection = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await newsAPI.getAll({ type: 'News', limit: 3 });
      setNews(response.data);
    } catch (error) {
      console.error('Error fetching news:', error);
      // Set default news if API fails
      setNews([
        {
          title: 'नवीन योजना लाँच',
          description: 'गावासाठी नवीन विकास योजना सुरू करण्यात आली आहे.',
          date: new Date(),
          pdfOrImageUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400'
        },
        {
          title: 'स्वच्छता अभियान',
          description: 'गावात स्वच्छता अभियान राबवण्यात येत आहे.',
          date: new Date(),
          pdfOrImageUrl: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400'
        },
        {
          title: 'शेतकरी मेळावा',
          description: 'शेतकऱ्यांसाठी मार्गदर्शन मेळावा आयोजित करण्यात आला.',
          date: new Date(),
          pdfOrImageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400'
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
          <p className="text-center">Loading news...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title marathi-text">ताज्या बातम्या</h2>
        <p className="text-center text-gray-600 mb-12 marathi-text">
          गावातील महत्त्वाच्या घडामोडी आणि अपडेट्स
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <div key={index} className="card">
              <div className="h-48 bg-gray-200 overflow-hidden">
                {item.pdfOrImageUrl ? (
                  <img
                    src={item.pdfOrImageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-400 to-primary-600">
                    <FaNewspaper className="w-16 h-16 text-white" />
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <FaCalendar className="mr-2" />
                  <span>{formatDate(item.date)}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 marathi-text">
                  {item.title}
                </h3>
                <p className="text-gray-600 marathi-text line-clamp-3">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
