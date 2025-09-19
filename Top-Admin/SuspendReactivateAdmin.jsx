import React from 'react';
import { UserMinusIcon, UserPlusIcon } from '@heroicons/react/24/outline';

function SuspendReactivateAdmin() {
  // This component could be used for a dedicated suspend/reactivate page or a modal
  // For now, this functionality is integrated into ViewAllAdmins.jsx

  const handleSuspend = (adminId) => {
    alert(`Admin with ID ${adminId} has been suspended.`);
    // In a real application, this would involve an API call to update the admin's status
  };

  const handleReactivate = (adminId) => {
    alert(`Admin with ID ${adminId} has been reactivated.`);
    // In a real application, this would involve an API call to update the admin's status
  };

  return (
    <div className="container mx-auto p-6 bg-white shadow-lg rounded-xl text-center">
      <div className="flex justify-center gap-8 mb-4">
        <UserMinusIcon className="h-16 w-16 text-yellow-500" />
        <UserPlusIcon className="h-16 w-16 text-green-500" />
      </div>
      <h2 className="text-3xl font-bold text-cyan-700 mb-4">Suspend/Reactivate Admin</h2>
      <p className="text-gray-600 mb-6">
        This page is a placeholder for dedicated admin status management.
        Currently, this is handled directly within the "View All Admins" table.
      </p>
      <div className="flex justify-center gap-4">
        <button
          onClick={() => handleSuspend("example-admin-id")}
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-lg transition"
        >
          Example Suspend
        </button>
        <button
          onClick={() => handleReactivate("example-admin-id")}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition"
        >
          Example Reactivate
        </button>
      </div>
    </div>
  );
}

export default SuspendReactivateAdmin;