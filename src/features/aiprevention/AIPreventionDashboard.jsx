import { useEffect, useState } from "react";
import { getAIPrevention } from "../../services/apiAIPrevention";
import { useRealtimeAIPrevention } from "./useRealtimeAIPrevention";

function AIPreventionDashboard() {
  const [initialData, setInitialData] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await getAIPrevention();
      setInitialData(data);
    }

    load();
  }, []);

  const data = useRealtimeAIPrevention(initialData);

  return (
    <div>
      <h2>🔥 AI Fire Monitoring</h2>

      <table>
        <thead>
          <tr>
            <th>MAC</th>
            <th>Temp</th>
            <th>Humidity</th>
            <th>Status</th>
            <th>Confidence</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              <td>{row.mac_address}</td>
              <td>{row.temperature}</td>
              <td>{row.humidity}</td>
              <td>{row.status}</td>
              <td>{row.confidence}</td>
              <td>{new Date(row.timestamp).toLocaleTimeString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AIPreventionDashboard;
