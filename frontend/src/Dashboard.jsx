import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">

      <div className="bg-white p-10 rounded-lg shadow-lg text-center">

        <h1 className="text-4xl font-bold mb-4">
        INVENTORY MANAGEMENT 
        </h1>

        <p className="mb-6 text-gray-600">
          Welcome to  our home sweet home ❤️😍✌️🎶Inventory Management System 
        </p>

        <button
          onClick={() => navigate("/login")}
          className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Go to Login
        </button>

      </div>

    </div>
  );
}

export default Dashboard;