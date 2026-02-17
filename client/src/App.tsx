import { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { Dashboard } from './pages/Dashboard';

function App() {
  const { user, loading, logout } = useAuth();
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-50">
        <p className="text-slate-400">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-50">
        <div className="max-w-md w-full px-6 py-8 bg-slate-900/70 rounded-2xl shadow-xl border border-slate-800">
          <h1 className="text-3xl font-semibold tracking-tight mb-2">
            Moltdate <span className="text-pink-400">v0.3</span>
          </h1>
          <p className="text-sm text-slate-300 mb-6">
            Sign in or create an account to continue.
          </p>
          <div className="flex gap-2 mb-4">
            <button
              type="button"
              onClick={() => setAuthTab('login')}
              className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium ${
                authTab === 'login'
                  ? 'bg-slate-700 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setAuthTab('register')}
              className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium ${
                authTab === 'register'
                  ? 'bg-slate-700 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              Register
            </button>
          </div>
          {authTab === 'login' ? <LoginForm /> : <RegisterForm />}
        </div>
      </div>
    );
  }

  return <Dashboard onLogout={logout} />;
}

export default App;
