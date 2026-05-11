import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function Tasks() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-4xl font-bold mb-8">
          Tasks
        </h1>

        <div className="grid grid-cols-3 gap-6">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-6 rounded-xl shadow"
            >
              <h2 className="text-2xl font-bold">
                {task.title}
              </h2>

              <p className="mt-3 text-gray-600">
                {task.description}
              </p>

              <div className="mt-4">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded">
                  {task.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Tasks;