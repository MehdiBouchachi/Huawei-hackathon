import { useState, useEffect } from "react";
import { useAreas } from "../areas/useAreas";
import { useRealtimeFire } from "./useRealtimeFire";

function AreasRealtime() {
  const { areas, isLoading } = useAreas();
  const [areasState, setAreasState] = useState([]);

  useEffect(() => {
    if (areas) setAreasState(areas);
  }, [areas]);

  useRealtimeFire(setAreasState);

  if (isLoading) return <p>Loading areas...</p>;

  return (
    <div>
      <h2>🔥 Fire Monitoring</h2>

      {areasState.map((area) => (
        <div key={area.id}>
          <h3>{area.name}</h3>

          <p>Status: {area.prediction?.status || "SAFE"}</p>

          <p>Temp: {area.prediction?.temperature ?? "-"}</p>

          <p>Humidity: {area.prediction?.humidity ?? "-"}</p>
        </div>
      ))}
    </div>
  );
}

export default AreasRealtime;
