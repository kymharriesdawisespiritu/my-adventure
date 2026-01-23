// App.js
import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [contentType, setContentType] = useState(""); // type of content to display

  // Simulated API data
  const apiData = {
    biography: "Jose Protacio Rizal Mercado y Alonzo Realonda (1861–1896) was a Filipino nationalist, writer, and revolutionary. He advocated for peaceful reform during the Spanish colonization of the Philippines and is considered a national hero.",
    achievements: [
      "Author of the novels Noli Me Tangere and El Filibusterismo",
      "Promoted education and civic reforms",
      "Spoke 22 languages",
      "Executed for his advocacy against Spanish oppression"
    ],
    quotes: [
      "The youth is the hope of our future.",
      "He who does not know how to look back at where he came from will never get to his destination.",
      "It is a useless life that is not consecrated to a great ideal.",
      "There can be no tyrants where there are no slaves.",
      "I die without seeing the dawn brighten over my native land. You, who will see it, welcome it for me!"
    ]
  };

  // Render content based on type
  const renderContent = () => {
    if(contentType === "biography") {
      return <p>{apiData.biography}</p>;
    }
    if(contentType === "achievements") {
      return <ul>{apiData.achievements.map((item, index) => <li key={index}>{item}</li>)}</ul>;
    }
    if(contentType === "quote") {
      const randomIndex = Math.floor(Math.random() * apiData.quotes.length);
      return <p style={{ fontStyle: 'italic', color: '#16a085' }}>{apiData.quotes[randomIndex]}</p>;
    }
    return <p>Click a menu item to see content about Jose Rizal.</p>;
  };

  return (
    <div className="d-flex" style={{ height: "100vh" }}>
      {/* Left Panel */}
      <div style={{
        width: "21%",
        border: "2px solid #2c3e50",
        padding: "1rem",
        backgroundColor: "#ecf0f1",
        boxSizing: "border-box"
      }}>
        <h4>Menu</h4>
        <div className="mb-3" style={{ cursor: "pointer", fontWeight: "bold" }} onClick={() => setContentType("biography")}>Biography</div>
        <div className="mb-3" style={{ cursor: "pointer", fontWeight: "bold" }} onClick={() => setContentType("achievements")}>Achievements</div>
        <div className="mb-3" style={{ cursor: "pointer", fontWeight: "bold" }} onClick={() => setContentType("quote")}>Random Quote</div>
      </div>

      {/* Right Panel */}
      <div style={{
        width: "79%",
        border: "2px solid #16a085",
        padding: "1rem",
        backgroundColor: "#ffffff",
        boxSizing: "border-box",
        overflowY: "auto"
      }}>
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
