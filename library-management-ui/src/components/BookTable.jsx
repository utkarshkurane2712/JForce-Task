import { useEffect, useState } from "react";

function BookTable() {

  const [books, setBooks] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {

    const response = await getBooks();

    setBooks(response.data);
  };

  return (
    <table className="table table-bordered">

      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Author</th>
          <th>Genre</th>
          <th>Status</th>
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
          </tr>
        ))}

      </tbody>

    </table>
  );
}

export default BookTable;
