import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Wrench, Loader2 } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(email.trim().toLowerCase(), password, name.trim());
      navigate('/', { replace: true });
    } catch (err) {
      setError(err?.response?.data?.detail || 'Could not create account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#F96302] flex items-center justify-center"><Wrench className="w-5 h-5 text-white" /></div>
          <span className="text-2xl font-extrabold">Equip<span className="text-[#F96302]">Runner</span></span>
        </div>
        <div className="border border-[var(--ic-border)] rounded-2xl p-8 bg-white shadow-sm">
          <h1 className="text-2xl font-extrabold mb-1">Create your account</h1>
          <p className="text-sm text-gray-600 mb-6">Start ordering tools delivered to your job site.</p>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Full name</label>
              <input required value={name} onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[var(--ic-border)] focus:border-[var(--ic-green)] focus:ring-2 focus:ring-[var(--ic-green)] outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[var(--ic-border)] focus:border-[var(--ic-green)] focus:ring-2 focus:ring-[var(--ic-green)] outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Password</label>
              <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full px-4 py-2.5 rounded-lg border border-[var(--ic-border)] focus:border-[var(--ic-green)] focus:ring-2 focus:ring-[var(--ic-green)] outline-none" />
            </div>
            {error && <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-2.5">{error}</div>}
            <button type="submit" disabled={loading} className="w-full ic-btn-primary py-3 disabled:opacity-60 flex items-center justify-center gap-2">
              {loading && <Loader2 className="w-4 h-4 animate-spin" />} Create account
            </button>
          </form>
          <p className="text-sm text-gray-600 mt-5 text-center">
            Already have an account? <Link to="/login" className="font-semibold ic-link">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
