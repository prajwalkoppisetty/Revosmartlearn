import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// components
import Navbar from '../Components/Navbar';

//pages

import Signup from '../Pages/Signup';
import Login from '../Pages/Login';
import Homepage from '../Pages/Homepage';
import AdminRequestAccess from '../Pages/Admin_Access';
import Services from '../Pages/Services';

//top admin pages
import Top_Admin_dashboard from '../Top-Admin/Top_Admin_dashboard';
import Accept_Admins from '../Top-Admin/Accept_Admins';
import ViewAllAdmins from '../Top-Admin/ViewAllAdmins';
import DeleteAdmin from '../Top-Admin/DeleteAdmin';
import SuspendReactivateAdmin from '../Top-Admin/SuspendReactivateAdmin';
import EditAdminDetails from '../Top-Admin/EditAdminDetails';


//admin pages

import Admin_DashBoard from '../Admin/Admin_DashBoard';
import HOD_creation from '../Admin/HOD_creation';
import ViewHODs from '../Admin/View_Hods';
import ManageHODs from '../Admin/Manage_Hod';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/adminaccess" element={<AdminRequestAccess />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/services" element={<Services />} />

        {/* top admin routes */}
        <Route path="/Top_Admin_Dashboard" element={<Top_Admin_dashboard />} />
        <Route path="/accept_admins" element={<Accept_Admins />} />
        <Route path="/view_all_admins" element={<ViewAllAdmins />} />
        <Route path="/delete_admin" element={<DeleteAdmin />} />
        <Route path="/suspend_reactivate_admin" element={<SuspendReactivateAdmin />} />
        <Route path="/edit_admin_details" element={<EditAdminDetails />} />

        {/* admin routes */}
        <Route path="/Admin_Dashboard" element={<Admin_DashBoard />} />
        <Route path="/HOD_creation" element={<HOD_creation />} />
        <Route path="/view_hods" element={<ViewHODs />} />
        <Route path="/manage_hods" element={<ManageHODs />} />
      </Routes>
    </Router>
  );
}

export default App;
