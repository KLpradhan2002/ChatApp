import React, { useState } from "react";

function JoinScreen({ onJoin }) {
  const [name, setName] = useState("");

  return (
    <div style={styles.container}>
      <h2>Enter your name</h2>
      <input
        style={styles.input}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name..."
      />
      <button
        style={styles.button}
        onClick={() => {
          if (name.trim() !== "") {
            onJoin(name);
          }
        }}
      >
        Join Chat
      </button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    gap: "10px",
    backgroundColor: "#ece5dd",
  },
  input: {
    padding: "10px",
    borderRadius: "20px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#075e54",
    color: "white",
    border: "none",
    borderRadius: "20px",
  },
};

export default JoinScreen;