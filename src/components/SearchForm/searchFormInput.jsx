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
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="input-group search-form__group">
        <input
          type="text"
          className="form-control"
          placeholder="Enter GitHub username..."
          onChange={handleChange}
        />

        <button className="btn btn-success" type="submit" disabled={isLoading}>
          {isLoading ? "Loading..." : "Search"}
        </button>
      </div>

      {error && <p className="search-form__error">{error}</p>}
    </form>
  );
}
