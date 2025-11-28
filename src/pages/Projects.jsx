import React, { useEffect, useState } from 'react';
import { projectsAPI } from '../services/api';
import { FaCheckCircle, FaSpinner, FaClock } from 'react-icons/fa';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchProjects();
  }, [filter]);

  const fetchProjects = async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await projectsAPI.getAll(params);
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <FaCheckCircle className="text-green-600" />;
      case 'Ongoing':
        return <FaSpinner className="text-blue-600 animate-spin" />;
      case 'Planned':
        return <FaClock className="text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'Completed':
        return 'पूर्ण झाले';
      case 'Ongoing':
        return 'चालू आहे';
      case 'Planned':
        return 'नियोजित';
      default:
        return status;
    }
  };

  return (
    <div className="py-16">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 marathi-text">
            विकासकामे
          </h1>
          <p className="text-xl text-gray-600 marathi-text">
            गावातील विकासकामांची संपूर्ण माहिती
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg font-medium marathi-text transition-colors ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            सर्व
          </button>
          <button
            onClick={() => setFilter('Completed')}
            className={`px-6 py-2 rounded-lg font-medium marathi-text transition-colors ${
              filter === 'Completed'
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            पूर्ण झाले
          </button>
          <button
            onClick={() => setFilter('Ongoing')}
            className={`px-6 py-2 rounded-lg font-medium marathi-text transition-colors ${
              filter === 'Ongoing'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            चालू आहे
          </button>
          <button
            onClick={() => setFilter('Planned')}
            className={`px-6 py-2 rounded-lg font-medium marathi-text transition-colors ${
              filter === 'Planned'
                ? 'bg-yellow-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            नियोजित
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Loading projects...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="card">
                <div className="h-56 bg-gray-200 overflow-hidden">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-secondary-400 to-secondary-600" />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-primary-600 marathi-text">
                      वर्ष: {project.year}
                    </span>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(project.status)}
                      <span className="text-sm marathi-text">
                        {getStatusText(project.status)}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 marathi-text">
                    {project.title}
                  </h3>
                  <div className="space-y-2 text-gray-600">
                    <p className="marathi-text">
                      <strong>योजना:</strong> {project.schemeName}
                    </p>
                    <p className="marathi-text">
                      <strong>स्थान:</strong> {project.location}
                    </p>
                    {project.description && (
                      <p className="marathi-text text-sm">
                        {project.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && projects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 marathi-text">
              या श्रेणीत कोणतेही प्रकल्प उपलब्ध नाहीत.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
