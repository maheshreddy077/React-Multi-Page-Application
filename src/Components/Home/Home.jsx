import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="Home-container">
      <div className="home">
        <h1>
          Hello My name is <span>Mahesh reddy</span>
        </h1>
        <p>
          This is Mahesh Reddy CSE Graduate | Java | J2EE | SQL | React.js |
          HTML | CSS | JavaScript | Open to Software Development Opportunities
        </p>
        <button>Contact Me</button>
      </div>
      <div className="img">
        <img src="https://plus.unsplash.com/premium_photo-1664304310991-b43610000fc2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
      </div>
    </div>
  );
};

export default Home;
