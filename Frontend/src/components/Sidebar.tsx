const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5">

      <h1 className="text-2xl font-bold mb-10">
        CSMS
      </h1>

      <ul className="space-y-5">
        <li>Dashboard</li>
        <li>Employees</li>
        <li>Projects</li>
        <li>Inventory</li>
      </ul>

    </div>
  );
};

export default Sidebar;