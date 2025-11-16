import React from 'react';
import { auth } from '../firebase';

const DashboardView = ({ setCurrentPage }) => {
  const handleLogout = async () => {
    try {
      await auth.signOut();
      setCurrentPage('login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h2 className="text-3xl font-bold mb-4">Welcome to the Dashboard!</h2>
      <button onClick={handleLogout} className="px-4 py-2 text-white bg-secondary rounded-md">
        Logout
      </button>
    </div>
  );
};

export default DashboardView;
