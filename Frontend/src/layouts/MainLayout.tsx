import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";

import WorkersTable from "../components/WorkersTable";
import ProjectsTable from "../components/ProjectsTable";
import InventoryTable from "../components/InventoryTable";
import AttendanceTable from "../components/AttendanceTable";
import TaskTable from "../components/TaskTable";

import AnalyticsChart from "../components/AnalyticsChart";

const MainLayout = () => {

  const [stats, setStats] = useState({
    totalWorkers: 0,
    projects: 0,
    inventory: 0,
    safetyReports: 0,
  });

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {

    fetch("http://localhost:5000/api/dashboard/stats")
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
      });

  }, []);

  return (
    <div className={darkMode ? "dark" : ""}>

      <div className="flex">

        <Sidebar />

        <div className="flex-1 bg-gray-100 dark:bg-gray-800 min-h-screen transition-all duration-300">

          <Navbar darkMode={darkMode} />

          <div className="p-6">

            <div className="flex justify-between items-center mb-8">

              <h1 className="text-4xl font-bold dark:text-white">
                Dashboard Overview
              </h1>

              <button
                onClick={() =>
                  setDarkMode(!darkMode)
                }
                className="bg-black text-white dark:bg-white dark:text-black px-5 py-2 rounded-xl shadow-lg"
              >

                {darkMode
                  ? "Light Mode"
                  : "Dark Mode"}

              </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

              <DashboardCard
                title="Total Workers"
                value={stats.totalWorkers.toString()}
              />

              <DashboardCard
                title="Projects"
                value={stats.projects.toString()}
              />

              <DashboardCard
                title="Inventory"
                value={stats.inventory.toString()}
              />

              <DashboardCard
                title="Safety Reports"
                value={stats.safetyReports.toString()}
              />

            </div>

            <AnalyticsChart />

            <WorkersTable />

            <ProjectsTable />

            <InventoryTable />

            <AttendanceTable />

          </div>

        </div>

      </div>

    </div>
  );
};

export default MainLayout;