import React, { useState, useMemo, useEffect } from 'react';
import { Search, Shield, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import './AWSPermissions.css';
import { awsData } from './awsData';

export default function AWSPermissionsApp() {
  const { permission: permissionFromUrl } = useParams();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPermission, setSelectedPermission] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (permissionFromUrl) {
      if (awsData.permissions.includes(permissionFromUrl)) {
        setSelectedPermission(permissionFromUrl);
        setSearchTerm(permissionFromUrl);
        setShowSuggestions(false);
      } else {
        navigate('/aws');
      }
    } else {
      setSelectedPermission('');
      setSearchTerm('');
    }
  }, [permissionFromUrl, navigate]);

  const filteredPermissions = useMemo(() => {
    if (!searchTerm) return [];
    if (searchTerm === selectedPermission) return [];
    return awsData.permissions.filter(p => 
      p.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 8);
  }, [searchTerm, selectedPermission]);

  const rolesForPermission = useMemo(() => {
    if (!selectedPermission) return [];
    
    return awsData.roles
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
    navigate(`/aws/permissions/${permission}`);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setShowSuggestions(true);
    if (!e.target.value) {
      navigate('/aws');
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
    <div className="aws-app-container">
      <div className="content-wrapper">
        {/* Header */}
        <div className="header">
          <div className="header-title">
            <Shield className="header-icon" />
            <h1>AWS Permissions Lookup</h1>
          </div>
          <p className="header-subtitle">
            Find the least privileged policies for any AWS permission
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
                placeholder="Search for an AWS permission (e.g., s3:GetObject)"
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
                    <h3 className="recommended-title">Recommended Policy</h3>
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
                      This policy has the fewest mutating permissions while including your requested permission
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* All Roles Table */}
            <div className="table-container">
              <div className="table-header">
                <h3 className="table-title">
                  All Policies with <span className="permission-highlight">{selectedPermission}</span>
                </h3>
                <p className="table-subtitle">
                  Sorted by least privileged (fewest mutating permissions) first
                </p>
              </div>

              <div className="table-wrapper">
                <table className="roles-table">
                  <thead>
                    <tr>
                      <th>Policy</th>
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
            <h3 className="empty-title">No Policies Found</h3>
            <p className="empty-text">
              No policies found containing the permission{' '}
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
              Enter an AWS permission to see all policies that contain it
            </p>
            <div className="quick-search">
              {awsData.permissions.slice(0, 6).map(permission => (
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