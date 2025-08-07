package Inventory.com.service;

import java.util.Map;

import Inventory.com.model.User;

public interface UserService {

	 User registerUser(Map<String, String> request);
	    User authenticateUser(String username, String password);
}
