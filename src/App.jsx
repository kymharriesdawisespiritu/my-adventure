import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [contentType, setContentType] = useState("");

  const apiData = {
    biography:
      "Jose Protacio Rizal Mercado y Alonzo Realonda (1861–1896) was a Filipino nationalist, writer, and revolutionary. He advocated for peaceful reform during the Spanish colonization of the Philippines and is considered a national hero.",
    achievements: [
      "Author of Noli Me Tangere and El Filibusterismo",
      "Promoted education and civic reforms",
      "Spoke 22 languages",
      "Executed for his advocacy against Spanish oppression",
    ],
    quotes: [
      "The youth is the hope of our future.",
      "He who does not know how to look back at where he came from will never get to his destination.",
      "It is a useless life that is not consecrated to a great ideal.",
      "There can be no tyrants where there are no slaves.",
      "I die without seeing the dawn brighten over my native land.",
    ],
  };

  const renderContent = () => {
    if (contentType === "biography") return <p>{apiData.biography}</p>;
    if (contentType === "achievements")
      return (
        <ul>
          {apiData.achievements.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    if (contentType === "quote") {
      const i = Math.floor(Math.random() * apiData.quotes.length);
      return <p className="fst-italic text-success">{apiData.quotes[i]}</p>;
    }
    return <p>Pumili ng menu para makita ang impormasyon.</p>;
  };

  return (
    <>
      {/* Header */}
      <Header onSelect={setContentType} />

      {/* Main layout */}
      <div className="container-fluid">
        <div className="row" style={{ minHeight: "calc(100vh - 56px - 60px)" }}>
          
          {/* Desktop sidebar */}
          <div className="col-md-3 d-none d-md-block border-end bg-light p-3" style={{ position: "fixed", height: "100vh" }}>
            <h5>Menu</h5>
            <div className="fw-bold mb-2" style={{ cursor: "pointer" }} onClick={() => setContentType("biography")}>
              Biography
            </div>
            <div className="fw-bold mb-2" style={{ cursor: "pointer" }} onClick={() => setContentType("achievements")}>
              Achievements
            </div>
            <div className="fw-bold mb-2" style={{ cursor: "pointer" }} onClick={() => setContentType("quote")}>
              Random Quote
            </div>
          </div>

          {/* Content */}
          <div className="col-12 col-md-9 offset-md-3 p-4">
            {renderContent()}
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
