import { useState, useEffect } from "react";
import SearchFormInput from "./components/SearchForm/searchFormInput";
import UserCard from "./components/UserCard/userCard";
import SavedUsers from "./components/SavedUsers/SavedUsers";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

export default function App() {
  const [userData, setUserData] = useState(null);
  const [message, setMessage] = useState("");
  const [savedUsers, setSavedUsers] = useState(() => {
    try {
      const saved = localStorage.getItem("savedUsers");
      return JSON.parse(saved) || [];
    } catch {
      return [];
    }
  });

  // Записуємо в localStorage при кожній зміні savedUsers
  useEffect(() => {
    localStorage.setItem("savedUsers", JSON.stringify(savedUsers));
  }, [savedUsers]);

  // додавання в масив
  function handleSave(user) {
    setSavedUsers((prev) => {
      const alreadySaved = prev.some((u) => u.id === user.id);
      if (alreadySaved) {
        setMessage("❗ This profile has already been added.");
        setTimeout(() => {
          setMessage("");
        }, 3000);
        return prev;
      }
      if (prev.length >= 5) {
        alert("max quantity of saved users - 5");
        return prev;
      }
      return [...prev, user];
    });
    setUserData(null);
  }

  // видалення з масиву
  function handleRemove(userId) {
    console.log("handleRemove");
    setSavedUsers((prev) => prev.filter((user) => user.id !== userId));
  }

  return (
    <div id="root">
      <Header />
      <main className="main">
        <SearchFormInput onSearch={setUserData} />
        {message && <div className="message error">{message}</div>}
        <UserCard userData={userData} onSave={handleSave} message={message} />
        <SavedUsers savedUsers={savedUsers} onRemove={handleRemove} />
      </main>
      <Footer />
    </div>
  );
}
