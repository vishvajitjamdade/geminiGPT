import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [currentThread, setCurrentThread] = useState(null);

  return (
    <div className="app">
      <Sidebar setCurrentThread={setCurrentThread} />
      <ChatWindow
        messages={messages}
        setMessages={setMessages}
        currentThread={currentThread}
        setCurrentThread={setCurrentThread}
      />
    </div>
  );
}

export default App;