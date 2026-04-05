
import { useEffect, useState, useRef } from "react";
import SockJS from "sockjs-client";
import { Stomp } from "@stomp/stompjs";
import JoinScreen from "./components/JoinScreen";
function App() {
  const [stompClient, setStompClient] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  
  const [username, setUsername] = useState("");
  const [isJoined, setIsJoined] = useState(false);

  const chatEndRef = useRef(null);
  const hasConnected = useRef(false);


  useEffect(() => {
  if (stompClient && isJoined) {
    stompClient.send(
      "/app/sendMessage",
      {},
      JSON.stringify({
        sender: username,
        type: "JOIN",
      })
    );
  }
}, [stompClient, isJoined]);

  useEffect(() => {
     if (hasConnected.current) return; 
  hasConnected.current = true;

  
    const socket = new SockJS("http://localhost:8080/chat");
    const client = Stomp.over(socket);

    client.connect({}, () => {
      console.log("Connected");

      client.subscribe("/topic/messages", (msg) => {
        const message = JSON.parse(msg.body);
        setMessages((prev) => [...prev, message]);
      });
    });

    setStompClient(client);

     return () => {
      if (client && username) {
    client.send(
      "/app/sendMessage",
      {},
      JSON.stringify({
        sender: username,
        type: "LEAVE",
      })
    );
  }
    if (client) client.disconnect();
  };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (stompClient && input.trim() !== "") {
      stompClient.send(
        "/app/sendMessage",
        {},
        JSON.stringify({
          sender: username,
          content: input,
        })
      );
      setInput("");
    }
  };

  if(!isJoined){
    return(
      <JoinScreen
        onJoin={(name)=>{setUsername(name);
        setIsJoined(true);}}
      />
    );
  }

  

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={{ fontWeight: "bold" }}>💬 Chat App</div>
        <div style={{ fontSize: "12px", opacity: 0.8 }}>
          {username}
        </div>
      </div>

      <div style={styles.chatBox}>
        {messages.map((msg, index) => {
  if (msg.type === "JOIN" || msg.type === "LEAVE") {
    return (
      <div key={index} style={styles.systemMsg}>
        {msg.content}
      </div>
    );
  }

  const isMe = msg.sender === username;

  return (
    <div
      key={index}
      style={{
        ...styles.messageRow,
        justifyContent: isMe ? "flex-end" : "flex-start",
      }}
    >
      {!isMe && (
        <div style={styles.avatar}>
          {msg.sender[0].toUpperCase()}
        </div>
      )}

      <div
        style={{
          ...styles.bubble,
          backgroundColor: isMe ? "#dcf8c6" : "#fff",
          borderTopRightRadius: isMe ? 0 : 12,
          borderTopLeftRadius: isMe ? 12 : 0,
        }}
      >
        {!isMe && (
          <div style={styles.sender}>{msg.sender}</div>
        )}

        <div>{msg.content}</div>

        <div style={styles.time}>{msg.time}</div>
      </div>
    </div>
  );
})}
        <div ref={chatEndRef}></div>
      </div>

      <div style={styles.inputArea}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button style={styles.button} onClick={sendMessage}>
          ➤
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    backgroundColor: "#e5ddd5",
    fontFamily: "Segoe UI, sans-serif",
  },

  header: {
    padding: "10px 15px",
    backgroundColor: "#075e54",
    color: "white",
    display: "flex",
    flexDirection: "column",
    position: "sticky",
    top: 0,
    zIndex: 10,
    boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
  },

  chatBox: {
    flex: 1,
    padding: "10px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  messageRow: {
    display: "flex",
    alignItems: "flex-end",
    gap: "6px",
  },

  avatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: "#ccc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: "bold",
  },

  bubble: {
    padding: "8px 12px",
    borderRadius: "12px",
    maxWidth: "65%",
    fontSize: "14px",
    boxShadow: "0 1px 1px rgba(0,0,0,0.2)",
    position: "relative",
  },

  sender: {
    fontSize: "11px",
    fontWeight: "bold",
    marginBottom: "2px",
    color: "#555",
  },

  time: {
    fontSize: "9px",
    color: "gray",
    textAlign: "right",
    marginTop: "4px",
  },

  systemMsg: {
    textAlign: "center",
    fontSize: "11px",
    color: "#666",
    margin: "8px 0",
    fontStyle: "italic",
  },

  inputArea: {
    display: "flex",
    padding: "8px",
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    gap: "8px",
  },

  input: {
    flex: 1,
    padding: "10px 15px",
    borderRadius: "25px",
    border: "none",
    outline: "none",
    fontSize: "14px",
  },

  button: {
    width: "40px",
    height: "40px",
    backgroundColor: "#25d366",
    color: "white",
    border: "none",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
  },
};


export default App;