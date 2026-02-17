import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export function RegisterForm() {
  const { register, error, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    clearError();
    const ageNum = Number(age);
    if (Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      clearError();
      return;
    }
    setSubmitting(true);
    try {
      await register(email, password, gender, ageNum);
    } catch {
      // error already set in context
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="reg-email" className="block text-sm font-medium text-slate-300 mb-1">
          Email
        </label>
        <input
          id="reg-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
        />
      </div>
      <div>
        <label htmlFor="reg-password" className="block text-sm font-medium text-slate-300 mb-1">
          Password
        </label>
        <input
          id="reg-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
        />
      </div>
      <div>
        <label htmlFor="reg-gender" className="block text-sm font-medium text-slate-300 mb-1">
          Gender
        </label>
        <input
          id="reg-gender"
          type="text"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          required
          placeholder="e.g. female, male, non-binary"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
        />
      </div>
      <div>
        <label htmlFor="reg-age" className="block text-sm font-medium text-slate-300 mb-1">
          Age
        </label>
        <input
          id="reg-age"
          type="number"
          min={1}
          max={120}
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
        />
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-pink-600 px-4 py-2 font-medium text-white hover:bg-pink-500 disabled:opacity-50"
      >
        {submitting ? 'Creating account...' : 'Create account'}
      </button>
    </form>
  );
}
