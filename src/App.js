import React from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { Cloud, Server } from 'lucide-react';
import './App.css';
import GCPPermissionsApp from './GCPPermissionsApp';
import GCPRoleDetails from './GCPRoleDetails';
import AWSPermissionsApp from './AWSPermissionsApp';


export default function App() {
  return (
    <div>
      <nav className="cloud-switcher-nav">
        <NavLink to="/gcp" className={({ isActive }) => isActive ? "gcp-active active" : ""}>
          <Cloud size={16} /> GCP
        </NavLink>
        <NavLink to="/aws" className={({ isActive }) => isActive ? "aws-active active" : ""}>
          <Server size={16} /> AWS
        </NavLink>
      </nav>
      <Routes>
        <Route path="/gcp" element={<GCPPermissionsApp />} />
        <Route path="/gcp/permissions/:permission" element={<GCPPermissionsApp />} />
        <Route path="/gcp/roles/*" element={<GCPRoleDetails />} />
        <Route path="/aws" element={<AWSPermissionsApp />} />
        <Route path="/aws/permissions/:permission" element={<AWSPermissionsApp />} />
        <Route path="/" element={<Navigate to="/gcp" replace />} />
      </Routes>
    </div>
  );
}