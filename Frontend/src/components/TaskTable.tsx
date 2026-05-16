import { useEffect, useState } from "react";

type Task = {
  _id: string;
  title: string;
  assignedTo: string;
  status: string;
};

const TaskTable = () => {

  const [tasks, setTasks] = useState<Task[]>([]);

  const [title, setTitle] = useState("");

  const [assignedTo, setAssignedTo] = useState("");

  const [status, setStatus] = useState("");

  const fetchTasks = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/tasks"
      );

      const data = await response.json();

      setTasks(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchTasks();

  }, []);

  const addTask = async () => {

    try {

      await fetch(
        "http://localhost:5000/api/tasks/add",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            title,
            assignedTo,
            status,
          }),

        }
      );

      setTitle("");

      setAssignedTo("");

      setStatus("");

      fetchTasks();

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-2xl shadow mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Task Management
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="border p-3 rounded-xl dark:bg-gray-800"
        />

        <input
          type="text"
          placeholder="Assigned To"
          value={assignedTo}
          onChange={(e) =>
            setAssignedTo(e.target.value)
          }
          className="border p-3 rounded-xl dark:bg-gray-800"
        />

        <input
          type="text"
          placeholder="Pending / Completed"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
          className="border p-3 rounded-xl dark:bg-gray-800"
        />

      </div>

      <button
        onClick={addTask}
        className="bg-purple-600 text-white px-5 py-2 rounded-xl mb-6"
      >

        Add Task

      </button>

      <table className="w-full">

        <thead>

          <tr className="border-b text-left">

            <th className="py-3">
              Task
            </th>

            <th>
              Assigned To
            </th>

            <th>
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          {tasks.map((task) => (

            <tr
              key={task._id}
              className="border-b"
            >

              <td className="py-4">
                {task.title}
              </td>

              <td>
                {task.assignedTo}
              </td>

              <td>

                <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm">

                  {task.status}

                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default TaskTable;