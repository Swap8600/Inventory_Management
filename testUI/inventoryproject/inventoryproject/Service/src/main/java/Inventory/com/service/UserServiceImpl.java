package Inventory.com.service;

import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import Inventory.com.model.User;
import Inventory.com.repository.UserRepository;

@Service
public class UserServiceImpl implements UserService{

	 private final UserRepository userRepository;
	    private final BCryptPasswordEncoder passwordEncoder;

	    @Autowired
	    public UserServiceImpl(UserRepository userRepository) {
	        this.userRepository = userRepository;
	        this.passwordEncoder = new BCryptPasswordEncoder();
	    }

	    @Override
	    public User registerUser(Map<String, String> request) {
	        if (userRepository.findByUsername(request.get("username")).isPresent()) {
	            throw new RuntimeException("Username already exists");
	        }
	        User user = new User();
	        user.setUsername(request.get("username"));
	        user.setPassword_hash(passwordEncoder.encode(request.get("password")));
	        user.setRoles("admin");
	        user.setEmail(request.get("email"));
	        return userRepository.save(user);
	    }

	    @Override
	    public User authenticateUser(String username, String password) {
	        Optional<User> userOpt = userRepository.findByUsername(username);
	        if (userOpt.isPresent()) {
	            User user = userOpt.get();
	            if (passwordEncoder.matches(password, user.getPassword_hash())) {
	                return user;
	            }
	        }
	        throw new RuntimeException("Invalid username or password");
	    }
}
