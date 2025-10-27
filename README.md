# User Management System

A modern, responsive React.js application built with international standards for user management and authentication.

## 🚀 Features

- **Authentication System**: Secure login with JWT token management
- **User Management**: Complete CRUD operations for user data
- **Responsive Design**: Mobile-first approach with Ant Design components
- **State Management**: Redux Toolkit for predictable state management
- **Routing**: Protected routes with React Router
- **Error Handling**: Comprehensive error boundaries and loading states
- **Testing**: Unit tests with React Testing Library
- **Accessibility**: WCAG compliant components

## 🛠️ Tech Stack

- **React 19.2.0** - Latest React with hooks
- **Redux Toolkit** - Modern Redux with less boilerplate
- **Ant Design** - Enterprise-class UI components
- **React Router DOM** - Declarative routing
- **Axios** - HTTP client for API calls
- **React Testing Library** - Testing utilities

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd users-management
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ErrorBoundary.jsx
│   ├── LoadingSpinner.jsx
│   ├── ProtectedRoute.jsx
│   ├── PublicRoute.jsx
│   └── UserModal.jsx
├── pages/              # Page components
│   ├── LoginPage.jsx
│   ├── DashboardPage.jsx
│   └── __tests__/      # Page tests
├── store/              # Redux store and slices
│   ├── index.js
│   ├── authSlice.js
│   └── usersSlice.js
├── services/           # API services
│   ├── api.js
│   └── userService.js
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── App.js              # Main App component
├── App.css             # Global styles
└── index.js            # Entry point
```

## 🔐 Authentication

The application uses JWT tokens for authentication:

- **Login**: `POST /login` with username and password
- **Token Storage**: Secure localStorage implementation
- **Auto-logout**: Automatic logout on token expiration
- **Protected Routes**: Route protection based on authentication status

### Demo Credentials
- Username: `emilys`
- Password: `emilyspass`

## 👥 User Management

### Features
- **View Users**: Paginated user list with avatars
- **Create User**: Add new users with validation
- **Edit User**: Update existing user information
- **Delete User**: Remove users with confirmation
- **Search & Filter**: Advanced user filtering capabilities

### API Endpoints
- `GET /users?skip=0&limit=6` - Fetch paginated users
- `GET /users/:id` - Fetch single user
- `POST /users/add` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface
- **Responsive Layout**: Works on all device sizes
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Accessibility**: Keyboard navigation and screen reader support
- **Animations**: Subtle transitions and hover effects

## 🧪 Testing

Run tests with:
```bash
npm test
```

### Test Coverage
- **Unit Tests**: Component functionality testing
- **Integration Tests**: User flow testing
- **Error Boundary Tests**: Error handling verification

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
Create a `.env` file:
```
REACT_APP_API_BASE_URL=https://dummyjson.com
REACT_APP_ENVIRONMENT=production
```

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 576px
- **Tablet**: 576px - 768px
- **Desktop**: > 768px

## 🔧 Development Guidelines

### Code Standards
- **ESLint**: Airbnb configuration
- **Prettier**: Code formatting
- **Conventional Commits**: Standardized commit messages
- **Component Structure**: Functional components with hooks

### Best Practices
- **Single Responsibility**: Each component has one purpose
- **Reusability**: DRY principle implementation
- **Performance**: Memoization and lazy loading
- **Security**: Input validation and XSS protection

## 🐛 Troubleshooting

### Common Issues

1. **Login not working**: Check API endpoint and credentials
2. **Styling issues**: Ensure Ant Design CSS is imported
3. **Routing problems**: Verify React Router setup
4. **State not updating**: Check Redux store configuration

### Debug Mode
Enable debug mode by setting `NODE_ENV=development` in your environment.

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support and questions, please contact the development team.

---

**Built with ❤️ using React.js and modern web technologies**