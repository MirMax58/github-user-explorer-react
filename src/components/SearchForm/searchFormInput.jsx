import { useState } from "react";
import { fetchUser } from "../Api/github";

export default function SearchFormInput({ onSearch }) {
  //стан
  const [NameValue, setNameValue] = useState("");
  //обробники подій
  const handleChange = (event) => {
    setNameValue(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const data = await fetchUser(NameValue);
      onSearch(data);
    } catch (error) {
      console.log(error.message);
    }
  };
  //JSX return
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={NameValue} onChange={handleChange} />
      <button type="submit">Search</button>
    </form>
  );
}
