# QGM Digital Solutions - API Contracts & Implementation Guide

## Overview
This document outlines the API contracts and integration points for the QGM Digital Solutions website, enabling seamless backend implementation while maintaining the existing frontend functionality.

## Current Frontend Implementation

### 🎨 **Frontend Stack**
- **Framework**: React 19 with React Router
- **Styling**: Tailwind CSS + Shadcn/UI components  
- **Internationalization**: React i18next (English/Arabic)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Theme**: White theme with red (#ef4444) accents

### 📱 **Key Features Implemented**
1. ✅ Responsive design (mobile/tablet/desktop)
2. ✅ Language toggle (English ↔ Arabic with RTL support)
3. ✅ Animated hero section with geometric patterns
4. ✅ Service showcase with 6 service categories
5. ✅ Client login portal with mock authentication
6. ✅ Contact form with service selection
7. ✅ Company information and social links
8. ✅ Modern navigation with smooth scrolling

## 🔌 Backend Integration Requirements

### **1. Contact Form API**
**Endpoint**: `POST /api/contact`

**Mock Data Location**: Contact form in `ContactSection.jsx`

**Request Body**:
```json
{
  "name": "string (required)",
  "email": "string (required)", 
  "phone": "string (optional)",
  "service": "string (required)", // development, automation, design, support, security, business
  "message": "string (required)"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Message sent successfully",
  "id": "contact_id"
}
```

**Frontend Integration**: Remove mock toast, connect to actual API

---

### **2. Client Authentication System**
**Endpoints**: 
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/profile`

**Mock Data Location**: `mockClientAreaData` in `mock.js`

**Login Request**:
```json
{
  "email": "string (required)",
  "password": "string (required)"
}
```

**Login Response**:
```json
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "name": "string",
    "email": "string", 
    "company": "string",
    "avatar": "string (url)"
  }
}
```

**Frontend Integration**: 
- Replace mock login logic in `ClientAreaSection.jsx`
- Add JWT token storage
- Implement protected routes

---

### **3. Project Management API**
**Endpoints**:
- `GET /api/projects` - Get user's projects
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id/status` - Update project status

**Mock Data Location**: `mockProjects` in `mock.js`

**Project Object**:
```json
{
  "id": "string",
  "title": "string",
  "client": "string", 
  "status": "Planning | In Progress | Completed",
  "progress": "number (0-100)",
  "team": ["string"],
  "deadline": "date",
  "description": "string",
  "tasks": [
    {
      "id": "string",
      "title": "string", 
      "completed": boolean,
      "assignee": "string"
    }
  ]
}
```

**Frontend Integration**: Replace mock data in dashboard tabs

---

### **4. Team Communication API**
**Endpoints**:
- `GET /api/notifications` - Get user notifications
- `POST /api/messages` - Send message to team
- `GET /api/team/:projectId` - Get team members

**Mock Data Location**: `mockClientAreaData.notifications` in `mock.js`

**Notification Object**:
```json
{
  "id": "string",
  "type": "update | message | deadline",
  "message": "string",
  "time": "datetime",
  "read": boolean,
  "projectId": "string (optional)"
}
```

---

### **5. Company Statistics API**
**Endpoint**: `GET /api/stats`

**Mock Data Location**: `mockStats` in `mock.js`

**Response**:
```json
{
  "projectsCompleted": number,
  "happyClients": number, 
  "yearsExperience": number,
  "teamMembers": number
}
```

**Frontend Integration**: Replace static numbers in `AboutSection.jsx`

---

## 🗄️ Database Schema Requirements

### **Users Table**
```sql
users (
  id: UUID PRIMARY KEY,
  name: VARCHAR(255) NOT NULL,
  email: VARCHAR(255) UNIQUE NOT NULL,
  password_hash: VARCHAR(255) NOT NULL,
  company: VARCHAR(255),
  avatar_url: VARCHAR(500),
  created_at: TIMESTAMP DEFAULT NOW(),
  updated_at: TIMESTAMP DEFAULT NOW()
)
```

### **Projects Table**
```sql
projects (
  id: UUID PRIMARY KEY,
  user_id: UUID FOREIGN KEY REFERENCES users(id),
  title: VARCHAR(255) NOT NULL,
  description: TEXT,
  status: ENUM('Planning', 'In Progress', 'Completed'),
  progress: INTEGER DEFAULT 0,
  deadline: DATE,
  created_at: TIMESTAMP DEFAULT NOW(),
  updated_at: TIMESTAMP DEFAULT NOW()
)
```

### **Contacts Table**
```sql
contacts (
  id: UUID PRIMARY KEY,
  name: VARCHAR(255) NOT NULL,
  email: VARCHAR(255) NOT NULL,
  phone: VARCHAR(50),
  service: VARCHAR(100) NOT NULL,
  message: TEXT NOT NULL,
  status: ENUM('New', 'In Progress', 'Resolved') DEFAULT 'New',
  created_at: TIMESTAMP DEFAULT NOW()
)
```

### **Notifications Table**
```sql
notifications (
  id: UUID PRIMARY KEY,
  user_id: UUID FOREIGN KEY REFERENCES users(id),
  project_id: UUID FOREIGN KEY REFERENCES projects(id),
  type: VARCHAR(50) NOT NULL,
  message: TEXT NOT NULL,
  read: BOOLEAN DEFAULT FALSE,
  created_at: TIMESTAMP DEFAULT NOW()
)
```

## 🔄 Frontend Changes Required for Backend Integration

### **1. Environment Variables**
Add to `/app/frontend/.env`:
```env
# API Configuration  
REACT_APP_API_TIMEOUT=10000
REACT_APP_ENABLE_AUTH=true
```

### **2. API Service Layer**
Create `/app/frontend/src/services/api.js`:
```javascript
// Centralized API service using existing REACT_APP_BACKEND_URL
// Handle authentication headers
// Error handling and retry logic
```

### **3. Authentication Context** 
Create `/app/frontend/src/contexts/AuthContext.jsx`:
```javascript
// JWT token management
// User state management  
// Protected route logic
```

### **4. Form Validation**
- Add form validation to contact form
- Add loading states to all forms
- Implement proper error handling

## 🚀 Deployment Considerations

### **Current Setup**
- Frontend runs on port 3000 (supervisor managed)
- Uses REACT_APP_BACKEND_URL for API calls
- All API routes must be prefixed with `/api`

### **Production Ready Features**
- ✅ Responsive design
- ✅ SEO optimized meta tags (ready for implementation)
- ✅ Accessibility compliant
- ✅ Performance optimized images
- ✅ Progressive Web App ready

### **Security Requirements**
- JWT token expiration handling
- CSRF protection
- Input sanitization
- Rate limiting on contact form
- File upload security (if added)

## 📋 Testing Strategy

### **Frontend Testing** 
- Component unit tests
- Integration tests for forms
- E2E tests for user flows
- Cross-browser compatibility
- Mobile responsiveness

### **API Testing**
- Authentication flow testing
- CRUD operations testing
- Error handling validation
- Performance testing
- Security testing

## 🎯 Next Steps for Backend Implementation

1. **Phase 1**: Implement basic FastAPI endpoints
2. **Phase 2**: Add MongoDB models and CRUD operations  
3. **Phase 3**: Implement JWT authentication
4. **Phase 4**: Connect frontend to backend APIs
5. **Phase 5**: Add advanced features (file uploads, notifications)
6. **Phase 6**: Performance optimization and testing

---

## 📧 Contact Integration Details

**WhatsApp**: +974 3047 6226
**Instagram**: @qtadagm  
**Registration**: QTADA GM LLC #0008011861
**Address**: 8206 Louisiana BLVD Ste NE, Albuquerque, NM 87113, US

---

*This document serves as the complete guide for seamless backend integration while maintaining the high-quality frontend experience already built.*