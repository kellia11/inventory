import { useState, useEffect } from "react";
import axios from "axios";

function Report() {

  const [report, setReport] = useState({});

  useEffect(() => {
    axios
      .get("http://localhost:5000/report")
      .then((res) => setReport(res.data));
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">

      <h2 className="text-2xl font-bold mb-4">
        Inventory Report
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <div className="bg-green-100 p-4 rounded">
          <h3 className="font-bold">
            Total Product In
          </h3>

          <p className="text-2xl">
            {report.totalIn || 0}
          </p>
        </div>

        <div className="bg-red-100 p-4 rounded">
          <h3 className="font-bold">
            Total Product Out
          </h3>

          <p className="text-2xl">
            {report.totalOut || 0}
          </p>
        </div>

      </div>

    </div>
  );
}

export default Report;