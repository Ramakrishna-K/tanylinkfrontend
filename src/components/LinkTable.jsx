

import React from 'react';
import { Link } from 'react-router-dom';

// Hardcoded URLs — no .env variables
const API = "https://tanylink1.onrender.com";
const BASE_URL = "http://localhost:5173";

export default function LinkTable({ links, onDeleted }) {

  const handleDelete = async (code) => {
    if (!confirm(`Delete ${code}?`)) return;

    try {
      const res = await fetch(`${API}/api/links/${code}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");

      onDeleted && onDeleted();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const copy = async (text) => {
    await navigator.clipboard.writeText(text);
    alert('Copied to clipboard');
  };

  return (
    <table className="w-full table-auto">
      <thead className="text-left text-sm text-gray-600">
        <tr>
          <th className="p-2">Short</th>
          <th className="p-2">Target</th>
          <th className="p-2">Clicks</th>
          <th className="p-2">Last clicked</th>
          <th className="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {links.map(l => (
          <tr key={l.code} className="border-t">
            <td className="p-2">
              <a
                href={`${BASE_URL}/${l.code}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600"
              >
                {l.code}
              </a>
            </td>

            <td className="p-2 truncate-url" title={l.target}>{l.target}</td>

            <td className="p-2">{l.clicks}</td>

            <td className="p-2">
              {l.last_clicked ? new Date(l.last_clicked).toLocaleString() : '-'}
            </td>

            <td className="p-2 space-x-2">
              <button
                onClick={() => copy(`${BASE_URL}/${l.code}`)}
                className="text-sm underline"
              >
                Copy
              </button>

              <Link to={`/code/${l.code}`} className="text-sm underline">
                Stats
              </Link>

              <button
                onClick={() => handleDelete(l.code)}
                className="text-sm text-red-600"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
