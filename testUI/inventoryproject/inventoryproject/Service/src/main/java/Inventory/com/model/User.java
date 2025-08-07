package Inventory.com.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "user")
public class User {

		@Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
		@Column(name="user_id")
	    private Long user_id;

	    @Column(name="username",nullable = false, unique = true)
	    private String username;

	    @Column(name="password_hash")
	    private String password_hash;

	    @Column(name="role")
	    private String roles;
	    
	    @Column(name="email")
	    private String email;

	    // Getters and setters
	   

	    public String getUsername() {
	        return username;
	    }

	    public Long getUser_id() {
			return user_id;
		}

		public void setUser_id(Long user_id) {
			this.user_id = user_id;
		}

		public void setUsername(String username) {
	        this.username = username;
	    }

	    

	    public String getPassword_hash() {
			return password_hash;
		}

		public void setPassword_hash(String password_hash) {
			this.password_hash = password_hash;
		}

		public String getRoles() {
	        return roles;
	    }

	    public void setRoles(String roles) {
	        this.roles = roles;
	    }

		public String getEmail() {
			return email;
		}

		public void setEmail(String email) {
			this.email = email;
		}
	    
	    
}
