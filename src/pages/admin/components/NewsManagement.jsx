import React, { useState, useEffect } from 'react';
import { newsAPI } from '../../../services/api';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const NewsManagement = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingNews, setEditingNews] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'News',
    date: new Date().toISOString().split('T')[0],
    pdfOrImageUrl: '',
    isActive: true
  });

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await newsAPI.getAll({});
      setNews(response.data);
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingNews) {
        await newsAPI.update(editingNews._id, formData);
      } else {
        await newsAPI.create(formData);
      }
      setShowModal(false);
      resetForm();
      fetchNews();
    } catch (error) {
      console.error('Error saving news:', error);
      alert('Error saving news/notice');
    }
  };

  const handleEdit = (item) => {
    setEditingNews(item);
    setFormData({
      title: item.title,
      description: item.description,
      type: item.type,
      date: new Date(item.date).toISOString().split('T')[0],
      pdfOrImageUrl: item.pdfOrImageUrl || '',
      isActive: item.isActive
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await newsAPI.delete(id);
        fetchNews();
      } catch (error) {
        console.error('Error deleting news:', error);
        alert('Error deleting news/notice');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: 'News',
      date: new Date().toISOString().split('T')[0],
      pdfOrImageUrl: '',
      isActive: true
    });
    setEditingNews(null);
  };

  const handleAddNew = () => {
    resetForm();
    setShowModal(true);
  };

  if (loading) {
    return <div className="text-center py-8">Loading news...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 marathi-text">बातम्या/सूचना व्यवस्थापन</h2>
        <button
          onClick={handleAddNew}
          className="flex items-center space-x-2 btn-primary"
        >
          <FaPlus />
          <span>Add New Item</span>
        </button>
      </div>

      {/* News List */}
      <div className="space-y-4">
        {news.map((item) => (
          <div key={item._id} className="card p-4 flex items-start justify-between">
            <div className="flex-grow">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-2 py-1 text-xs rounded ${
                  item.type === 'News' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {item.type}
                </span>
                <span className="text-sm text-gray-500">
                  {new Date(item.date).toLocaleDateString('en-IN')}
                </span>
              </div>
              <h3 className="font-semibold text-lg mb-1 marathi-text">{item.title}</h3>
              <p className="text-gray-600 text-sm marathi-text">{item.description}</p>
              {item.pdfOrImageUrl && (
                <p className="text-xs text-gray-500 mt-2">Attachment: {item.pdfOrImageUrl}</p>
              )}
            </div>
            <div className="flex space-x-2 ml-4">
              <button
                onClick={() => handleEdit(item)}
                className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="p-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-screen overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">
              {editingNews ? 'Edit Item' : 'Add New Item'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="News">News</option>
                  <option value="Notice">Notice</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 marathi-text">शीर्षक *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 marathi-text">वर्णन *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Image/PDF URL</label>
                <input
                  type="text"
                  name="pdfOrImageUrl"
                  value={formData.pdfOrImageUrl}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <label className="text-sm font-medium">Active</label>
              </div>
              <div className="flex space-x-2">
                <button type="submit" className="flex-1 btn-primary">
                  {editingNews ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="flex-1 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsManagement;
