import { useState, useEffect } from "react";
import SearchFormInput from "./components/SearchForm/searchFormInput";
import UserCard from "./components/UserCard/userCard";
import SavedUsers from "./components/SavedUsers/SavedUsers";

export default function App() {
  const [userData, setUserData] = useState(null);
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
      if (alreadySaved) return prev;
      return [...prev, user];
    });
  }

  // видалення з масиву
  function handleRemove(userId) {
    setSavedUsers((prev) => prev.filter((user) => user.id !== userId));
  }

  return (
    <div>
      <SearchFormInput onSearch={setUserData} />
      <UserCard userData={userData} onSave={handleSave} />
      <SavedUsers savedUsers={savedUsers} onRemove={handleRemove} />
    </div>
  );
}
