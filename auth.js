// auth.js

// Mock user session handling using localStorage
const Auth = {
  register(email, password, name) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(u => u.email === email)) {
      alert("Email already registered!");
      return false;
    }
    
    // Default first user as admin for easy testing
    const isAdmin = users.length === 0 || email.includes('admin'); 
    
    const newUser = { id: Date.now(), name, email, password, role: isAdmin ? 'admin' : 'user' };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    alert("Registration successful! Please login.");
    window.location.href = 'login.html';
    return true;
  },

  login(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      alert(`Welcome back, ${user.name}!`);
      
      if (user.role === 'admin') {
        window.location.href = 'admin-dashboard.html';
      } else {
        window.location.href = 'user-dashboard.html';
      }
      return true;
    }
    alert("Invalid email or password.");
    return false;
  },

  logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser')) || null;
  },

  // Security guard for restricted pages
  checkAccess(requiredRole) {
    const user = this.getCurrentUser();
    if (!user) {
      alert("Please log in to access this page.");
      window.location.href = 'login.html';
      return;
    }
    if (requiredRole && user.role !== requiredRole) {
      alert("Access denied. Authorized personnel only.");
      window.location.href = 'index.html';
    }
  }
};