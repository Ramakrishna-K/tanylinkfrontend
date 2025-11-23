
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

// Hardcoded API URL (no .env)
const API = "https://tanylink1.onrender.com";

export default function Stats() {
  const { code } = useParams();
  const [link, setLink] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const res = await fetch(`${API}/api/links/${code}`);

        if (!res.ok) throw new Error("Not found");

        const data = await res.json();
        setLink(data);
        setErr(null);

      } catch (e) {
        console.error(e);
        setErr("Not found or error");
      }

      setLoading(false);
    };

    fetchData();
  }, [code]);

  if (loading) return <div>Loading...</div>;
  if (err) return <div className="text-red-600">{err}</div>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Stats for {link.code}</h2>

      <div className="bg-white p-4 rounded shadow space-y-2">
        <div>
          <strong>Target:</strong>{' '}
          <a
            href={link.target}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600"
          >
            {link.target}
          </a>
        </div>

        <div><strong>Clicks:</strong> {link.clicks}</div>

        <div>
          <strong>Last clicked:</strong>{' '}
          {link.last_clicked ? new Date(link.last_clicked).toLocaleString() : '-'}
        </div>

        <div>
          <strong>Created at:</strong>{' '}
          {new Date(link.created_at).toLocaleString()}
        </div>
      </div>

      <div className="mt-4">
        <Link to="/" className="text-blue-600">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
