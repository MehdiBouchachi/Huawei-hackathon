import styled from "styled-components";
import {
  HiOutlineFire,
  HiOutlineCloud,
  HiOutlineEye,
  HiOutlineBolt,
} from "react-icons/hi2";

import {
  AreaChart,
  Area,
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import Stat from "../features/dashboard/Stat";
import DashboardBox from "../features/dashboard/DashboardBox";

/* ------------------------------------------------ */
/* FAKE DATA (replace later with realtime supabase) */
/* ------------------------------------------------ */

const sensors = [
  {
    mac: "A4:CF:12:98:AB:44",
    temperature: 33,
    humidity: 18,
    gas: 120,
    status: "FIRE_CRITICAL",
  },
  {
    mac: "A4:CF:12:98:AB:55",
    temperature: 27,
    humidity: 31,
    gas: 88,
    status: "MONITOR",
  },
  {
    mac: "A4:CF:12:98:AB:66",
    temperature: 19,
    humidity: 52,
    gas: 60,
    status: "SAFE",
  },
  {
    mac: "A4:CF:12:98:AB:77",
    temperature: 30,
    humidity: 22,
    gas: 111,
    status: "MONITOR",
  },
];

/* ------------------------------------------------ */
/* GRID LAYOUT (same style as your dashboard) */
/* ------------------------------------------------ */

const Layout = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2.4rem;

  grid-auto-rows: min-content;
`;

/* ------------------------------------------------ */
/* STATS CALCULATION */
/* ------------------------------------------------ */

const totalSensors = sensors.length;
const fires = sensors.filter((s) => s.status === "FIRE_CRITICAL").length;

const avgTemp =
  sensors.reduce((acc, s) => acc + s.temperature, 0) / sensors.length;

const avgHumidity =
  sensors.reduce((acc, s) => acc + s.humidity, 0) / sensors.length;

/* ------------------------------------------------ */
/* CHART DATA */
/* ------------------------------------------------ */

const temperatureChart = sensors.map((s) => ({
  name: s.mac.slice(-2),
  temperature: s.temperature,
}));

const humidityChart = sensors.map((s) => ({
  name: s.mac.slice(-2),
  humidity: s.humidity,
}));

const statusData = [
  {
    name: "Safe",
    value: sensors.filter((s) => s.status === "SAFE").length,
  },
  {
    name: "Monitor",
    value: sensors.filter((s) => s.status === "MONITOR").length,
  },
  {
    name: "Fire",
    value: sensors.filter((s) => s.status === "FIRE_CRITICAL").length,
  },
];

const COLORS = ["#22c55e", "#facc15", "#ef4444"];

/* ------------------------------------------------ */
/* DASHBOARD */
/* ------------------------------------------------ */

function FireDashboard() {
  return (
    <Layout>
      {/* ------------------ STATS ------------------ */}

      <Stat
        title="Sensors"
        value={totalSensors}
        icon={<HiOutlineEye />}
        color="blue"
      />

      <Stat
        title="Fire Alerts"
        value={fires}
        icon={<HiOutlineFire />}
        color="red"
      />

      <Stat
        title="Avg Temp"
        value={`${avgTemp.toFixed(1)}°C`}
        icon={<HiOutlineBolt />}
        color="yellow"
      />

      <Stat
        title="Avg Humidity"
        value={`${avgHumidity.toFixed(1)}%`}
        icon={<HiOutlineCloud />}
        color="indigo"
      />

      {/* ------------------ TEMP CHART ------------------ */}

      <DashboardBox style={{ gridColumn: "1 / span 2" }}>
        <h2>Temperature by Sensor</h2>

        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={temperatureChart}>
            <CartesianGrid strokeDasharray="4" />

            <XAxis dataKey="name" />
            <YAxis />

            <Tooltip />

            <Area
              dataKey="temperature"
              stroke="#ef4444"
              fill="#fecaca"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </DashboardBox>

      {/* ------------------ HUMIDITY CHART ------------------ */}

      <DashboardBox style={{ gridColumn: "3 / span 2" }}>
        <h2>Humidity by Sensor</h2>

        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={humidityChart}>
            <CartesianGrid strokeDasharray="4" />

            <XAxis dataKey="name" />
            <YAxis />

            <Tooltip />

            <Area
              dataKey="humidity"
              stroke="#3b82f6"
              fill="#bfdbfe"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </DashboardBox>

      {/* ------------------ STATUS PIE ------------------ */}

      <DashboardBox style={{ gridColumn: "1 / span 4" }}>
        <h2>Fire Risk Distribution</h2>

        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={statusData}
              dataKey="value"
              outerRadius={90}
              innerRadius={60}
              paddingAngle={3}
            >
              {statusData.map((entry, index) => (
                <Cell fill={COLORS[index]} key={index} />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </DashboardBox>
    </Layout>
  );
}

export default FireDashboard;
