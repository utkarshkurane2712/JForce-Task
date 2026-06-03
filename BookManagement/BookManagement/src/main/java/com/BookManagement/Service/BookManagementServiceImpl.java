package com.BookManagement.Service;

import com.BookManagement.Constants.BookStatus;
import com.BookManagement.DTO.*;
import com.BookManagement.Entity.Book;
import com.BookManagement.Entity.BorrowBook;
import com.BookManagement.Entity.User;
import com.BookManagement.Exception.CustomException;
import com.BookManagement.Repository.BookRepository;
import com.BookManagement.Repository.BorrowBookRepository;
import com.BookManagement.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class BookManagementServiceImpl implements BookManagementService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private BorrowBookRepository borrowBookRepository;

    @Override
    public MessageTO registerUser(RegisterRequestTO registerRequestTO) throws CustomException {
        try {
            Date date = new Date();
            User user = new User();

            if (registerRequestTO.getId() == null) {
                user.setCreateOn(date);
            } else {
                Optional<User> existing = userRepository.findById(registerRequestTO.getId());
                if (existing.isPresent()) {
                    user = existing.get();
                    user.setUpdateOn(date);
                } else {
                    throw new CustomException("User record not found", HttpStatus.INTERNAL_SERVER_ERROR);
                }
            }

            user.setUsername(registerRequestTO.getUsername());
            user.setEmail(registerRequestTO.getEmail());
            user.setFullName(registerRequestTO.getFullName());
            user.setPassword(registerRequestTO.getPassword());
            user.setRoleId(registerRequestTO.getRoleId());
            userRepository.save(user);
            return new MessageTO("User save successfully");

        } catch (Exception e) {
            throw new CustomException("Failure in saving User", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    public LoginResponseTO authenticateUser(LoginRequestTO loginRequestTO) throws CustomException {
        try{
            User user = userRepository.findByEmail(loginRequestTO.getEmail());

            if (user != null && user.getPassword().equals(loginRequestTO.getPassword())) {
                return LoginResponseTO.builder()
                        .id(user.getId())
                        .username(user.getUsername())
                        .email(user.getEmail())
                        .fullName(user.getFullName())
                        .roleId(user.getRoleId())
                        .message("User Login Successfully")
                        .build();
            }

            return LoginResponseTO.builder().message("Email or Password Wrong").build();

        } catch (Exception e) {
            throw new CustomException("Failure in Authenticate Admin", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    public List<UsersTO> getAllUsers() throws CustomException {
        try {
            List<User> users = userRepository.getAllUsers();

            if (users.isEmpty()) {
                return new ArrayList<>();
            }

            return users.stream()
                    .map(book -> UsersTO.builder()
                            .id(book.getId())
                            .username(book.getUsername())
                            .email(book.getEmail())
                            .fullName(book.getFullName())
                            .build())
                    .collect(Collectors.toList());

        } catch (Exception e) {
            throw new CustomException("Failure In Fetching Books", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    public MessageTO deleteUser(Long userId) throws CustomException {
        try {
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new CustomException("User not found with id: "+userId, HttpStatus.INTERNAL_SERVER_ERROR));
            userRepository.delete(user);

            return new MessageTO("User Deleted Successfully");

        } catch (Exception e) {
            throw new CustomException("Failure In Deleting User", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }


    @Override
    public MessageTO addBook(BookRequestTO bookRequestTO) throws CustomException {
        try {
            Date date = new Date();
            Book book = new Book();

            if (bookRequestTO.getId() == null) {
                book.setCreateOn(date);
            } else {
                Optional<Book> existing = bookRepository.findById(bookRequestTO.getId());
                if (existing.isPresent()) {
                    book = existing.get();
                    book.setUpdateOn(date);
                } else {
                    throw new CustomException("Book record not found", HttpStatus.INTERNAL_SERVER_ERROR);
                }
            }

            book.setTitle(bookRequestTO.getTitle());
            book.setAuthor(bookRequestTO.getAuthor());
            book.setGenre(bookRequestTO.getGenre());
            book.setStatusId(BookStatus.AVAILABLE.getId());
            bookRepository.save(book);
            return new MessageTO("Book save successfully");

        } catch (Exception e) {
            throw new CustomException("Failure in saving Book", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    public List<BookResponseTO> getAllBooks() throws CustomException {
        try {
            List<Book> books = bookRepository.findAll();

            if (books.isEmpty()) {
                return new ArrayList<>();
            }

            return books.stream()
                    .map(book -> BookResponseTO.builder()
                            .id(book.getId())
                            .title(book.getTitle())
                            .author(book.getAuthor())
                            .genre(book.getGenre())
                            .status(BookStatus.fromId(book.getStatusId()))
                            .build())
                    .collect(Collectors.toList());

        } catch (Exception e) {
            throw new CustomException("Failure In Fetching Books", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    public BookResponseTO getBookById(Long bookId) throws CustomException {
        try {
            Book book = bookRepository.findById(bookId)
                    .orElseThrow(() -> new CustomException("Book Not Found", HttpStatus.INTERNAL_SERVER_ERROR));

            return BookResponseTO.builder()
                    .id(book.getId())
                    .title(book.getTitle())
                    .author(book.getAuthor())
                    .genre(book.getGenre())
                    .status(BookStatus.fromId(book.getStatusId()))
                    .build();

        } catch (Exception e) {
            throw new CustomException("Failure In Fetching Book", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    public MessageTO deleteBook(Long bookId) throws CustomException {
        try {
            Book book = bookRepository.findById(bookId)
                    .orElseThrow(() -> new CustomException("Book not found with id: "+bookId, HttpStatus.INTERNAL_SERVER_ERROR));
            bookRepository.delete(book);

            return new MessageTO("Book Deleted Successfully");

        } catch (Exception e) {
            throw new CustomException("Failure In Deleting Book", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    public MessageTO borrowBook(BorrowBookRequestTO borrowBookRequestTO) throws CustomException {
        try {
            Book book = bookRepository.findById(borrowBookRequestTO.getBookId())
                    .orElseThrow(() -> new CustomException("Book Not Found", HttpStatus.INTERNAL_SERVER_ERROR));

            if (book.getStatusId().equals(BookStatus.BORROW.getId())) {
                return new MessageTO("Book Already Borrowed");
            }

            BorrowBook borrowBook = new BorrowBook();
            borrowBook.setBookId(borrowBookRequestTO.getBookId());
            borrowBook.setUserId(borrowBookRequestTO.getUserId());

            borrowBook.setBorrowDate(new Date());
            borrowBook.setStatusId(BookStatus.BORROW.getId());

            borrowBookRepository.save(borrowBook);
            book.setStatusId(BookStatus.BORROW.getId());

            bookRepository.save(book);
            return new MessageTO("Book Borrowed Successfully");

        } catch (Exception e) {
            throw new CustomException("Failure In Borrowing Book", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    public MessageTO returnBook(BorrowBookRequestTO borrowBookRequestTO) throws CustomException {
        try {
            Book book = bookRepository.findById(borrowBookRequestTO.getBookId())
                    .orElseThrow(() -> new CustomException("Book Not Found", HttpStatus.INTERNAL_SERVER_ERROR));

            BorrowBook borrowBook = borrowBookRepository.findTopByBookIdAndUserIdOrderByIdDesc(
                    borrowBookRequestTO.getBookId(), borrowBookRequestTO.getUserId());

            if (borrowBook == null) {
                return new MessageTO("Borrow Record Not Found");
            }

            borrowBook.setReturnDate(new Date());
            borrowBook.setStatusId(BookStatus.RETURN.getId());
            borrowBookRepository.save(borrowBook);
            book.setStatusId(BookStatus.AVAILABLE.getId());

            bookRepository.save(book);
            return new MessageTO("Book Returned Successfully");

        } catch (Exception e) {
            throw new CustomException("Failure In Returning Book", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    public List<BookResponseTO> getBorrowedBooks(Long userId) throws CustomException {
        try {
            List<BorrowBook> borrowedBooks = borrowBookRepository.findByUserId(userId);
            List<BookResponseTO> response = new ArrayList<>();

            for (BorrowBook borrowBook : borrowedBooks) {
                Book book = bookRepository.findById(borrowBook.getBookId())
                        .orElseThrow(() -> new CustomException("Book Not Found", HttpStatus.INTERNAL_SERVER_ERROR));

                response.add(BookResponseTO.builder()
                        .id(book.getId())
                        .title(book.getTitle())
                        .author(book.getAuthor())
                        .genre(book.getGenre())
                        .status(BookStatus.fromId(book.getStatusId()))
                        .build());
            }
            return response;

        } catch (Exception e) {
            throw new CustomException("Failure In Fetching Borrowed Books", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
