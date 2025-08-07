package Inventory.com.service;

import Inventory.com.model.User;

public interface UserService {
    User registerUser(String username, String email, String password, String fullName, User.Role role);
    User authenticateUser(String usernameOrEmail, String password);
} 