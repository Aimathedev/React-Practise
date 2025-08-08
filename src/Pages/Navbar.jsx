import React from "react";

export default function Navbar(i) {
  return (
    <div>
      <header>
        <nav>
          <h1>{i.logo}</h1>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/">About</a>
            </li>
            <li>
              <a href="/">Contact</a>
            </li>
            <li>
              <a href="/">Team</a>
            </li>
            <li>
              <a href="/">Services</a>
            </li>
          </ul>
        </nav>
      </header>
    </div>
  );
}
