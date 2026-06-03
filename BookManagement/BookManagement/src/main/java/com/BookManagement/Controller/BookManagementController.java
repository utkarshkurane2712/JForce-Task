package com.BookManagement.Controller;

import com.BookManagement.DTO.*;
import com.BookManagement.Exception.CustomException;
import com.BookManagement.Service.BookManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/rest/api")
public class BookManagementController {

    @Autowired
    private BookManagementService bookManagementService;

    @PostMapping("/new-user")
    public MessageTO saveUser(@RequestBody RegisterRequestTO registerRequestTO) throws CustomException {
        return bookManagementService.registerUser(registerRequestTO);
    }

    @PostMapping("/login")
    public LoginResponseTO  authenticateUser(@RequestBody LoginRequestTO loginRequestTO) throws CustomException {
        return bookManagementService.authenticateUser(loginRequestTO);
    }

    @GetMapping("/users")
    public List<UsersTO> getAllUsers() throws CustomException {
        return bookManagementService.getAllUsers();
    }

    @DeleteMapping("/users/{userId}")
    public MessageTO deleteUser(@PathVariable Long userId) throws CustomException {
        return bookManagementService.deleteUser(userId);
    }

    @PostMapping("/book")
    public MessageTO addBook(@RequestBody BookRequestTO bookRequestTO) throws CustomException {
        return bookManagementService.addBook(bookRequestTO);
    }

    @GetMapping("/book")
    public List<BookResponseTO> getAllBooks() throws CustomException {
        return bookManagementService.getAllBooks();
    }

    @GetMapping("/book/{bookId}")
    public BookResponseTO getBookById(@PathVariable Long bookId) throws CustomException {
        return bookManagementService.getBookById(bookId);
    }

    @DeleteMapping("/book/{bookId}")
    public MessageTO deleteBook(@PathVariable Long bookId) throws CustomException {
        return bookManagementService.deleteBook(bookId);
    }

    @PostMapping("/borrow-book")
    public MessageTO borrowBook(@RequestBody BorrowBookRequestTO borrowBookRequestTO) throws CustomException {
        return bookManagementService.borrowBook(borrowBookRequestTO);
    }

    @PostMapping("/return-book")
    public MessageTO returnBook(@RequestBody BorrowBookRequestTO borrowBookRequestTO) throws CustomException {
        return bookManagementService.returnBook(borrowBookRequestTO);
    }

    @GetMapping("/user-books/user/{userId}")
    public List<BookResponseTO> getBorrowedBooks(@PathVariable Long userId) throws CustomException {
        return bookManagementService.getBorrowedBooks(userId);
    }
}
