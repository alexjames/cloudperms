import React, { useState, useMemo } from 'react';
import { Search, Shield, AlertCircle, CheckCircle2, Info } from 'lucide-react';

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

export default function GCPPermissionsApp() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPermission, setSelectedPermission] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredPermissions = useMemo(() => {
    if (!searchTerm) return [];
    return gcpData.permissions.filter(p => 
      p.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 8);
  }, [searchTerm]);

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
    setSelectedPermission(permission);
    setSearchTerm(permission);
    setShowSuggestions(false);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setShowSuggestions(true);
    if (!e.target.value) {
      setSelectedPermission('');
    }
  };

  const getPrivilegeBadge = (level) => {
    const badges = {
      1: { color: 'bg-green-100 text-green-800', label: 'Read Only' },
      2: { color: 'bg-blue-100 text-blue-800', label: 'Limited Write' },
      3: { color: 'bg-yellow-100 text-yellow-800', label: 'Moderate' },
      4: { color: 'bg-orange-100 text-orange-800', label: 'Elevated' },
      5: { color: 'bg-red-100 text-red-800', label: 'High Privilege' }
    };
    const badge = badges[level] || badges[3];
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge.color}`}>
        {badge.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Shield className="w-12 h-12 text-indigo-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">
              GCP Permissions Lookup
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Find the least privileged roles for any GCP permission
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearchChange}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search for a GCP permission (e.g., compute.instances.get)"
                className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Autocomplete Suggestions */}
            {showSuggestions && filteredPermissions.length > 0 && (
              <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                {filteredPermissions.map((permission) => (
                  <button
                    key={permission}
                    onClick={() => handleSelectPermission(permission)}
                    className="w-full text-left px-4 py-3 hover:bg-indigo-50 transition-colors border-b border-gray-100 last:border-b-0"
                  >
                    <span className="text-gray-800 font-mono text-sm">
                      {permission}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {selectedPermission && rolesForPermission.length > 0 && (
          <div className="space-y-6">
            {/* Recommended Role */}
            {recommendedRole && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-6">
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Recommended Role
                    </h3>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-mono text-sm text-gray-600">
                            {recommendedRole.name}
                          </p>
                          <p className="font-semibold text-gray-900 text-lg">
                            {recommendedRole.title}
                          </p>
                        </div>
                        {getPrivilegeBadge(recommendedRole.privilegeLevel)}
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                        <div>
                          <p className="text-gray-600">Total Permissions</p>
                          <p className="font-semibold text-gray-900">
                            {recommendedRole.totalPermissions}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Mutating Permissions</p>
                          <p className="font-semibold text-gray-900">
                            {recommendedRole.mutatingCount}
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-3 flex items-center">
                      <Info className="w-4 h-4 mr-1" />
                      This role has the fewest mutating permissions while including your requested permission
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* All Roles Table */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  All Roles with {' '}
                  <span className="font-mono text-indigo-600">{selectedPermission}</span>
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Sorted by least privileged (fewest mutating permissions) first
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                        Privilege Level
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                        Total Permissions
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                        Mutating Permissions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {rolesForPermission.map((role, index) => (
                      <tr 
                        key={role.name}
                        className={`hover:bg-gray-50 transition-colors ${
                          index === 0 ? 'bg-green-50' : ''
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            {index === 0 && (
                              <CheckCircle2 className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                            )}
                            <div>
                              <p className="font-mono text-sm text-gray-600">
                                {role.name}
                              </p>
                              <p className="font-medium text-gray-900">
                                {role.title}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {getPrivilegeBadge(role.privilegeLevel)}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="text-gray-900 font-semibold">
                            {role.totalPermissions}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={`font-semibold ${
                            role.mutatingCount === 0 
                              ? 'text-green-600' 
                              : role.mutatingCount < 3 
                              ? 'text-yellow-600' 
                              : 'text-red-600'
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
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Roles Found
            </h3>
            <p className="text-gray-600">
              No roles found containing the permission{' '}
              <span className="font-mono text-indigo-600">{selectedPermission}</span>
            </p>
          </div>
        )}

        {/* Empty State */}
        {!selectedPermission && (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Search for a Permission
            </h3>
            <p className="text-gray-600 mb-4">
              Enter a GCP permission to see all roles that contain it
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {gcpData.permissions.slice(0, 6).map(permission => (
                <button
                  key={permission}
                  onClick={() => handleSelectPermission(permission)}
                  className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium hover:bg-indigo-200 transition-colors"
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