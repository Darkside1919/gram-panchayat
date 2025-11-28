import React, { useEffect, useState } from 'react';
import { projectsAPI } from '../services/api';
import { FaCheckCircle, FaSpinner, FaClock } from 'react-icons/fa';

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await projectsAPI.getAll({ limit: 6 });
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
      // Set default projects if API fails
      setProjects([
        {
          title: 'रस्ता बांधकाम',
          schemeName: 'प्रधानमंत्री ग्राम सडक योजना',
          year: '२०२३',
          location: 'मुख्य रस्ता',
          status: 'Completed',
          imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400'
        },
        {
          title: 'पाणी पुरवठा योजना',
          schemeName: 'जलजीवन मिशन',
          year: '२०२३',
          location: 'संपूर्ण गाव',
          status: 'Ongoing',
          imageUrl: 'https://images.unsplash.com/photo-1584538347959-ca99413ce843?w=400'
        },
        {
          title: 'शाळा दुरुस्ती',
          schemeName: 'सर्व शिक्षा अभियान',
          year: '२०२२',
          location: 'प्राथमिक शाळा',
          status: 'Completed',
          imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400'
        }
      ]);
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

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="container-custom">
          <p className="text-center">Loading projects...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <h2 className="section-title marathi-text">विकासकामे</h2>
        <p className="text-center text-gray-600 mb-12 marathi-text">
          गावातील विकासकामांची माहिती
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="card">
              <div className="h-48 bg-gray-200 overflow-hidden">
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
                    {project.year}
                  </span>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(project.status)}
                    <span className="text-sm marathi-text">
                      {getStatusText(project.status)}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 marathi-text">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-2 marathi-text">
                  <strong>योजना:</strong> {project.schemeName}
                </p>
                <p className="text-gray-600 text-sm marathi-text">
                  <strong>स्थान:</strong> {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
