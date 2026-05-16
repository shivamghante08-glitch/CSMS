import { useEffect, useState } from "react";

type Attendance = {
  _id: string;
  workerName: string;
  status: string;
};

const AttendanceTable = () => {

  const [records, setRecords] = useState<Attendance[]>([]);

  const [workerName, setWorkerName] = useState("");

  const [status, setStatus] = useState("");

  const fetchRecords = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/attendance"
      );

      const data = await response.json();

      setRecords(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchRecords();

  }, []);

  const addAttendance = async () => {

    try {

      await fetch(
        "http://localhost:5000/api/attendance/add",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            workerName,
            status,
          }),

        }
      );

      setWorkerName("");

      setStatus("");

      fetchRecords();

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-2xl shadow mt-8">

      <h2 className="text-2xl font-bold mb-6">

        Attendance Management

      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

        <input
          type="text"
          placeholder="Worker Name"
          value={workerName}
          onChange={(e) =>
            setWorkerName(e.target.value)
          }
          className="border p-3 rounded-xl dark:bg-gray-800"
        />

        <input
          type="text"
          placeholder="Present / Absent"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
          className="border p-3 rounded-xl dark:bg-gray-800"
        />

      </div>

      <button
        onClick={addAttendance}
        className="bg-blue-600 text-white px-5 py-2 rounded-xl mb-6"
      >

        Add Attendance

      </button>

      <table className="w-full">

        <thead>

          <tr className="border-b text-left">

            <th className="py-3">
              Worker Name
            </th>

            <th>
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          {records.map((record) => (

            <tr
              key={record._id}
              className="border-b"
            >

              <td className="py-4">
                {record.workerName}
              </td>

              <td>

                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">

                  {record.status}

                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default AttendanceTable;
