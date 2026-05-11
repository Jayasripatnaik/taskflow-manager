import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/projects", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProjects(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createProject = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/projects",
        {
          name,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setName("");
      setDescription("");

      fetchProjects();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-4xl font-bold mb-8">
          Projects
        </h1>

        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <input
            type="text"
            placeholder="Project Name"
            className="w-full border p-3 rounded mb-4"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Project Description"
            className="w-full border p-3 rounded mb-4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            onClick={createProject}
            className="bg-blue-600 text-white px-6 py-3 rounded"
          >
            Create Project
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project._id}
              className="bg-white p-6 rounded-xl shadow"
            >
              <h2 className="text-2xl font-bold">
                {project.name}
              </h2>

              <p className="mt-3 text-gray-600">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Projects;