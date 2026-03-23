import React, { createContext, useState, useCallback } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [userId] = useState('user1');
  const [userProfile, setUserProfile] = useState(null);
  const [uploads, setUploads] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [badges, setBadges] = useState([]);
  const [validationWarning, setValidationWarning] = useState(null);

  const updateProfile = useCallback((profileData) => {
    setUserProfile(profileData);
  }, []);

  const addUpload = useCallback((uploadData) => {
    setUploads(prev => [...prev, uploadData]);
    setTotalPoints(prev => prev + 10); // +10 points per upload
    setCurrentStreak(prev => prev + 1);
  }, []);

  const addBadge = useCallback((badgeName) => {
    if (!badges.includes(badgeName)) {
      setBadges(prev => [...prev, badgeName]);
    }
  }, [badges]);

  const showValidation = useCallback((warning) => {
    setValidationWarning(warning);
  }, []);

  const dismissValidation = useCallback(() => {
    setValidationWarning(null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        userId,
        userProfile,
        updateProfile,
        uploads,
        addUpload,
        totalPoints,
        currentStreak,
        badges,
        addBadge,
        validationWarning,
        showValidation,
        dismissValidation
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
