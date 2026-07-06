import { useState } from "react";
import { fetchUser } from "../Api/github";

export default function SearchFormInput({ onSearch }) {
  //стан
  const [NameValue, setNameValue] = useState("");
  // стан для помилки
  const [error, setError] = useState(null);
  // стан для loading...
  const [isLoading, setIsLoading] = useState(false);
  //обробники подій
  const handleChange = (event) => {
    setNameValue(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchUser(NameValue);
      onSearch(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  //JSX return
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={NameValue} onChange={handleChange} />
      <button type="submit">Search</button>
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
    </form>
  );
}
