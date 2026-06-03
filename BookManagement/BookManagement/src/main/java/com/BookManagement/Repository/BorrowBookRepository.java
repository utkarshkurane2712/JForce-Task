package com.BookManagement.Repository;

import com.BookManagement.Entity.BorrowBook;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BorrowBookRepository extends JpaRepository<BorrowBook,Long> {

    List<BorrowBook> findByUserId(Long userId);

    BorrowBook findTopByBookIdAndUserIdOrderByIdDesc(Long bookId, Long userId);
}
