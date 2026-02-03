import React, { useEffect, useState } from 'react';
import './pagination.css'

const Pagination = () => {
  let [users, setUsers] = useState([]);
  let [currentPage, setCurrentPage] = useState(1);

  let pagesPerRecord = 10;
  let totalPages = Math.ceil(users.length / pagesPerRecord);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments")
      .then(res => res.json())
      .then(response => setUsers(response))
      .catch(err => console.log(err));
  }, [])

  let getCurrentRecords = () => {
    let firstIndex = (currentPage - 1) * pagesPerRecord;
    let lastIndex = firstIndex + pagesPerRecord;
    return users.slice(firstIndex, lastIndex);
  }

  let prevPage = () => {
    if (currentPage > 1) 
      {
        setCurrentPage(currentPage - 1)
      }
  }

  let nextPage = () => {
    if (currentPage < totalPages) 
      {
        setCurrentPage(currentPage + 1)
      }
  }

  return (
    <div className="pagination-container">
      <table className="pagination-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {getCurrentRecords().map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination-controls">
        <button
          className="pagination-btn"
          onClick={prevPage}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <span className="page-info">
          {currentPage} of {totalPages}
        </span>

        <button
          className="pagination-btn"
          onClick={nextPage}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Pagination
