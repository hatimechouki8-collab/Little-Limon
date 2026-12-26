import React from "react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <h1 className="logo">Little Lemon</h1>
        <nav aria-label="Main navigation">
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#booking">Reserve a Table</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}