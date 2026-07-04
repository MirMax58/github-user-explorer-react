import { useState } from "react";
import SearchFormInput from "./components/SearchForm/searchFormInput";
import UserCard from "./components/UserCard/userCard";

export default function App() {
  const [userData, setUserData] = useState(null);
  return (
    <div>
      <SearchFormInput onSearch={setUserData} />
      <UserCard userData={userData} />
    </div>
  );
}
