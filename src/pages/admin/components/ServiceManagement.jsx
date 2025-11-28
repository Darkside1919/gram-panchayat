import React, { useState, useEffect } from 'react';
import { servicesAPI } from '../../../services/api';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const ServiceManagement = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    serviceName: '',
    description: '',
    requirements: '',
    iconName: 'document',
    processingTime: '7-10 days',
    isActive: true
  });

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
      const dataToSend = {
        ...formData,
        requirements: formData.requirements.split('\n').filter(r => r.trim() !== '')
      };

      if (editingService) {
        await servicesAPI.update(editingService._id, dataToSend);
      } else {
        await servicesAPI.create(dataToSend);
      }
      setShowModal(false);
      resetForm();
      fetchServices();
    } catch (error) {
      console.error('Error saving service:', error);
      alert('Error saving service');
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setFormData({
      serviceName: service.serviceName,
      description: service.description,
      requirements: Array.isArray(service.requirements) ? service.requirements.join('\n') : '',
      iconName: service.iconName || 'document',
      processingTime: service.processingTime || '7-10 days',
      isActive: service.isActive
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await servicesAPI.delete(id);
        fetchServices();
      } catch (error) {
        console.error('Error deleting service:', error);
        alert('Error deleting service');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      serviceName: '',
      description: '',
      requirements: '',
      iconName: 'document',
      processingTime: '7-10 days',
      isActive: true
    });
    setEditingService(null);
  };

  const handleAddNew = () => {
    resetForm();
    setShowModal(true);
  };

  if (loading) {
    return <div className="text-center py-8">Loading services...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 marathi-text">सेवा व्यवस्थापन</h2>
        <button
          onClick={handleAddNew}
          className="flex items-center space-x-2 btn-primary"
        >
          <FaPlus />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div key={service._id} className="card p-4">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-lg marathi-text flex-grow">{service.serviceName}</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(service)}
                  className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => handleDelete(service._id)}
                  className="p-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-3 marathi-text">{service.description}</p>
            {service.requirements && service.requirements.length > 0 && (
              <div className="mb-2">
                <p className="text-sm font-semibold text-gray-700 marathi-text">आवश्यक कागदपत्रे:</p>
                <ul className="list-disc list-inside text-sm text-gray-600 marathi-text">
                  {service.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="marathi-text">प्रक्रिया वेळ: {service.processingTime}</span>
              <span className={`px-2 py-1 rounded ${service.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {service.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-screen overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">
              {editingService ? 'Edit Service' : 'Add New Service'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 marathi-text">सेवेचे नाव *</label>
                <input
                  type="text"
                  name="serviceName"
                  value={formData.serviceName}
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
                  rows="3"
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 marathi-text">
                  आवश्यक कागदपत्रे (प्रत्येक ओळीत एक)
                </label>
                <textarea
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="एक कागदपत्र प्रति ओळ"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Icon Name</label>
                <select
                  name="iconName"
                  value={formData.iconName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="document">Document</option>
                  <option value="certificate">Certificate</option>
                  <option value="ring">Ring</option>
                  <option value="money">Money</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 marathi-text">प्रक्रिया वेळ</label>
                <input
                  type="text"
                  name="processingTime"
                  value={formData.processingTime}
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
                  {editingService ? 'Update' : 'Create'}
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

export default ServiceManagement;
