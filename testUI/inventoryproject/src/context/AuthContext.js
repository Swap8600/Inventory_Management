import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get users from localStorage or use default mock users
  const getUsers = () => {
    const savedUsers = localStorage.getItem('mockUsers');
    if (savedUsers) {
      try {
        const users = JSON.parse(savedUsers);
        console.log('Retrieved users from localStorage:', users.length, 'users');
        return users;
      } catch (error) {
        console.error('Error parsing saved users:', error);
        localStorage.removeItem('mockUsers');
      }
    }
    
    // Default mock users
    const defaultUsers = [
      {
        id: 1,
        username: 'admin',
        email: 'admin@inventory.com',
        password: 'admin123', // In real app, this would be hashed
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        isActive: true,
        createdAt: '2024-01-01'
      },
      {
        id: 2,
        username: 'manager',
        email: 'manager@inventory.com',
        password: 'manager123',
        firstName: 'John',
        lastName: 'Manager',
        role: 'manager',
        isActive: true,
        createdAt: '2024-01-02'
      },
      {
        id: 3,
        username: 'employee',
        email: 'employee@inventory.com',
        password: 'employee123',
        firstName: 'Jane',
        lastName: 'Employee',
        role: 'employee',
        isActive: true,
        createdAt: '2024-01-03'
      }
    ];
    
    // Save default users to localStorage
    localStorage.setItem('mockUsers', JSON.stringify(defaultUsers));
    console.log('Created default users:', defaultUsers.length, 'users');
    return defaultUsers;
  };

  // Debug function to check user data
  const debugUsers = () => {
    const users = getUsers();
    console.log('=== DEBUG: All Users ===');
    users.forEach(user => {
      console.log(`ID: ${user.id}, Username: ${user.username}, Email: ${user.email}, Active: ${user.isActive}, Role: ${user.role}`);
    });
    console.log('=== END DEBUG ===');
    
    // Also check localStorage directly
    const savedUsers = localStorage.getItem('mockUsers');
    console.log('=== localStorage mockUsers ===');
    console.log(savedUsers);
    console.log('=== END localStorage ===');
  };

  // Save users to localStorage
  const saveUsers = (users) => {
    localStorage.setItem('mockUsers', JSON.stringify(users));
  };

  useEffect(() => {
    // Check if user is logged in on app start
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('currentUser');
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Login failed');
      }

      const data = await response.json();
      setCurrentUser(data);
      localStorage.setItem('currentUser', JSON.stringify(data));
      return { success: true, user: data };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Registration failed');
      }

      // Optionally, parse the response if your backend returns user info
      // const data = await response.json();

      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  const logout = () => {
    console.log('Logging out user:', currentUser?.username);
    
    // Clear current user state
    setCurrentUser(null);
    
    // Remove user from localStorage
    localStorage.removeItem('currentUser');
    
    // Clear any other auth-related data
    sessionStorage.clear();
    
    // Force a small delay to ensure state is cleared
    setTimeout(() => {
      console.log('Logout completed');
    }, 100);
  };

  const updateProfile = async (userData) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const users = getUsers();
      const userIndex = users.findIndex(u => u.id === currentUser.id);
      
      if (userIndex !== -1) {
        // Update user in the list
        users[userIndex] = { ...users[userIndex], ...userData };
        saveUsers(users);
        
        // Update current user
        const updatedUser = { ...currentUser, ...userData };
        setCurrentUser(updatedUser);
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        return { success: true, user: updatedUser };
      } else {
        throw new Error('User not found');
      }
    } catch (error) {
      console.error('Profile update error:', error);
      throw error;
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const users = getUsers();
      const userIndex = users.findIndex(u => u.id === currentUser.id);
      
      if (userIndex !== -1 && users[userIndex].password === currentPassword) {
        // Update password in the list
        users[userIndex].password = newPassword;
        saveUsers(users);
        
        return { success: true };
      } else {
        throw new Error('Current password is incorrect');
      }
    } catch (error) {
      console.error('Password change error:', error);
      throw error;
    }
  };

  const hasPermission = (requiredRole) => {
    if (!currentUser) return false;
    
    const roleHierarchy = {
      'employee': 1,
      'manager': 2,
      'admin': 3
    };
    
    return roleHierarchy[currentUser.role] >= roleHierarchy[requiredRole];
  };

  const value = {
    currentUser,
    login,
    logout,
    register,
    updateProfile,
    changePassword,
    hasPermission,
    loading,
    debugUsers,
    resetUsers: () => {
      // Clear all user-related data
      localStorage.removeItem('mockUsers');
      localStorage.removeItem('currentUser');
      sessionStorage.clear();
      
      // Reset current user state
      setCurrentUser(null);
      
      // Force recreation of default users on next getUsers() call
      console.log('User data reset - default users will be recreated on next login attempt');
      
      // Show success message
      alert('User data has been reset successfully! Default users have been restored.\n\nDefault credentials:\n- Admin: admin@inventory.com / admin123\n- Manager: manager@inventory.com / manager123\n- Employee: employee@inventory.com / employee123');
    }
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 