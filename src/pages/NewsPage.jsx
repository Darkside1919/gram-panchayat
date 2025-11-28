import React, { useEffect, useState } from 'react';
import { newsAPI } from '../services/api';
import { FaCalendar, FaNewspaper } from 'react-icons/fa';

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [notices, setNotices] = useState([]);
  const [activeTab, setActiveTab] = useState('news');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNewsAndNotices();
  }, []);

  const fetchNewsAndNotices = async () => {
    try {
      const [newsResponse, noticesResponse] = await Promise.all([
        newsAPI.getAll({ type: 'News' }),
        newsAPI.getAll({ type: 'Notice' })
      ]);
      setNews(newsResponse.data);
      setNotices(noticesResponse.data);
    } catch (error) {
      console.error('Error fetching news and notices:', error);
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

  const renderContent = () => {
    const items = activeTab === 'news' ? news : notices;

    if (loading) {
      return (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">Loading...</p>
        </div>
      );
    }

    if (items.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 marathi-text">
            सध्या कोणतीही माहिती उपलब्ध नाही.
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item, index) => (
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
              <div className="flex items-center text-sm text-gray-500 mb-3">
                <FaCalendar className="mr-2" />
                <span>{formatDate(item.date)}</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 marathi-text">
                {item.title}
              </h3>
              <p className="text-gray-600 marathi-text">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="py-16">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 marathi-text">
            बातम्या आणि सूचना
          </h1>
          <p className="text-xl text-gray-600 marathi-text">
            ग्रामपंचायतीच्या ताज्या बातम्या आणि महत्त्वाच्या सूचना
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8 space-x-4">
          <button
            onClick={() => setActiveTab('news')}
            className={`px-8 py-3 rounded-lg font-semibold marathi-text transition-colors ${
              activeTab === 'news'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            बातम्या
          </button>
          <button
            onClick={() => setActiveTab('notices')}
            className={`px-8 py-3 rounded-lg font-semibold marathi-text transition-colors ${
              activeTab === 'notices'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            सूचना
          </button>
        </div>

        {/* Content */}
        {renderContent()}
      </div>
    </div>
  );
};

export default NewsPage;
