// Mock data for QGM Digital Solutions website

export const mockServices = [
  {
    id: 1,
    key: 'development',
    icon: 'Code',
    splineUrl: 'https://prod.spline.design/6Ky4yGt5SiEJ9b1d/scene.splinecode', // Laptop/Phone 3D model
    features: ['Mobile Apps', 'Web Applications', 'Desktop Software', 'API Development', 'E-commerce']
  },
  {
    id: 2,
    key: 'automation',
    icon: 'Bot',
    splineUrl: 'https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode', // AI/Robot 3D model
    features: ['Process Automation', 'AI Integration', 'Chatbots', 'Data Analysis', 'Machine Learning']
  },
  {
    id: 3,
    key: 'design',
    icon: 'Palette',
    splineUrl: 'https://prod.spline.design/zlpWia0xWm8PGzL7/scene.splinecode', // Design tools 3D model
    features: ['UI/UX Design', 'Branding', 'Graphic Design', 'Prototyping', 'User Research']
  },
  {
    id: 4,
    key: 'itSupport',
    icon: 'Settings',
    splineUrl: 'https://prod.spline.design/rLLBEfgtwb6pE9aA/scene.splinecode', // Tech support 3D model
    features: ['24/7 Support', 'System Maintenance', 'Updates', 'Troubleshooting', 'Training']
  },
  {
    id: 5,
    key: 'cybersecurity',
    icon: 'Shield',
    splineUrl: 'https://prod.spline.design/6-KXYPNbk6zohU-D/scene.splinecode', // Security 3D model
    features: ['Security Audits', 'Data Protection', 'Compliance', 'Threat Assessment', 'Risk Management']
  },
  {
    id: 6,
    key: 'business',
    icon: 'TrendingUp',
    splineUrl: 'https://prod.spline.design/TFd-7yJGj-LJf0t7/scene.splinecode', // Business growth 3D model
    features: ['Strategy Planning', 'Market Analysis', 'Growth Consulting', 'Digital Transformation', 'KPI Tracking']
  }
];

export const mockProjects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    client: 'TechCorp Ltd',
    status: 'In Progress',
    progress: 75,
    team: ['John Doe', 'Jane Smith'],
    deadline: '2024-03-15',
    description: 'Custom e-commerce solution with AI recommendations'
  },
  {
    id: 2,
    title: 'Mobile Banking App',
    client: 'FinanceSecure',
    status: 'Completed',
    progress: 100,
    team: ['Mike Johnson', 'Sarah Wilson'],
    deadline: '2024-02-28',
    description: 'Secure mobile banking application with biometric authentication'
  },
  {
    id: 3,
    title: 'Inventory Management System',
    client: 'LogisticsPro',
    status: 'Planning',
    progress: 15,
    team: ['Alex Brown'],
    deadline: '2024-04-30',
    description: 'Automated inventory tracking and management system'
  }
];

export const mockStats = {
  projectsCompleted: 500,
  happyClients: 200,
  yearsExperience: 5,
  teamMembers: 25
};

export const mockTestimonials = [
  {
    id: 1,
    name: 'Ahmed Al-Rashid',
    company: 'Gulf Innovations',
    role: 'CEO',
    text: 'QGM transformed our digital presence with exceptional mobile app development. Their attention to detail and technical expertise exceeded our expectations.',
    rating: 5,
    avatar: '/api/placeholder/60/60'
  },
  {
    id: 2,
    name: 'Sarah Mitchell',
    company: 'TechStart Solutions',
    role: 'CTO',
    text: 'The automation solutions provided by QGM increased our operational efficiency by 60%. Their AI integration was seamless and powerful.',
    rating: 5,
    avatar: '/api/placeholder/60/60'
  },
  {
    id: 3,
    name: 'Omar Hassan',
    company: 'Digital Dynamics',
    role: 'Operations Manager',
    text: 'Outstanding cybersecurity implementation that gave us complete peace of mind. QGM\'s expertise in security is unmatched.',
    rating: 5,
    avatar: '/api/placeholder/60/60'
  }
];

export const mockClientAreaData = {
  user: {
    name: 'John Doe',
    email: 'john@example.com',
    company: 'Example Corp',
    avatar: '/api/placeholder/40/40'
  },
  activeProjects: mockProjects,
  notifications: [
    {
      id: 1,
      type: 'update',
      message: 'Project milestone completed: E-commerce Platform',
      time: '2 hours ago',
      read: false
    },
    {
      id: 2,
      type: 'message',
      message: 'New message from development team',
      time: '1 day ago',
      read: true
    }
  ]
};