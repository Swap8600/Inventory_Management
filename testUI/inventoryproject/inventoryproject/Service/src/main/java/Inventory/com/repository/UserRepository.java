package Inventory.com.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import Inventory.com.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

	  Optional<User> findByUsername(String username);
}
