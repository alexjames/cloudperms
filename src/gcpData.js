export const gcpData = {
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
  