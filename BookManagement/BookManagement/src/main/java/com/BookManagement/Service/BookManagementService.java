package com.BookManagement.Service;

import com.BookManagement.DTO.*;
import com.BookManagement.Exception.CustomException;

import java.util.List;

public interface BookManagementService {

    MessageTO registerUser(RegisterRequestTO registerRequestTO) throws CustomException;

    LoginResponseTO  authenticateUser(LoginRequestTO loginRequestTO) throws CustomException;

    List<UsersTO> getAllUsers() throws CustomException;

    MessageTO deleteUser(Long userId) throws CustomException;

    MessageTO addBook(BookRequestTO bookRequestTO) throws CustomException;

    List<BookResponseTO> getAllBooks() throws CustomException;

    BookResponseTO getBookById(Long bookId) throws CustomException;

    MessageTO deleteBook(Long bookId) throws CustomException;

    MessageTO borrowBook(BorrowBookRequestTO borrowBookRequestTO) throws CustomException;

    MessageTO returnBook(BorrowBookRequestTO borrowBookRequestTO) throws CustomException;

    List<BookResponseTO> getBorrowedBooks(Long userId) throws CustomException;
}
