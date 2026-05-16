import DashboardCard from "../components/DashboardCard";

const Dashboard = () => {
  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <DashboardCard
          title="Total Workers"
          value="120"
        />

        <DashboardCard
          title="Active Projects"
          value="8"
        />

        <DashboardCard
          title="Inventory Items"
          value="560"
        />

        <DashboardCard
          title="Safety Reports"
          value="14"
        />

      </div>

    </div>
  );
};



export default Dashboard;