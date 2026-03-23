import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { profileAPI } from '../api/api';
import './DogProfilePage.css';

const DogProfilePage = () => {
  const { userId, updateProfile } = useContext(AppContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    dob: '',
    weight: '',
    weightUnit: 'kg',
    coatType: '',
    conditions: []
  });

  const breeds = [
    'Labrador Retriever',
    'Golden Retriever',
    'German Shepherd',
    'Bulldog',
    'Poodle',
    'Beagle',
    'Yorkshire Terrier',
    'Dachshund',
    'Schnauzer',
    'Shih Tzu',
    'Husky',
    'Mixed Breed'
  ];

  const coatTypes = [
    'Short-haired',
    'Long-haired',
    'Curly',
    'Wire-haired',
    'Double-coated'
  ];

  const conditionOptions = [
    'Hip Dysplasia',
    'Arthritis',
    'Patella Luxation',
    'Spine Issues',
    'None'
  ];

  const calculateAge = (dob) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleConditionChange = (condition) => {
    setFormData(prev => ({
      ...prev,
      conditions: prev.conditions.includes(condition)
        ? prev.conditions.filter(c => c !== condition)
        : [...prev.conditions, condition]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const age = formData.dob ? calculateAge(formData.dob) : 0;
      const profileData = {
        ...formData,
        age,
        userId
      };

      await profileAPI.createProfile(userId, profileData);
      updateProfile(profileData);
      setSuccess(true);

      setTimeout(() => {
        navigate('/upload');
      }, 1500);
    } catch (error) {
      console.error('Profile creation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dog-profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>🐕 Create Dog Profile</h1>
          <p>Provide detailed information about your dog</p>
        </div>

        {success && (
          <div className="alert alert-success">
            ✅ Profile created successfully! Redirecting to upload...
          </div>
        )}

        <form className="profile-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h2 className="section-heading">Basic Information</h2>

            <div className="form-group">
              <label className="form-label form-required">Dog Name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                placeholder="e.g., Max, Bella"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label form-required">Breed</label>
                <select
                  name="breed"
                  className="form-select"
                  value={formData.breed}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a breed</option>
                  {breeds.map(breed => (
                    <option key={breed} value={breed}>{breed}</option>
                  ))}
                </select>
                <div className="form-help">Choose from our list of known breeds</div>
              </div>

              <div className="form-group">
                <label className="form-label form-required">Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  className="form-input"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                />
                {formData.dob && (
                  <div className="form-help">Age: {calculateAge(formData.dob)} years</div>
                )}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-heading">Physical Attributes</h2>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label form-required">Weight</label>
                <div className="input-group">
                  <input
                    type="number"
                    name="weight"
                    className="form-input"
                    placeholder="e.g., 30"
                    value={formData.weight}
                    onChange={handleChange}
                    step="0.1"
                    required
                  />
                  <select
                    name="weightUnit"
                    className="form-select"
                    value={formData.weightUnit}
                    onChange={handleChange}
                  >
                    <option value="kg">kg</option>
                    <option value="lbs">lbs</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label form-required">Coat Type</label>
                <select
                  name="coatType"
                  className="form-select"
                  value={formData.coatType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select coat type</option>
                  {coatTypes.map(coat => (
                    <option key={coat} value={coat}>{coat}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-heading">Health Information</h2>

            <div className="form-group">
              <label className="form-label">Known Conditions (Select all that apply)</label>
              <div className="checkbox-group">
                {conditionOptions.map(condition => (
                  <label key={condition} className="checkbox-label">
                    <input
                      type="checkbox"
                      className="form-checkbox"
                      checked={formData.conditions.includes(condition)}
                      onChange={() => handleConditionChange(condition)}
                    />
                    <span>{condition}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary btn-large"
              disabled={loading}
            >
              {loading ? '⏳ Creating Profile...' : '✅ Create Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DogProfilePage;
