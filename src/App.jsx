import { useState, useEffect } from "react";
import SearchFormInput from "./components/SearchForm/searchFormInput";
import UserCard from "./components/UserCard/userCard";

export default function App() {
  const [userData, setUserData] = useState(null);
  const [savedUsers, setSavedUsers] = useState([]);

  // Читаємо з localStorage при завантаженні
  useEffect(() => {
    const saved = localStorage.getItem("savedUsers");
    const parsed = JSON.parse(saved) || [];
    setSavedUsers(parsed);
  }, []);

  // Записуємо в localStorage при кожній зміні savedUsers
  useEffect(() => {
    console.log("записуємо дані", savedUsers);
    localStorage.setItem("savedUsers", JSON.stringify(savedUsers));
  }, [savedUsers]);

  function handleSave(user) {
    console.log("викликано", user);
    setSavedUsers((prev) => [...prev, user]);
  }

  return (
    <div>
      <SearchFormInput onSearch={setUserData} />
      <UserCard userData={userData} onSave={handleSave} />
    </div>
  );
}
