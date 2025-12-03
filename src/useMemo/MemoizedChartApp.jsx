import React,{useState,useMemo}from 'react'
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from "recharts";

const MemoizedChartApp = () => {
    const rawData = [
  { month: "Jan", north: 400, south: 240, east: 120, west: 300 },
  { month: "Feb", north: 300, south: 139, east: 220, west: 200 },
  { month: "Mar", north: 200, south: 980, east: 320, west: 278 },
  { month: "Apr", north: 278, south: 390, east: 200, west: 189 },
  { month: "May", north: 189, south: 480, east: 218, west: 239 },
  { month: "Jun", north: 239, south: 380, east: 250, west: 349 }
];
     const [region, setRegion] = useState("north");
  const [minValue, setMinValue] = useState(0);

  // ✅ Memoize dataset transformation
  const filteredData = useMemo(() => {
    console.log("Transforming dataset...");

    // 1. Pick selected region
    const selectedRegionData = rawData.map((d) => ({
      month: d.month,
      value: d[region]
    }));

    // 2. Apply filter
    return selectedRegionData.filter((d) => d.value >= minValue);
  }, [region, minValue]);
  return (
    <>
      <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>Sales Chart with Memoized Transformations</h2>

      {/* Controls */}
      <div style={{ marginBottom: 20 }}>
        <label>
          Select region:
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            style={{ marginLeft: 8 }}
          >
            <option value="north">North</option>
            <option value="south">South</option>
            <option value="east">East</option>
            <option value="west">West</option>
          </select>
        </label>

        <label style={{ marginLeft: 20 }}>
          Min sales value:
          <input
            type="number"
            value={minValue}
            onChange={(e) => setMinValue(Number(e.target.value))}
            style={{ marginLeft: 8 }}
          />
        </label>
      </div>

      {/* Chart */}
      <LineChart
        width={600}
        height={300}
        data={filteredData}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <Line type="monotone" dataKey="value" stroke="#8884d8" />
        <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
      </LineChart>
    </div>
    </>
  )
}

export default MemoizedChartApp
