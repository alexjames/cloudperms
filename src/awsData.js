export const awsData = {
    permissions: [
      's3:GetObject',
      's3:PutObject',
      's3:DeleteObject',
      's3:ListBucket',
      'ec2:RunInstances',
      'ec2:StartInstances',
      'ec2:StopInstances',
      'ec2:TerminateInstances',
      'ec2:DescribeInstances',
      'iam:CreateUser',
      'iam:DeleteUser',
      'iam:GetUser',
      'iam:ListUsers',
      'lambda:InvokeFunction',
      'lambda:CreateFunction',
      'lambda:DeleteFunction',
      'rds:DescribeDBInstances',
      'rds:CreateDBInstance',
      'rds:DeleteDBInstance'
    ],
    roles: [ // In AWS, these are more like policies attached to roles
      {
        name: 'arn:aws:iam::aws:policy/ReadOnlyAccess',
        title: 'Read-Only Access',
        permissions: [
          's3:GetObject',
          's3:ListBucket',
          'ec2:DescribeInstances',
          'iam:GetUser',
          'iam:ListUsers',
          'lambda:InvokeFunction',
          'rds:DescribeDBInstances'
        ],
        mutatingCount: 0,
        privilegeLevel: 1
      },
      {
        name: 'arn:aws:iam::aws:policy/AmazonS3ReadOnlyAccess',
        title: 'S3 Read-Only Access',
        permissions: [
          's3:GetObject',
          's3:ListBucket'
        ],
        mutatingCount: 0,
        privilegeLevel: 1
      },
      {
        name: 'arn:aws:iam::aws:policy/AmazonEC2ReadOnlyAccess',
        title: 'EC2 Read-Only Access',
        permissions: [
          'ec2:DescribeInstances'
        ],
        mutatingCount: 0,
        privilegeLevel: 1
      },
      {
        name: 'arn:aws:iam::aws:policy/PowerUserAccess',
        title: 'Power User Access',
        permissions: [
            's3:GetObject',
            's3:PutObject',
            's3:DeleteObject',
            's3:ListBucket',
            'ec2:RunInstances',
            'ec2:StartInstances',
            'ec2:StopInstances',
            'ec2:TerminateInstances',
            'ec2:DescribeInstances',
            'iam:GetUser',
            'iam:ListUsers',
            'lambda:InvokeFunction',
            'lambda:CreateFunction',
            'lambda:DeleteFunction',
            'rds:DescribeDBInstances',
            'rds:CreateDBInstance',
            'rds:DeleteDBInstance'
        ],
        mutatingCount: 9,
        privilegeLevel: 4
      },
      {
        name: 'arn:aws:iam::aws:policy/AmazonS3FullAccess',
        title: 'S3 Full Access',
        permissions: [
          's3:GetObject',
          's3:PutObject',
          's3:DeleteObject',
          's3:ListBucket'
        ],
        mutatingCount: 2,
        privilegeLevel: 3
      },
      {
        name: 'arn:aws:iam::aws:policy/AmazonEC2FullAccess',
        title: 'EC2 Full Access',
        permissions: [
            'ec2:RunInstances',
            'ec2:StartInstances',
            'ec2:StopInstances',
            'ec2:TerminateInstances',
            'ec2:DescribeInstances'
        ],
        mutatingCount: 4,
        privilegeLevel: 3
      },
      {
        name: 'arn:aws:iam::aws:policy/AdministratorAccess',
        title: 'Administrator Access',
        permissions: [
            's3:GetObject',
            's3:PutObject',
            's3:DeleteObject',
            's3:ListBucket',
            'ec2:RunInstances',
            'ec2:StartInstances',
            'ec2:StopInstances',
            'ec2:TerminateInstances',
            'ec2:DescribeInstances',
            'iam:CreateUser',
            'iam:DeleteUser',
            'iam:GetUser',
            'iam:ListUsers',
            'lambda:InvokeFunction',
            'lambda:CreateFunction',
            'lambda:DeleteFunction',
            'rds:DescribeDBInstances',
            'rds:CreateDBInstance',
            'rds:DeleteDBInstance'
        ],
        mutatingCount: 12,
        privilegeLevel: 5
      },
      {
        name: 'arn:aws:iam::aws:policy/AWSLambda_FullAccess',
        title: 'Lambda Full Access',
        permissions: [
            'lambda:InvokeFunction',
            'lambda:CreateFunction',
            'lambda:DeleteFunction'
        ],
        mutatingCount: 2,
        privilegeLevel: 3
      },
      {
        name: 'arn:aws:iam::aws:policy/AWSLambda_ReadOnlyAccess',
        title: 'Lambda Read-Only Access',
        permissions: [
            'lambda:InvokeFunction'
        ],
        mutatingCount: 0,
        privilegeLevel: 1
      }
    ]
  };