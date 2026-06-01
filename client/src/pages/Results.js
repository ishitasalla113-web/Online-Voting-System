import { useEffect, useState } from "react";
import API from "../api";

function Results() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/election/live").then((res) => setData(res.data));
  }, []);

  return (
    <div>
      {data.map((e) => {
        const sorted = [...e.candidates].sort((a, b) => b.votes - a.votes);
        const winner = sorted[0];

        return (
          <div key={e._id}>
            <h3>{e.title}</h3>
            <p>Winner: {winner?.name}</p>

            {sorted.map((c, i) => (
              <p key={i}>
                {c.name} - {c.votes}
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export default Results;