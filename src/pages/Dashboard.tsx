import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import './Dashboard.css';
interface MGNREGAData {
  month: string;
  beneficiaries: number;
  workdays: number;
  wagesPaid: number;
}

export default function Dashboard() {
  const { district } = useParams();
  const [data, setData] = useState<MGNREGAData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5173/api/mgnrega/${district}`
        );

        // Check if res.data is array
        if (Array.isArray(res.data)) {
          setData(res.data);
        } else if (res.data.records) {
          setData(res.data.records); // if API returns { records: [...] }
        } else {
          setData([]);
        }
      } catch (err) {
        console.error(err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [district]);

  if (loading) return <div>Loading...</div>;
  if (data.length === 0) return <div>No data available</div>;

  return (
    <div>
      <h1>{district} Dashboard</h1>
      <ul>
        {data.map((row) => (
          <li key={row.month}>
            {row.month} - Beneficiaries: {row.beneficiaries}, Workdays:{" "}
            {row.workdays}, Wages Paid: {row.wagesPaid}
          </li>
        ))}
      </ul>
    </div>
  );
}

