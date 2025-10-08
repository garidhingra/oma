'use client';

import { useState } from 'react';
import { supabase } from '../lib/supabase';
import OMAButton from "./OMAButton";

<OMAButton type="submit">Login</OMAButton>


export default function AuthForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient'); // default role
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleAuth(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // sign in first
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    let userId;

    if (signInError) {
      // if login fails → try signup
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      userId = signUpData.user.id;

      // insert into profiles
      await supabase.from('profiles').insert([{ id: userId, role }]);
    } else {
      userId = signInData.user.id;
    }

    // fetch profile to know role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();

    setLoading(false);

    // redirect based on role
    if (profile?.role === 'clinician') {
      window.location.href = '/dashboard';
    } else {
      window.location.href = '/app/profile';
    }
  }

  return (
    <form
      onSubmit={handleAuth}
      className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm space-y-4"
    >
      <h2 className="text-2xl font-bold text-gray-800">Log in</h2>

      {error && <p className="text-red-500">{error}</p>}

      <input
        type="email"
        placeholder="Email"
        className="w-full border rounded px-3 py-2"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border rounded px-3 py-2"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <select
        className="w-full border rounded px-3 py-2"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="patient">Patient</option>
        <option value="clinician">Clinician</option>
      </select>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
      >
        {loading ? 'Loading...' : 'Log in'}
      </button>
    </form>
  );
}

