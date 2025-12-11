# HR Portal - Enterprise Human Resources Management System

A modern, feature-rich HR management platform built with Next.js 16, React 19, and TypeScript. Inspired by industry-leading HR tools like BambooHR, ADP, and Workday.

## 🎯 Key Features

### 📊 Dashboard
- **Real-time Analytics** - Attendance trends, department distribution charts
- **Key Metrics** - Total employees, present today, on leave, open positions
- **Recent Activity Feed** - Track hiring, promotions, leaves, and performance reviews
- **Upcoming Leave Calendar** - Quick view of employee time off

### 👥 Employee Directory
- **Advanced Search & Filtering** - Search by name, role, email, department
- **Smart Sorting** - Sort by name, department, or join date
- **Status Filtering** - Active, on-leave, inactive employees
- **Detailed Profiles** - Phone, email, join date, department, status
- **Sticky Detail Panel** - Click any employee to view full profile

### 📍 Attendance Tracking
- **Real-time Status** - Present, absent, late, half-day tracking
- **Working Hours** - Automatic calculation of daily working hours
- **Advanced Filtering** - Filter by date, department, status
- **Quick Statistics** - Dashboard showing daily attendance metrics

### 🏢 Organization Chart
- **Visual Hierarchy** - Interactive org structure visualization
- **Department View** - Filter by department
- **Reporting Lines** - See direct reports and management chain
- **Employee Details** - Click to view full profile and reporting structure

### 📅 Leave Management
- **Leave Requests** - View, approve, reject employee leave requests
- **Leave Types** - Vacation, sick leave, personal, unpaid
- **Request Details** - Reason, duration, date range
- **Approval Workflow** - Modal dialog with comment section for decisions
- **Status Tracking** - Pending, approved, rejected states

### ⭐ Performance Reviews
- **Review Tracking** - Track completed, pending, and scheduled reviews
- **Ratings System** - Visual star ratings with detailed scores
- **Review Comments** - Manager feedback and development notes
- **Status Management** - Complete status visibility

### 📈 Reports & Analytics
- **Multiple Report Types**:
  - Employee Summary Report
  - Attendance Report
  - Leave Analysis Report
  - Performance Review Report
  - Salary & Compensation Report
  - Department Report
- **Date Range Selection** - Custom date filters for all reports
- **Export Options** - CSV, PDF, Excel export formats
- **Metrics & KPIs** - Target vs actual, variance tracking

### 🔔 Notifications
- **Real-time Alerts** - Pending approvals and important updates
- **Notification Center** - Centralized notification management
- **Unread Count** - Badge showing pending notifications
- **Notification Types** - Alerts, success messages, info updates

## 🛠️ Tech Stack

- **Frontend Framework**: Next.js 16.0.7 (App Router)
- **UI Library**: React 19.2.1
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Fonts**: Geist (Google Fonts)
- **Build Tool**: Turbopack
- **Linting**: ESLint 9 with Next.js config

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd hr-portal

# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
# Navigate to http://localhost:3000
```

### Building for Production

```bash
# Build optimized production bundle
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📁 Project Structure

```
/app
├── components/
│   ├── Sidebar.tsx              # Main navigation
│   ├── Header.tsx               # Top header with notifications
│   ├── Dashboard.tsx            # Overview dashboard
│   ├── AnalyticsChart.tsx       # Charts and visualizations
│   ├── EmployeeDirectory.tsx    # Employee listing and search
│   ├── Attendance.tsx           # Attendance tracking
│   ├── OrgChart.tsx             # Organization hierarchy
│   ├── LeaveManagement.tsx      # Leave request management
│   ├── Performance.tsx          # Performance reviews
│   ├── Reports.tsx              # Reporting suite
│   ├── StatCard.tsx             # Reusable stat card
│   ├── RecentActivity.tsx       # Activity feed
│   └── UpcomingLeave.tsx        # Upcoming leaves widget
├── page.tsx                     # Main entry point
├── layout.tsx                   # Root layout
└── globals.css                  # Global styles
```

## 🎨 Design Features

### Dark Mode Support
- Full dark mode throughout the application
- Automatic theme detection
- Smooth color transitions

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Flexible grid layouts
- Touch-friendly interfaces

### Accessibility
- Semantic HTML
- Proper label associations
- Focus states
- High contrast colors
- ARIA attributes where needed

## 📊 Data Models

### Employee
```typescript
interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  joinDate: string;
  status: 'active' | 'on-leave' | 'inactive';
}
```

### Leave Request
```typescript
interface LeaveRequest {
  id: number;
  employeeName: string;
  type: 'vacation' | 'sick' | 'personal' | 'unpaid';
  startDate: string;
  endDate: string;
  days: number;
  status: 'pending' | 'approved' | 'rejected';
  reason: string;
}
```

### Attendance Record
```typescript
interface AttendanceRecord {
  id: number;
  employeeName: string;
  department: string;
  date: string;
  checkInTime: string;
  checkOutTime: string;
  status: 'present' | 'absent' | 'late' | 'half-day';
  workingHours: string;
}
```

## 🔄 Workflow Examples

### Leave Approval Workflow
1. Employee submits leave request
2. Manager sees notification
3. Manager clicks approve/reject
4. Modal dialog opens with comment field
5. Manager provides feedback
6. Request status updates

### Employee Search Flow
1. User navigates to Employee Directory
2. Applies filters (department, status)
3. Uses search box for quick lookup
4. Clicks employee to view details
5. Details panel shows full profile

## 📱 Responsive Breakpoints

| Device | Width | Columns |
|--------|-------|---------|
| Mobile | < 640px | 1 |
| Tablet | 640px - 1024px | 2 |
| Desktop | > 1024px | 3-4 |

## 🎨 Color Palette

- **Primary**: Blue (#3b82f6)
- **Success**: Green (#10b981)
- **Warning**: Orange (#f59e0b)
- **Danger**: Red (#ef4444)
- **Info**: Cyan (#06b6d4)

## 🔐 Best Practices Implemented

- **Type Safety**: Full TypeScript coverage
- **Component Reusability**: Modular component design
- **State Management**: React hooks for local state
- **Performance**: Optimized renders, lazy loading ready
- **Accessibility**: WCAG 2.1 compliant
- **Code Organization**: Clear separation of concerns

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Deploy to Vercel
npm run build
vercel deploy --prod
```

### Other Platforms
The app can be deployed to any Node.js hosting platform:
- AWS Amplify
- Netlify
- DigitalOcean
- Heroku
- Docker containers

## 📈 Future Enhancements

- [ ] Backend API integration
- [ ] Real database (PostgreSQL, MongoDB)
- [ ] Authentication (NextAuth.js)
- [ ] Role-based access control (RBAC)
- [ ] Email notifications
- [ ] Calendar integration
- [ ] File upload for documents
- [ ] Advanced analytics with charts
- [ ] Bulk import/export
- [ ] Mobile app (React Native)

## 📝 License

MIT License - feel free to use this project for personal and commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📞 Support

For support, email support@hrportal.com or open an issue on GitHub.

---

Built with ❤️ by the HR Portal Team
