import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import MapPage from './pages/MapPage';
import TreeDetails from './pages/TreeDetails';
import Profile from './pages/Profile';
import TreeRegistration from './pages/TreeRegistration';
import MunicipalDashboard from './pages/MunicipalDashboard';
import ConditionReport from './pages/ConditionReport';
import Notifications from './pages/Notifications';
import TreeAdoption from './pages/TreeAdoption';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Public/Protected Mixed */}
            <Route path="/" element={<Home />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/tree/:id" element={<TreeDetails />} />

            {/* Protected Routes */}
            <Route element={<PrivateRoute />}>
              <Route path="/profile" element={<Profile />} />
              <Route path="/register-tree" element={<TreeRegistration />} />
              <Route path="/dashboard" element={<MunicipalDashboard />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/report" element={<ConditionReport />} />
              <Route path="/adopt" element={<TreeAdoption />} />
              <Route path="/municipal-dashboard" element={<MunicipalDashboard />} />
            </Route>
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
