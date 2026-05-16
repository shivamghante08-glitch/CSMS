import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Workers",
    value: 25,
  },
  {
    name: "Projects",
    value: 10,
  },
  {
    name: "Inventory",
    value: 40,
  },
  {
    name: "Reports",
    value: 15,
  },
];

const AnalyticsChart = () => {

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-2xl shadow mt-8">

      <h2 className="text-2xl font-bold mb-6">

        System Analytics

      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <BarChart data={data}>

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="value"
            fill="#2563eb"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
};

export default AnalyticsChart;