import React, { useEffect, useState } from 'react';
import { staffAPI } from '../services/api';
import { FaPhone, FaUser } from 'react-icons/fa';

const StaffSection = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const response = await staffAPI.getAll();
      setStaff(response.data);
    } catch (error) {
      console.error('Error fetching staff:', error);
      // Set default staff if API fails
      setStaff([
        {
          name: 'श्री. रामचंद्र पाटील',
          designation: 'सरपंच',
          wardNo: '',
          phoneNumber: '+91 9876543210',
          photoUrl: ''
        },
        {
          name: 'श्री. सुरेश कुमार',
          designation: 'उपसरपंच',
          wardNo: '',
          phoneNumber: '+91 9876543211',
          photoUrl: ''
        },
        {
          name: 'श्री. विनोद शर्मा',
          designation: 'ग्रामसेवक',
          wardNo: '',
          phoneNumber: '+91 9876543212',
          photoUrl: ''
        },
        {
          name: 'श्रीमती सुनीता देवी',
          designation: 'पंचायत सदस्य',
          wardNo: '१',
          phoneNumber: '+91 9876543213',
          photoUrl: ''
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="container-custom">
          <p className="text-center">Loading staff...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <h2 className="section-title marathi-text">पदाधिकारी आणि कर्मचारी</h2>
        <p className="text-center text-gray-600 mb-12 marathi-text">
          ग्रामपंचायतीचे पदाधिकारी आणि कर्मचारी यांची माहिती
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {staff.map((member, index) => (
            <div key={index} className="card text-center">
              <div className="p-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center overflow-hidden">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FaUser className="w-16 h-16 text-white" />
                  )}
                </div>
                <h3 className="text-lg font-semibold mb-1 marathi-text">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-2 marathi-text">
                  {member.designation}
                </p>
                {member.wardNo && (
                  <p className="text-sm text-gray-600 mb-2 marathi-text">
                    प्रभाग क्र.: {member.wardNo}
                  </p>
                )}
                {member.phoneNumber && (
                  <div className="flex items-center justify-center text-sm text-gray-600">
                    <FaPhone className="mr-2" />
                    <span>{member.phoneNumber}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StaffSection;
