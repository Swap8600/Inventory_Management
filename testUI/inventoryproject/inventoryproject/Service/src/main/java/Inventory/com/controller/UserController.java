package Inventory.com.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import Inventory.com.model.User;
import Inventory.com.service.UserService;

@RestController
@RequestMapping("/api/auth")
public class UserController {

	  private final UserService userService;

	    @Autowired
	    public UserController(UserService userService) {
	        this.userService = userService;
	    }

	    @PostMapping("/register")
	    public ResponseEntity<?> register(@RequestBody Map<String, String> request) {
	        try {
	            String username = request.get("username");
	            String password = request.get("password");
	            User user = userService.registerUser(request);
	            Map<String, Object> response = new HashMap<>();
	            response.put("id", user.getUser_id());
	            response.put("username", user.getUsername());
	            response.put("roles", user.getRoles());
	            return ResponseEntity.ok(response);
	        } catch (Exception e) {
	            return ResponseEntity.badRequest().body(e.getMessage());
	        }
	    }

	    @PostMapping("/login")
	    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
	        try {
	            String username = request.get("username");
	            String password = request.get("password");
	            User user = userService.authenticateUser(username, password);
	            Map<String, Object> response = new HashMap<>();
	            response.put("id", user.getUser_id());
	            response.put("username", user.getUsername());
	            response.put("roles", user.getRoles());
	            return ResponseEntity.ok(response);
	        } catch (Exception e) {
	        	e.printStackTrace();
	            return ResponseEntity.badRequest().body(e.getMessage());
	        }
	    }
}
