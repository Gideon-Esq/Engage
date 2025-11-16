import React from 'react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { toast } from 'react-toastify';

const DashboardView = ({ user }) => {
  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      {user && <p>Welcome, {user.email}</p>}
      <button onClick={handleLogout} className="px-4 py-2 mt-4 text-white bg-black rounded-md">
        Logout
      </button>
    </div>
  );
};

export default DashboardView;
