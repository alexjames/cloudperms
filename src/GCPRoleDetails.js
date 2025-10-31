import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { gcpData } from './gcpData';
import { Shield, Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ArrowLeft } from 'lucide-react';
import './GCPRoleDetails.css';

const PERMISSIONS_PER_PAGE = 15;

export default function GCPRoleDetails() {
  const params = useParams();
  const roleName = params['*'];
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const role = useMemo(() => gcpData.roles.find(r => r.name === roleName), [roleName]);

  const filteredPermissions = useMemo(() => {
    if (!role) return [];
    if (!searchTerm) return role.permissions;
    return role.permissions.filter(p =>
      p.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [role, searchTerm]);

  const totalPages = Math.ceil(filteredPermissions.length / PERMISSIONS_PER_PAGE);

  const paginatedPermissions = useMemo(() => {
    const startIndex = (currentPage - 1) * PERMISSIONS_PER_PAGE;
    return filteredPermissions.slice(startIndex, startIndex + PERMISSIONS_PER_PAGE);
  }, [filteredPermissions, currentPage]);

  if (!role) {
    return (
      <div className="gcp-role-details-container">
        <div className="content-wrapper">
          <h2>Role not found</h2>
          <Link to="/gcp" className="back-link">
            <ArrowLeft size={16} /> Back to search
          </Link>
        </div>
      </div>
    );
  }

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="gcp-role-details-container">
      <div className="content-wrapper">
        <Link to="/gcp" className="back-link">
          <ArrowLeft size={16} /> Back to search
        </Link>
        <div className="header">
          <div className="header-title">
            <Shield className="header-icon" />
            <div>
              <h1>{role.title}</h1>
              <p className="role-name-details">{role.name}</p>
            </div>
          </div>
          <p className="header-subtitle">
            Contains {role.permissions.length} permissions
          </p>
        </div>

        <div className="table-container">
          <div className="table-header">
            <h3 className="table-title">Permissions in this role</h3>
            <div className="search-input-wrapper-small">
              <Search className="search-icon-small" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1); // Reset to first page on new search
                }}
                placeholder="Filter permissions..."
                className="search-input-small"
              />
            </div>
          </div>
          <div className="table-wrapper">
            <table className="permissions-table">
              <thead>
                <tr>
                  <th>Permission</th>
                </tr>
              </thead>
              <tbody>
                {paginatedPermissions.map(permission => (
                  <tr key={permission}>
                    <td>
                      <Link to={`/gcp/permissions/${permission}`} className="permission-link">
                        {permission}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {totalPages > 1 && (
            <div className="pagination-controls">
              <button onClick={() => handlePageChange(1)} disabled={currentPage === 1}>
                <ChevronsLeft size={16} />
              </button>
              <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                <ChevronLeft size={16} />
              </button>
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                <ChevronRight size={16} />
              </button>
              <button onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages}>
                <ChevronsRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}