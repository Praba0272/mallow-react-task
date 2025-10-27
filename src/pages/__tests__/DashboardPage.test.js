import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import DashboardPage from '../pages/DashboardPage';
import authReducer from '../../store/authSlice';
import usersReducer from '../../store/usersSlice';

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      auth: authReducer,
      users: usersReducer,
    },
    preloadedState: {
      auth: {
        user: { email: 'test@example.com' },
        token: 'mock-token',
        isAuthenticated: true,
        loading: false,
        error: null,
        ...initialState.auth,
      },
      users: {
        users: [
          {
            id: 1,
            first_name: 'John',
            last_name: 'Doe',
            email: 'john@example.com',
            avatar: 'https://reqres.in/img/faces/1-image.jpg',
          },
          {
            id: 2,
            first_name: 'Jane',
            last_name: 'Smith',
            email: 'jane@example.com',
            avatar: 'https://reqres.in/img/faces/2-image.jpg',
          },
        ],
        currentUser: null,
        pagination: {
          page: 1,
          perPage: 10,
          total: 20,
          totalPages: 2,
        },
        loading: false,
        error: null,
        createLoading: false,
        updateLoading: false,
        deleteLoading: false,
        ...initialState.users,
      },
    },
  });
};

const TestWrapper = ({ children, store }) => (
  <Provider store={store}>
    <BrowserRouter>
      {children}
    </BrowserRouter>
  </Provider>
);

describe('DashboardPage', () => {
  let mockStore;

  beforeEach(() => {
    mockStore = createMockStore();
  });

  test('renders dashboard correctly', () => {
    render(
      <TestWrapper store={mockStore}>
        <DashboardPage />
      </TestWrapper>
    );

    expect(screen.getByText('User Management Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Welcome back, test@example.com!')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add User' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Logout' })).toBeInTheDocument();
  });

  test('displays users in table', () => {
    render(
      <TestWrapper store={mockStore}>
        <DashboardPage />
      </TestWrapper>
    );

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('jane@example.com')).toBeInTheDocument();
  });

  test('shows loading state', () => {
    const storeWithLoading = createMockStore({
      users: {
        loading: true,
      },
    });

    render(
      <TestWrapper store={storeWithLoading}>
        <DashboardPage />
      </TestWrapper>
    );

    expect(screen.getByRole('img', { name: /loading/i })).toBeInTheDocument();
  });

  test('opens create user modal when Add User button is clicked', () => {
    render(
      <TestWrapper store={mockStore}>
        <DashboardPage />
      </TestWrapper>
    );

    const addButton = screen.getByRole('button', { name: 'Add User' });
    fireEvent.click(addButton);

    expect(screen.getByText('Create New User')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Job')).toBeInTheDocument();
  });

  test('opens edit user modal when Edit button is clicked', () => {
    render(
      <TestWrapper store={mockStore}>
        <DashboardPage />
      </TestWrapper>
    );

    const editButtons = screen.getAllByRole('button', { name: 'Edit' });
    fireEvent.click(editButtons[0]);

    expect(screen.getByText('Edit User')).toBeInTheDocument();
  });
});
