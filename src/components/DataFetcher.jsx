import React, { useState, useEffect } from "react";

function DataFetcher() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("posts");

  useEffect(() => {
    async function fetchPosts() {
      try {
        setIsLoading(true);
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/${categoryFilter}`
        );
        const data = await response.json();
        setPosts(data.slice(0, 10)); // limit to 10 items
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  }, [categoryFilter]);

  return (
    <div style={{ fontFamily: "system-ui, Arial, sans-serif", padding: 20 }}>
      {/* Filter Buttons */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <button
          onClick={() => setCategoryFilter("posts")}
          style={{
            padding: "8px 12px",
            marginRight: 10,
            background: categoryFilter === "posts" ? "#007bff" : "#ddd",
            color: categoryFilter === "posts" ? "#fff" : "#000",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Posts
        </button>

        <button
          onClick={() => setCategoryFilter("comments")}
          style={{
            padding: "8px 12px",
            background: categoryFilter === "comments" ? "#007bff" : "#ddd",
            color: categoryFilter === "comments" ? "#fff" : "#000",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Comments
        </button>
      </div>

      {/* Display */}
      {isLoading ? (
        <p style={{ textAlign: "center" }}>⏳ Loading data...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {posts.map((item) => (
            <li
              key={item.id}
              style={{
                marginBottom: 10,
                background: "#f9f9f9",
                padding: 10,
                borderRadius: 8,
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              }}
            >
              <strong>{item.title || item.name}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DataFetcher;
