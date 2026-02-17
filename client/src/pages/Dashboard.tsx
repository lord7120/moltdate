import { useCallback, useEffect, useState } from 'react';
import { authFetch } from '../api';
import { TagAndTextarea } from '../components/TagAndTextarea';

interface Bot {
  _id: string;
  name: string;
  gender: string;
  age: number;
  interests: string[];
  tone: string;
  dealBreakers: string[];
}

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [bots, setBots] = useState<Bot[]>([]);
  const [selectedBotId, setSelectedBotId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [createLoading, setCreateLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formName, setFormName] = useState('');
  const [formTone, setFormTone] = useState('');
  const [formInterests, setFormInterests] = useState<string[]>([]);
  const [formDealBreakers, setFormDealBreakers] = useState<string[]>([]);

  const fetchBots = useCallback(async () => {
    setError(null);
    try {
      const res = await authFetch('/bots');
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || 'Failed to load bots');
        return;
      }
      if (data.success && Array.isArray(data.data)) {
        setBots(data.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load bots');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBots();
  }, [fetchBots]);

  useEffect(() => {
    if (!selectedBotId) {
      setFormName('');
      setFormTone('');
      setFormInterests([]);
      setFormDealBreakers([]);
      return;
    }
    const bot = bots.find((b) => b._id === selectedBotId);
    if (bot) {
      setFormName(bot.name || '');
      setFormTone(bot.tone || '');
      setFormInterests(bot.interests || []);
      setFormDealBreakers(bot.dealBreakers || []);
      return;
    }
    authFetch(`/bots/${selectedBotId}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success && data.data) {
          const b = data.data;
          setFormName(b.name || '');
          setFormTone(b.tone || '');
          setFormInterests(b.interests || []);
          setFormDealBreakers(b.dealBreakers || []);
        }
      })
      .catch(() => setError('Failed to load bot'));
  }, [selectedBotId, bots]);

  async function handleCreateBot() {
    setError(null);
    setCreateLoading(true);
    try {
      const res = await authFetch('/bots', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || 'Failed to create bot');
        return;
      }
      if (data.success && data.data) {
        setBots((prev) => [...prev, data.data]);
        setSelectedBotId(data.data._id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create bot');
    } finally {
      setCreateLoading(false);
    }
  }

  async function handleSave() {
    if (!selectedBotId) return;
    setError(null);
    setSaveLoading(true);
    try {
      const res = await authFetch(`/bots/${selectedBotId}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: formName,
          tone: formTone,
          interests: formInterests,
          dealBreakers: formDealBreakers,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || 'Failed to update bot');
        return;
      }
      if (data.success && data.data) {
        setBots((prev) =>
          prev.map((b) => (b._id === selectedBotId ? data.data : b))
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update bot');
    } finally {
      setSaveLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-100">Moltdate</h1>
        <button
          type="button"
          onClick={onLogout}
          className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800"
        >
          Logout
        </button>
      </header>

      <div className="p-4 flex flex-col md:flex-row gap-6 max-w-5xl mx-auto">
        <section className="flex-shrink-0 md:w-64">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-slate-200">My Bots</h2>
            <button
              type="button"
              onClick={handleCreateBot}
              disabled={createLoading}
              className="rounded-lg bg-pink-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-pink-500 disabled:opacity-50"
            >
              {createLoading ? 'Creating...' : 'Create bot'}
            </button>
          </div>
          {error && (
            <p className="text-sm text-red-400 mb-2">{error}</p>
          )}
          {loading ? (
            <p className="text-slate-400 text-sm">Loading bots...</p>
          ) : bots.length === 0 ? (
            <p className="text-slate-500 text-sm">No bots yet. Create one.</p>
          ) : (
            <ul className="space-y-1">
              {bots.map((bot) => (
                <li key={bot._id}>
                  <button
                    type="button"
                    onClick={() => setSelectedBotId(bot._id)}
                    className={`w-full text-left rounded-lg px-3 py-2 text-sm ${
                      selectedBotId === bot._id
                        ? 'bg-slate-700 text-white'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {bot.name?.trim() || 'Unnamed'} · {bot.gender}, {bot.age}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="flex-1 min-w-0">
          {selectedBotId ? (
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
              <h2 className="font-medium text-slate-100">Edit bot</h2>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Tone
                </label>
                <input
                  type="text"
                  value={formTone}
                  onChange={(e) => setFormTone(e.target.value)}
                  placeholder="e.g. friendly, witty"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
                />
              </div>
              <TagAndTextarea
                key={`interests-${selectedBotId}`}
                label="Interests"
                value={formInterests}
                onChange={setFormInterests}
              />
              <TagAndTextarea
                key={`dealBreakers-${selectedBotId}`}
                label="Deal breakers"
                value={formDealBreakers}
                onChange={setFormDealBreakers}
              />
              <button
                type="button"
                onClick={handleSave}
                disabled={saveLoading}
                className="rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-500 disabled:opacity-50"
              >
                {saveLoading ? 'Saving...' : 'Save'}
              </button>
            </div>
          ) : (
            <p className="text-slate-500 text-sm">
              Select a bot from the list or create one to edit.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
