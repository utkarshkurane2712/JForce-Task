package com.BookManagement.Repository;

import com.BookManagement.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmail(@Param("email") String email);

    @Query(value = "SELECT * FROM user WHERE role_id = 2", nativeQuery = true)
    List<User> getAllUsers();;

}
