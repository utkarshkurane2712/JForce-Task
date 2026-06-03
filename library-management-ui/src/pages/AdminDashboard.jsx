import { useEffect, useState } from "react";

import {
    getAllBooks,
    saveBook,
    deleteBook,
    getAllUsers,
    deleteUser
} from "../services/bookService";

import { registerUser } from "../services/authService";

function AdminDashboard() {

    const [books, setBooks] = useState([]);
    const [users, setUsers] = useState([]);

    const [bookForm, setBookForm] = useState({
        id: null,
        title: "",
        author: "",
        genre: ""
    });

    const [userForm, setUserForm] = useState({
        id: null,
        username: "",
        email: "",
        fullName: "",
        password: "",
        roleId: 2
    });

    useEffect(() => {
        loadBooks();
        loadUsers();
    }, []);

    // ================= BOOKS =================

    const loadBooks = async () => {

        try {

            const response = await getAllBooks();

            setBooks(response.data);

        } catch (error) {

            console.error(error);
        }
    };

    const handleBookChange = (e) => {

        setBookForm({
            ...bookForm,
            [e.target.name]: e.target.value
        });
    };

    const handleBookSubmit = async () => {

        try {

            await saveBook(bookForm);

            alert(
                bookForm.id
                    ? "Book Updated Successfully"
                    : "Book Added Successfully"
            );

            setBookForm({
                id: null,
                title: "",
                author: "",
                genre: ""
            });

            loadBooks();

        } catch (error) {

            console.error(error);

            alert("Failed To Save Book");
        }
    };

    const editBook = (book) => {

        setBookForm({
            id: book.id,
            title: book.title,
            author: book.author,
            genre: book.genre
        });
    };

    const handleDeleteBook = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this book?"
        );

        if (!confirmDelete) return;

        try {

            await deleteBook(id);

            alert("Book Deleted Successfully");

            loadBooks();

        } catch (error) {

            console.error(error);

            alert("Failed To Delete Book");
        }
    };

    // ================= USERS =================

    const loadUsers = async () => {

        try {

            const response = await getAllUsers();

            setUsers(response.data);

        } catch (error) {

            console.error(error);
        }
    };

    const handleUserChange = (e) => {

        setUserForm({
            ...userForm,
            [e.target.name]: e.target.value
        });
    };

    const handleUserSubmit = async () => {

        try {

            await registerUser(userForm);

            alert(
                userForm.id
                    ? "User Updated Successfully"
                    : "User Added Successfully"
            );

            setUserForm({
                id: null,
                username: "",
                email: "",
                fullName: "",
                password: "",
                roleId: 2
            });

            loadUsers();

        } catch (error) {

            console.error(error);

            alert("Failed To Save User");
        }
    };

    const editUser = (user) => {

        setUserForm({
            id: user.id,
            username: user.username,
            email: user.email,
            fullName: user.fullName,
            password: "",
            roleId: 2
        });
    };

    const handleDeleteUser = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {

            await deleteUser(id);

            alert("User Deleted Successfully");

            loadUsers();

        } catch (error) {

            console.error(error);

            alert("Failed To Delete User");
        }
    };

    // ================= LOGOUT =================

    const logout = () => {

        localStorage.removeItem("user");

        window.location.href = "/";
    };

    return (
        <div className="container mt-4">

            <div className="d-flex justify-content-between align-items-center">

                <h2>Admin Dashboard</h2>

                <button
                    className="btn btn-danger"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

            <hr />

            {/* BOOK FORM */}

            <div className="card p-4 mb-4">

                <h4>
                    {bookForm.id
                        ? "Edit Book"
                        : "Add New Book"}
                </h4>

                <div className="row">

                    <div className="col-md-4">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Book Title"
                            name="title"
                            value={bookForm.title}
                            onChange={handleBookChange}
                        />

                    </div>

                    <div className="col-md-4">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Author"
                            name="author"
                            value={bookForm.author}
                            onChange={handleBookChange}
                        />

                    </div>

                    <div className="col-md-4">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Genre"
                            name="genre"
                            value={bookForm.genre}
                            onChange={handleBookChange}
                        />

                    </div>

                </div>

                <button
                    className="btn btn-primary mt-3"
                    onClick={handleBookSubmit}
                >
                    {bookForm.id
                        ? "Update Book"
                        : "Add Book"}
                </button>

            </div>

            {/* BOOK TABLE */}

            <div className="card p-4 mb-4">

                <h4>Books List</h4>

                <table className="table table-bordered">

                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Genre</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>

                    {books.map((book) => (

                        <tr key={book.id}>

                            <td>{book.id}</td>
                            <td>{book.title}</td>
                            <td>{book.author}</td>
                            <td>{book.genre}</td>
                            <td>{book.status}</td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => editBook(book)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() =>
                                        handleDeleteBook(book.id)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                    </tbody>

                </table>

            </div>

            {/* USER FORM */}

            <div className="card p-4 mb-4">

                <h4>
                    {userForm.id
                        ? "Edit User"
                        : "Add User"}
                </h4>

                <div className="row">

                    <div className="col-md-3">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Username"
                            name="username"
                            value={userForm.username}
                            onChange={handleUserChange}
                        />

                    </div>

                    <div className="col-md-3">

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Email"
                            name="email"
                            value={userForm.email}
                            onChange={handleUserChange}
                        />

                    </div>

                    <div className="col-md-3">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Full Name"
                            name="fullName"
                            value={userForm.fullName}
                            onChange={handleUserChange}
                        />

                    </div>

                    <div className="col-md-3">

                        <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            name="password"
                            value={userForm.password}
                            onChange={handleUserChange}
                        />

                    </div>

                </div>

                <div className="mt-3">

                    <select
                        className="form-select"
                        name="roleId"
                        value={userForm.roleId}
                        onChange={handleUserChange}
                    >
                        <option value="1">Admin</option>
                        <option value="2">User</option>
                    </select>

                </div>

                <button
                    className="btn btn-success mt-3"
                    onClick={handleUserSubmit}
                >
                    {userForm.id
                        ? "Update User"
                        : "Add User"}
                </button>

            </div>

            {/* USER TABLE */}

            <div className="card p-4">

                <h4>Users List</h4>

                <table className="table table-bordered">

                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Full Name</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>

                    {users.map((user) => (

                        <tr key={user.id}>

                            <td>{user.id}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.fullName}</td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => editUser(user)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() =>
                                        handleDeleteUser(user.id)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default AdminDashboard;