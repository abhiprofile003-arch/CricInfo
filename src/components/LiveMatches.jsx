// src/components/LiveMatches.jsx
import { useEffect, useState } from "react";
import Matchcard from "./Matchcard";

const API_KEY = import.meta.env.VITE_CRICAPI_KEY;
const API_URL = `https://api.cricapi.com/v1/currentMatches?apikey=${API_KEY}&offset=0`;


export default function LiveMatches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMatches() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(API_URL);

        if (!res.ok) {
          throw new Error("HTTP error " + res.status);
        }

        const json = await res.json();

        if (json.status !== "success") {
          throw new Error("API error: " + json.status);
        }

        const allMatches = json.data || [];

        // ✅ now we keep ALL matches, no India filter
        setMatches(allMatches);
      } catch (err) {
        console.error(err);
        setError("Failed to load live scores. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchMatches();
  }, []);

  if (loading) {
    return <div className="live-matches">Loading live matches...</div>;
  }

  if (error) {
    return <div className="live-matches error">{error}</div>;
  }

  if (!matches.length) {
    return (
      <div className="live-matches">
        No current matches available right now.
      </div>
    );
  }

  return (
    <div className="live-matches">
      {matches.map((match) => (
        <Matchcard
          key={match.id || match.unique_id || match.matchId}
          match={match}
        />
      ))}
    </div>
  );
}

