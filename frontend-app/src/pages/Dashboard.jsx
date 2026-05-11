import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-4xl font-bold mb-8">
          Dashboard 🚀
        </h1>

        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold">
              Total Projects
            </h2>

            <p className="text-4xl font-bold mt-4">
              1
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold">
              Total Tasks
            </h2>

            <p className="text-4xl font-bold mt-4">
              1
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold">
              Completed Tasks
            </h2>

            <p className="text-4xl font-bold mt-4">
              0
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;