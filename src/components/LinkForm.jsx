
import React, { useState } from 'react';

const API = "https://tanylink1.onrender.com";

const CODE_REGEX = /^[A-Za-z0-9]{6,8}$/;

export default function LinkForm({ onCreated }) {
  const [target, setTarget] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!target)
      return setMessage({ type: 'error', text: 'Target URL is required' });

    if (code && !CODE_REGEX.test(code))
      return setMessage({ type: 'error', text: 'Code must be 6-8 alphanumeric characters' });

    setLoading(true);

    try {
      const res = await fetch(`${API}/api/links`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target,
          code: code || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        return setMessage({
          type: 'error',
          text: data.error || 'Failed',
        });
      }

      setTarget('');
      setCode('');
      setMessage({ type: 'success', text: 'Created!' });

      onCreated && onCreated(data);
    } catch (err) {
      setMessage({ type: 'error', text: 'Network error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="block text-sm font-medium">Target URL</label>
        <input
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="Url link"
          className="mt-1 block w-full rounded border p-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Custom Code (optional)</label>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="6-8 alphanumeric characters"
          className="mt-1 block w-full rounded border p-2"
        />
      </div>

      <div>
        <button
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Short Link'}
        </button>
      </div>

      {message && (
        <div
          className={
            message.type === 'error' ? 'text-red-600' : 'text-green-600'
          }
        >
          {message.text}
        </div>
      )}
    </form>
  );
}
