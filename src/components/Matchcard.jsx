// src/components/Matchcard.jsx
export default function Matchcard({ match }) {
  const team1Name =
    (match.team1 && match.team1.name) ||
    (match.teamInfo && match.teamInfo[0] && match.teamInfo[0].name) ||
    "Team 1";

  const team2Name =
    (match.team2 && match.team2.name) ||
    (match.teamInfo && match.teamInfo[1] && match.teamInfo[1].name) ||
    "Team 2";

  let scoreLine1 = "";
  let scoreLine2 = "";

  if (Array.isArray(match.score) && match.score.length > 0) {
    const s1 = match.score[0];
    if (s1) {
      scoreLine1 = `${s1.inning || team1Name}: ${s1.r}/${s1.w} (${s1.o} ov)`;
    }
    if (match.score.length > 1) {
      const s2 = match.score[1];
      if (s2) {
        scoreLine2 = `${s2.inning || team2Name}: ${s2.r}/${s2.w} (${s2.o} ov)`;
      }
    }
  }

  return (
    <div className="match-card">
      <h2>
        {team1Name} vs {team2Name}
      </h2>
      <p>
        <strong>Match type:</strong> {match.matchType || "N/A"}
      </p>
      <p>
        <strong>Status:</strong> {match.status || "N/A"}
      </p>
      {scoreLine1 && <p>{scoreLine1}</p>}
      {scoreLine2 && <p>{scoreLine2}</p>}
    </div>
  );
}

