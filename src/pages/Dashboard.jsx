

import React, { useEffect, useState } from 'react';
import LinkTable from '../components/LinkTable';
import LinkForm from '../components/LinkForm';
import { Link } from 'react-router-dom';

const API = "https://tanylink1.onrender.com";

export default function Dashboard() {

  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLinks = async () => {
    setLoading(true);

    try {
      const res = await fetch(`${API}/api/links`);

      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();
      setLinks(data);
      setError(null);

    } catch (err) {
      console.error("FetchError:", err);
      setError("Failed to load links");
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Link to="/healthz" className="text-sm text-blue-600">Health</Link>
      </div>

      <div className="bg-white p-4 rounded shadow mb-6">
        <LinkForm onCreated={fetchLinks} />
      </div>

      <div className="bg-white p-4 rounded shadow">
        {loading && <div>Loading...</div>}
        {error && <div className="text-red-600">{error}</div>}

        {!loading && !error && (
          <LinkTable links={links} onDeleted={fetchLinks} />
        )}

        {!loading && links.length === 0 && (
          <div className="text-gray-500 mt-4">No links yet</div>
        )}
      </div>
    </div>
  );
}
