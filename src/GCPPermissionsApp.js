import React, { useState, useMemo, useEffect } from 'react';
import { Search, Shield, AlertCircle, CheckCircle2, Info, Briefcase } from 'lucide-react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './GCPPermissions.css';
import { gcpData } from './gcpData';

export default function GCPPermissionsApp() {
  const { permission: permissionFromUrl } = useParams();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPermission, setSelectedPermission] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (permissionFromUrl) {
      if (gcpData.permissions.includes(permissionFromUrl)) {
        setSelectedPermission(permissionFromUrl);
        setSearchTerm(permissionFromUrl);
        setShowSuggestions(false);
      } else {
        navigate('/gcp');
      }
    } else {
      setSelectedPermission('');
      setSearchTerm('');
    }
  }, [permissionFromUrl, navigate]);

  const filteredItems = useMemo(() => {
    if (!searchTerm) return [];
    if (searchTerm === selectedPermission) return []; // Don't show suggestions if a permission is already selected

    const lowerSearchTerm = searchTerm.toLowerCase();

    const filteredPerms = gcpData.permissions
      .filter(p => p.toLowerCase().includes(lowerSearchTerm))
      .map(p => ({ type: 'permission', value: p }));

    const filteredRoles = gcpData.roles
      .filter(r => 
        r.name.toLowerCase().includes(lowerSearchTerm) || 
        r.title.toLowerCase().includes(lowerSearchTerm)
      )
      .map(r => ({ type: 'role', value: r.name, title: r.title }));

    // Prioritize permissions, then roles
    return [...filteredPerms, ...filteredRoles].slice(0, 8);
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

  const handleSelectRole = (roleName) => {
    navigate(`/gcp/roles/${roleName}`);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setShowSuggestions(true);
    if (!e.target.value) {
      navigate('/gcp');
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
    <div className="gcp-app-container">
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
                placeholder="Search for a GCP permission (e.g., compute.instances.get) or role name"
                className="search-input"
              />
            </div>

            {/* Autocomplete Suggestions */}
            {showSuggestions && filteredItems.length > 0 && (
              <div className="suggestions-dropdown">
                {filteredItems.map((item) => (
                  <button
                    key={`${item.type}-${item.value}`}
                    onClick={() => item.type === 'permission' ? handleSelectPermission(item.value) : handleSelectRole(item.value)}
                    className="suggestion-item"
                  >
                    {item.type === 'permission' ? (
                      <Search size={14} className="suggestion-icon" />
                    ) : (
                      <Briefcase size={14} className="suggestion-icon" />
                    )}
                    <div>
                      <span className="suggestion-text">{item.value}</span>
                      {item.title && <span className="suggestion-title">{item.title}</span>}
                    </div>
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
                              <Link to={`/gcp/roles/${role.name}`} className="role-link">
                                <p className="role-name">{role.name}</p>
                                <p className="role-title">{role.title}</p>
                              </Link>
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