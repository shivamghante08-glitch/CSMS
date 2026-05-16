import { useEffect, useState } from "react";

type Project = {
  _id: string;
  title: string;
  location: string;
  budget: number;
  status: string;
};

const ProjectsTable = () => {

  const [projects, setProjects] = useState<Project[]>([]);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");

  const fetchProjects = () => {

    fetch("http://localhost:5000/api/projects")
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
      });

  };

  useEffect(() => {

    fetchProjects();

  }, []);

  const addProject = async () => {

    await fetch(
      "http://localhost:5000/api/projects/add",
      {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title,
          location,
          budget,
          status: "Ongoing",
        }),

      }
    );

    setTitle("");
    setLocation("");
    setBudget("");

    fetchProjects();

  };

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-2xl shadow mt-8">

      <h2 className="text-2xl font-bold mb-6">

        Projects Management

      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

        <input
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border dark:bg-gray-800 p-3 rounded-xl"
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border dark:bg-gray-800 p-3 rounded-xl"
        />

        <input
          type="number"
          placeholder="Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="border dark:bg-gray-800 p-3 rounded-xl"
        />

      </div>

      <button
        onClick={addProject}
        className="bg-blue-600 text-white px-5 py-2 rounded-xl mb-6"
      >

        Add Project

      </button>

      <table className="w-full">

        <thead>

          <tr className="border-b text-left">

            <th className="py-3">Title</th>

            <th>Location</th>

            <th>Budget</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {projects.map((project) => (

            <tr
              key={project._id}
              className="border-b"
            >

              <td className="py-4">
                {project.title}
              </td>

              <td>
                {project.location}
              </td>

              <td>
                ₹{project.budget}
              </td>

              <td>

                <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">

                  {project.status}

                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default ProjectsTable;