import React from "react";
import "./../Styles/About.css";

const About = () => {
  return (
    <div className="about">
      <h1>About Our Book Library</h1>
      <p className="hero">
        Welcome to the Book Library System! Discover, manage, and enjoy books across 
        multiple categories like Fiction, Non-Fiction, Technology, Education, and Novels.
      </p>

      <div className="features">
        <div className="card">
          <h2>Our Mission</h2>
          <p>
            To provide easy access to a wide variety of books, helping readers of all 
            ages expand their knowledge and enjoy literature.
          </p>
        </div>

        <div className="card">
          <h2>Key Features</h2>
          <ul>
            <li>Browse books by category</li>
            <li>View detailed book information</li>
            <li>Add new books to the library</li>
            <li>Search and filter books easily</li>
            <li>User-friendly interface</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
