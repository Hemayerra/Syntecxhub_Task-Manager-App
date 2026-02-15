import React, { useEffect, useState } from 'react';

export default function AuthModal({
  isOpen,
  mode = 'signin', // 'signin' | 'signup'
  onClose,
  onSuccess, 
}) {
  const [tab, setTab] = useState(mode);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  // Forms
  const [signin, setSignin] = useState({ email: '', password: '' });
  const [signup, setSignup] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    if (isOpen) {
      setTab(mode);
      setErr('');
      setLoading(false);
      // reset forms if you want:
      // setSignin({ email: '', password: '' });
      // setSignup({ name: '', email: '', password: '' });
    }
  }, [isOpen, mode]);

  if (!isOpen) {
    return null; // nothing rendered when closed
  }

  const doSignIn = async (e) => {
    if (e) e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      
      const user = { name: 'User', email: signin.email };
      onSuccess(user);
      onClose();
    } catch (error) {
      setErr(error?.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  const doSignUp = async (e) => {
    if (e) e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      
      const user = { name: signup.name, email: signup.email };
      onSuccess(user);
      onClose();
    } catch (error) {
      setErr(error?.message || 'Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-gray-800 border border-gray-700 shadow-xl">
        {/* Header / Tabs */}
        <div className="flex items-center">
          <button
            type="button"
            className={`flex-1 px-4 py-3 text-sm font-medium border-b ${
              tab === 'signin'
                ? 'text-white border-blue-500'
                : 'text-gray-400 border-transparent hover:text-gray-200'
            }`}
            onClick={() => setTab('signin')}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`flex-1 px-4 py-3 text-sm font-medium border-b ${
              tab === 'signup'
                ? 'text-white border-blue-500'
                : 'text-gray-400 border-transparent hover:text-gray-200'
            }`}
            onClick={() => setTab('signup')}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-3 text-gray-400 hover:text-gray-200"
            title="Close"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-3">
          {err ? <p className="text-red-400 text-sm">{err}</p> : null}

          {tab === 'signin' ? (
            <form onSubmit={doSignIn} className="space-y-3">
              <input
                type="email"
                placeholder="Email"
                value={signin.email}
                onChange={(e) => setSignin((f) => ({ ...f, email: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-gray-100"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={signin.password}
                onChange={(e) => setSignin((f) => ({ ...f, password: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-gray-100"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded p-2 font-medium transition"
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={doSignUp} className="space-y-3">
              <input
                placeholder="Full name"
                value={signup.name}
                onChange={(e) => setSignup((f) => ({ ...f, name: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-gray-100"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={signup.email}
                onChange={(e) => setSignup((f) => ({ ...f, email: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-gray-100"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={signup.password}
                onChange={(e) => setSignup((f) => ({ ...f, password: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-gray-100"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded p-2 font-medium transition"
              >
                {loading ? 'Creating…' : 'Sign Up'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}