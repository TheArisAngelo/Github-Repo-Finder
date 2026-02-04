import React, { useState, useEffect } from "react";
import axios from "axios";
import Repository from "./Repository";
import Loading from "./Loading";
import "./App.css";

function App() {
  const [language, setLanguage] = useState("JavaScript");
  const [repo, setRepo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const languages = ["JavaScript", "Python", "Java", "Ruby", "Go"];

  const fetchRepository = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `https://api.github.com/search/repositories?q=language:${language}&sort=stars&order=desc`,
      );
      const randomRepo =
        response.data.items[
          Math.floor(Math.random() * response.data.items.length)
        ];
      setRepo(randomRepo);
    } catch (err) {
      setError("Failed to fetch repositories");
    } finally {
      setLoading(false);
    }
  };

  // Fetch a random repository on component mount
  useEffect(() => {
    fetchRepository();
  }, [language]);

  return (
    <div className="App">
      <h1> Github Repository Finder </h1>

      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>

      {loading ? (
        <Loading />
      ) : error ? (
        <p>{error}</p>
      ) : repo ? (
        <>
          <Repository repo={repo} />
          <button onClick={fetchRepository}>Refresh</button>
        </>
      ) : (
        <p>No repository found.</p>
      )}
    </div>
  );
}

export default App;
