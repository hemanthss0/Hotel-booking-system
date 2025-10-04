import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const rooms = [
  { type: "Single Room", image: "single.jpg" },
  { type: "Double Room", image: "double.jpg" },
  { type: "Suite", image: "suite.jpg" }
];

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to Our Hotel</h1>
      <p>Select a room and book easily!</p>
      <div className="rooms">
        {rooms.map((room, index) => (
          <div key={index} className="room-card">
            <img src={require(`./images/${room.image}`)} alt={room.type} />
            <h3>{room.type}</h3>
            <Link to="/booking">
              <button>Book Now</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
