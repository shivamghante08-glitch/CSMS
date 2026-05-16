import { useEffect, useState } from "react";

type Worker = {
  _id: string;
  name: string;
  role: string;
  salary: number;
  status: string;
};

const WorkersTable = () => {

  const [workers, setWorkers] = useState<Worker[]>([]);

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState("");

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");

  const fetchWorkers = () => {

    fetch("http://localhost:5000/api/workers")
      .then((res) => res.json())
      .then((data) => {
        setWorkers(data);
      });

  };

  useEffect(() => {

    fetchWorkers();

  }, []);

  const addWorker = async () => {

    await fetch("http://localhost:5000/api/workers/add", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        role,
        salary,
        status: "Active",
      }),

    });

    setShowForm(false);

    setName("");
    setRole("");
    setSalary("");

    fetchWorkers();

  };

  const updateWorker = async () => {

    await fetch(
      `http://localhost:5000/api/workers/${editingId}`,
      {

        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          role,
          salary,
          status: "Active",
        }),

      }
    );

    setEditingId("");

    setShowForm(false);

    setName("");
    setRole("");
    setSalary("");

    fetchWorkers();

  };

  const deleteWorker = async (id: string) => {

    await fetch(
      `http://localhost:5000/api/workers/${id}`,
      {
        method: "DELETE",
      }
    );

    fetchWorkers();

  };

  const editWorker = (worker: Worker) => {

    setEditingId(worker._id);

    setName(worker.name);
    setRole(worker.role);
    setSalary(worker.salary.toString());

    setShowForm(true);

  };

  const filteredWorkers = workers.filter((worker) =>
    worker.name.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-2xl shadow mt-8 transition-all duration-300">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Workers Management
        </h2>

        <button
          onClick={() => {

            setEditingId("");

            setName("");
            setRole("");
            setSalary("");

            setShowForm(true);

          }}
          className="bg-blue-600 text-white px-5 py-2 rounded-xl"
        >

          Add Worker

        </button>

      </div>

      <input
        type="text"
        placeholder="Search workers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border dark:bg-gray-800 dark:border-gray-700 p-3 rounded-xl mb-6"
      />

      {showForm && (

        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl mb-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="Worker Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border dark:bg-gray-700 dark:border-gray-600 p-3 rounded-xl"
            />

            <input
              type="text"
              placeholder="Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border dark:bg-gray-700 dark:border-gray-600 p-3 rounded-xl"
            />

            <input
              type="number"
              placeholder="Salary"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="border dark:bg-gray-700 dark:border-gray-600 p-3 rounded-xl"
            />

          </div>

          <button
            onClick={
              editingId
                ? updateWorker
                : addWorker
            }
            className="bg-green-600 text-white px-5 py-2 rounded-xl mt-4"
          >

            {editingId
              ? "Update Worker"
              : "Save Worker"}

          </button>

        </div>

      )}

      <table className="w-full">

        <thead>

          <tr className="border-b border-gray-500 text-left">

            <th className="py-3">Name</th>

            <th>Role</th>

            <th>Salary</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {filteredWorkers.map((worker) => (

            <tr
              key={worker._id}
              className="border-b border-gray-700"
            >

              <td className="py-4">
                {worker.name}
              </td>

              <td>
                {worker.role}
              </td>

              <td>
                ₹{worker.salary}
              </td>

              <td>

                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">

                  {worker.status}

                </span>

              </td>

              <td className="flex gap-3 py-3">

                <button
                  onClick={() => editWorker(worker)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded-lg"
                >

                  Edit

                </button>

                <button
                  onClick={() => deleteWorker(worker._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-lg"
                >

                  Delete

                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default WorkersTable;