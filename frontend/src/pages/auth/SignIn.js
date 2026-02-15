import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from "../../api/auth";
import { useAuth } from '../../context/AuthContext';

export default function SignIn() {
  const nav = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      const data = await loginUser(form); 
      login(data);
      nav('/', { replace: true });
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm bg-gray-800 border border-gray-700 rounded-lg p-6 space-y-4">
        <h1 className="text-xl font-semibold text-gray-100">Sign in</h1>
        {err && <p className="text-red-400 text-sm">{err}</p>}

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
          className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-gray-100"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
          className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-gray-100"
          required
        />

        <button
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded p-2 font-medium transition"
        >
          {loading ? 'Signing in…' : 'Sign In'}
        </button>

        <p className="text-gray-400 text-sm">
          New here? <Link to="/register" className="text-blue-400 hover:text-blue-300">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
