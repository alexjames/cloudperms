import React, { useState, useMemo, useEffect } from 'react';
import { Search, Shield, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { Routes, Route, useParams, useNavigate } from 'react-router-dom';
import './App.css';

// Sample GCP permissions and roles data
const gcpData = {
  permissions: [
    'compute.instances.create',
    'compute.instances.delete',
    'compute.instances.get',
    'compute.instances.list',
    'compute.instances.start',
    'compute.instances.stop',
    'storage.buckets.create',
    'storage.buckets.delete',
    'storage.buckets.get',
    'storage.buckets.list',
    'storage.objects.create',
    'storage.objects.delete',
    'storage.objects.get',
    'storage.objects.list',
    'iam.serviceAccounts.create',
    'iam.serviceAccounts.delete',
    'iam.serviceAccounts.get',
    'iam.serviceAccounts.list',
    'pubsub.topics.create',
    'pubsub.topics.publish',
    'pubsub.subscriptions.consume'
  ],
  roles: [
    {
      name: 'roles/viewer',
      title: 'Viewer',
      permissions: [
        'compute.instances.get',
        'compute.instances.list',
        'storage.buckets.get',
        'storage.buckets.list',
        'storage.objects.get',
        'storage.objects.list',
        'iam.serviceAccounts.get',
        'iam.serviceAccounts.list'
      ],
      mutatingCount: 0,
      privilegeLevel: 1
    },
    {
      name: 'roles/compute.viewer',
      title: 'Compute Viewer',
      permissions: [
        'compute.instances.get',
        'compute.instances.list'
      ],
      mutatingCount: 0,
      privilegeLevel: 1
    },
    {
      name: 'roles/storage.objectViewer',
      title: 'Storage Object Viewer',
      permissions: [
        'storage.objects.get',
        'storage.objects.list'
      ],
      mutatingCount: 0,
      privilegeLevel: 1
    },
    {
      name: 'roles/compute.instanceAdmin.v1',
      title: 'Compute Instance Admin (v1)',
      permissions: [
        'compute.instances.create',
        'compute.instances.delete',
        'compute.instances.get',
        'compute.instances.list',
        'compute.instances.start',
        'compute.instances.stop'
      ],
      mutatingCount: 5,
      privilegeLevel: 3
    },
    {
      name: 'roles/storage.objectCreator',
      title: 'Storage Object Creator',
      permissions: [
        'storage.objects.create'
      ],
      mutatingCount: 1,
      privilegeLevel: 2
    },
    {
      name: 'roles/storage.objectAdmin',
      title: 'Storage Object Admin',
      permissions: [
        'storage.objects.create',
        'storage.objects.delete',
        'storage.objects.get',
        'storage.objects.list'
      ],
      mutatingCount: 2,
      privilegeLevel: 3
    },
    {
      name: 'roles/editor',
      title: 'Editor',
      permissions: [
        'compute.instances.create',
        'compute.instances.delete',
        'compute.instances.get',
        'compute.instances.list',
        'compute.instances.start',
        'compute.instances.stop',
        'storage.buckets.create',
        'storage.buckets.delete',
        'storage.buckets.get',
        'storage.buckets.list',
        'storage.objects.create',
        'storage.objects.delete',
        'storage.objects.get',
        'storage.objects.list',
        'iam.serviceAccounts.create',
        'iam.serviceAccounts.delete',
        'iam.serviceAccounts.get',
        'iam.serviceAccounts.list'
      ],
      mutatingCount: 12,
      privilegeLevel: 5
    },
    {
      name: 'roles/pubsub.publisher',
      title: 'Pub/Sub Publisher',
      permissions: [
        'pubsub.topics.publish'
      ],
      mutatingCount: 1,
      privilegeLevel: 2
    },
    {
      name: 'roles/pubsub.subscriber',
      title: 'Pub/Sub Subscriber',
      permissions: [
        'pubsub.subscriptions.consume'
      ],
      mutatingCount: 0,
      privilegeLevel: 2
    }
  ]
};

function GCPPermissionsApp() {
  const { permission: permissionFromUrl } = useParams();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPermission, setSelectedPermission] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (permissionFromUrl) {
      // Check if the permission from the URL is valid
      if (gcpData.permissions.includes(permissionFromUrl)) {
        setSelectedPermission(permissionFromUrl);
        setSearchTerm(permissionFromUrl);
        setShowSuggestions(false);
      } else {
        // Optional: handle invalid permission in URL, e.g., redirect or show error
        navigate('/');
      }
    } else {
      // Reset when on the homepage
      setSelectedPermission('');
      setSearchTerm('');
    }
  }, [permissionFromUrl, navigate]);

  const filteredPermissions = useMemo(() => {
    if (!searchTerm) return [];
    if (searchTerm === selectedPermission) return []; // Don't show suggestions if one is already selected
    return gcpData.permissions.filter(p => 
      p.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 8);
  }, [searchTerm, selectedPermission]);

  const rolesForPermission = useMemo(() => {
    if (!selectedPermission) return [];
    
    return gcpData.roles
      .filter(role => role.permissions.includes(selectedPermission))
      .map(role => ({
        ...role,
        totalPermissions: role.permissions.length
      }))
      .sort((a, b) => {
        if (a.mutatingCount !== b.mutatingCount) {
          return a.mutatingCount - b.mutatingCount;
        }
        return a.totalPermissions - b.totalPermissions;
      });
  }, [selectedPermission]);

  const recommendedRole = rolesForPermission.length > 0 ? rolesForPermission[0] : null;

  const handleSelectPermission = (permission) => {
    navigate(`/gcp/permissions/${permission}`);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setShowSuggestions(true);
    if (!e.target.value) {
      navigate('/');
      setSelectedPermission('');
    }
  };

  const getPrivilegeBadge = (level) => {
    const badges = {
      1: { className: 'badge-read-only', label: 'Read Only' },
      2: { className: 'badge-limited-write', label: 'Limited Write' },
      3: { className: 'badge-moderate', label: 'Moderate' },
      4: { className: 'badge-elevated', label: 'Elevated' },
      5: { className: 'badge-high-privilege', label: 'High Privilege' }
    };
    const badge = badges[level] || badges[3];
    return (
      <span className={`badge ${badge.className}`}>
        {badge.label}
      </span>
    );
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        {/* Header */}
        <div className="header">
          <div className="header-title">
            <Shield className="header-icon" />
            <h1>GCP Permissions Lookup</h1>
          </div>
          <p className="header-subtitle">
            Find the least privileged roles for any GCP permission
          </p>
        </div>

        {/* Search Box */}
        <div className="search-container">
          <div className="search-wrapper">
            <div className="search-input-wrapper">
              <Search className="search-icon" />
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearchChange}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search for a GCP permission (e.g., compute.instances.get)"
                className="search-input"
              />
            </div>

            {/* Autocomplete Suggestions */}
            {showSuggestions && filteredPermissions.length > 0 && (
              <div className="suggestions-dropdown">
                {filteredPermissions.map((permission) => (
                  <button
                    key={permission}
                    onClick={() => handleSelectPermission(permission)}
                    className="suggestion-item"
                  >
                    <span className="suggestion-text">{permission}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {selectedPermission && rolesForPermission.length > 0 && (
          <div className="results-container">
            {/* Recommended Role */}
            {recommendedRole && (
              <div className="recommended-role-card">
                <div className="recommended-role-content">
                  <CheckCircle2 className="recommended-icon" />
                  <div className="recommended-details">
                    <h3 className="recommended-title">Recommended Role</h3>
                    <div className="recommended-role-info">
                      <div className="role-header">
                        <div>
                          <p className="role-name">{recommendedRole.name}</p>
                          <p className="role-title">{recommendedRole.title}</p>
                        </div>
                        {getPrivilegeBadge(recommendedRole.privilegeLevel)}
                      </div>
                      <div className="role-stats">
                        <div>
                          <p className="stat-label">Total Permissions</p>
                          <p className="stat-value">{recommendedRole.totalPermissions}</p>
                        </div>
                        <div>
                          <p className="stat-label">Mutating Permissions</p>
                          <p className="stat-value">{recommendedRole.mutatingCount}</p>
                        </div>
                      </div>
                    </div>
                    <p className="recommended-note">
                      <Info className="info-icon" />
                      This role has the fewest mutating permissions while including your requested permission
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* All Roles Table */}
            <div className="table-container">
              <div className="table-header">
                <h3 className="table-title">
                  All Roles with <span className="permission-highlight">{selectedPermission}</span>
                </h3>
                <p className="table-subtitle">
                  Sorted by least privileged (fewest mutating permissions) first
                </p>
              </div>

              <div className="table-wrapper">
                <table className="roles-table">
                  <thead>
                    <tr>
                      <th>Role</th>
                      <th>Privilege Level</th>
                      <th className="text-center">Total Permissions</th>
                      <th className="text-center">Mutating Permissions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rolesForPermission.map((role, index) => (
                      <tr key={role.name} className={index === 0 ? 'row-recommended' : ''}>
                        <td>
                          <div className="role-cell">
                            {index === 0 && <CheckCircle2 className="check-icon" />}
                            <div>
                              <p className="role-name">{role.name}</p>
                              <p className="role-title">{role.title}</p>
                            </div>
                          </div>
                        </td>
                        <td>{getPrivilegeBadge(role.privilegeLevel)}</td>
                        <td className="text-center">
                          <span className="stat-value">{role.totalPermissions}</span>
                        </td>
                        <td className="text-center">
                          <span className={`mutating-count mutating-${
                            role.mutatingCount === 0 ? 'zero' : 
                            role.mutatingCount < 3 ? 'low' : 'high'
                          }`}>
                            {role.mutatingCount}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* No Results */}
        {selectedPermission && rolesForPermission.length === 0 && (
          <div className="empty-state">
            <AlertCircle className="empty-icon" />
            <h3 className="empty-title">No Roles Found</h3>
            <p className="empty-text">
              No roles found containing the permission{' '}
              <span className="permission-highlight">{selectedPermission}</span>
            </p>
          </div>
        )}

        {/* Empty State */}
        {!selectedPermission && (
          <div className="empty-state">
            <Search className="empty-icon" />
            <h3 className="empty-title">Search for a Permission</h3>
            <p className="empty-text">
              Enter a GCP permission to see all roles that contain it
            </p>
            <div className="quick-search">
              {gcpData.permissions.slice(0, 6).map(permission => (
                <button
                  key={permission}
                  onClick={() => handleSelectPermission(permission)}
                  className="quick-search-btn"
                >
                  {permission}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/gcp/permissions/:permission" element={<GCPPermissionsApp />} />
      <Route path="/" element={<GCPPermissionsApp />} />
    </Routes>
  );
}