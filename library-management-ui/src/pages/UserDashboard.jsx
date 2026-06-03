import { useEffect, useState } from "react";
import {
    getAllBooks,
    borrowBook,
    returnBook
} from "../services/bookService";

function UserDashboard() {

    const user =
        JSON.parse(localStorage.getItem("user"));

    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("title");

    useEffect(() => {
        loadBooks();
    }, []);

    const loadBooks = async () => {

        try {

            const response =
                await getAllBooks();

            setBooks(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const handleBorrow = async (bookId) => {

        try {

            await borrowBook({
                bookId: bookId,
                userId: user.id
            });

            alert("Book Borrowed Successfully");

            loadBooks();

        } catch (error) {

            alert("Borrow Failed");
        }
    };

    const handleReturn = async (bookId) => {

        try {

            await returnBook({
                bookId: bookId,
                userId: user.id
            });

            alert("Book Returned Successfully");

            loadBooks();

        } catch (error) {

            alert("Return Failed");
        }
    };

    const logout = () => {

        localStorage.removeItem("user");

        window.location.href = "/";
    };

    const filteredBooks = books
        .filter((book) =>
            book.title.toLowerCase().includes(search.toLowerCase()) ||
            book.author.toLowerCase().includes(search.toLowerCase()) ||
            book.genre.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) =>
            a[sortBy].localeCompare(b[sortBy])
        );

    return (
        <div className="container mt-4">

            <div className="d-flex justify-content-between">

                <h2>User Dashboard</h2>

                <button
                    className="btn btn-danger"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

            <hr />

            <div className="card p-3 mb-4">

                <h4>Profile</h4>

                <p>
                    <strong>Name:</strong>
                    {" "}
                    {user.fullName}
                </p>

                <p>
                    <strong>Email:</strong>
                    {" "}
                    {user.email}
                </p>

            </div>

            <div className="row mb-3">

                <div className="col-md-6">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search Book"
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                <div className="col-md-3">

                    <select
                        className="form-select"
                        onChange={(e) =>
                            setSortBy(e.target.value)
                        }
                    >
                        <option value="title">
                            Title
                        </option>

                        <option value="author">
                            Author
                        </option>

                        <option value="genre">
                            Genre
                        </option>

                    </select>

                </div>

            </div>

            <div className="card p-3">

                <h4>Books List</h4>

                <table className="table table-bordered">

                    <thead>

                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Genre</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>

                    </thead>

                    <tbody>

                    {filteredBooks.map((book) => (

                        <tr key={book.id}>

                            <td>{book.title}</td>

                            <td>{book.author}</td>

                            <td>{book.genre}</td>

                            <td>{book.status}</td>

                            <td>

                                {book.status ===
                                "AVAILABLE" ? (

                                    <button
                                        className="btn btn-success"
                                        onClick={() =>
                                            handleBorrow(
                                                book.id
                                            )
                                        }
                                    >
                                        Borrow
                                    </button>

                                ) : (

                                    <button
                                        className="btn btn-warning"
                                        onClick={() =>
                                            handleReturn(
                                                book.id
                                            )
                                        }
                                    >
                                        Return
                                    </button>

                                )}

                            </td>

                        </tr>

                    ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default UserDashboard;