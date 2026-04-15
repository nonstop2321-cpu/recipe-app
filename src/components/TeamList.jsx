import { useEffect, useState } from "react";
import TeamCard from "./TeamCard";

function TeamList() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const getUsers = async (currentPage) => {
    try {
      setLoading(true);

      const response = await fetch(
  `https://frontend-test-assignment-api.abz.agency/api/v1/users?page=${currentPage}&count=6`
);

      const data = await response.json();

      if (data.success) {
        setUsers((prevUsers) =>
          currentPage === 1 ? data.users : [...prevUsers, ...data.users]
        );
        setTotalPages(data.total_pages);
      }
    } catch (error) {
      console.error("Error loading users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers(page);
  }, [page]);

  const handleShowMore = () => {
    setPage((prevPage) => prevPage + 1);
  };

  return (
    <section id="users" className="section">
      <div className="container">
        <h2 className="section-title">Working with GET request</h2>

        <div className="users-grid">
          {users.map((user) => (
            <TeamCard key={user.id} user={user} />
          ))}
        </div>

        {page < totalPages && (
          <div className="users-actions">
            <button
              className="main-button"
              onClick={handleShowMore}
              disabled={loading}
            >
              {loading ? "Loading..." : "Show more"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default TeamList;