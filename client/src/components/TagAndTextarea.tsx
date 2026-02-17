import { useState } from 'react';

function parseTextToArray(text: string): string[] {
  return text
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

interface TagAndTextareaProps {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
}

export function TagAndTextarea({ label, value, onChange }: TagAndTextareaProps) {
  const [text, setText] = useState(() => value.join('\n'));
  const [tagInput, setTagInput] = useState('');

  const syncFromText = (newText: string) => {
    setText(newText);
    const next = parseTextToArray(newText);
    onChange(next);
  };

  const addTag = () => {
    const t = tagInput.trim();
    if (!t) return;
    if (value.includes(t)) {
      setTagInput('');
      return;
    }
    onChange([...value, t]);
    setText([...value, t].join('\n'));
    setTagInput('');
  };

  const removeTag = (index: number) => {
    const next = value.filter((_, i) => i !== index);
    onChange(next);
    setText(next.join('\n'));
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-300">{label}</label>
      <div className="flex flex-wrap gap-2 mb-2">
        {value.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-1 rounded-full bg-slate-700 px-2 py-0.5 text-sm text-slate-200"
          >
            {item}
            <button
              type="button"
              onClick={() => removeTag(i)}
              className="text-slate-400 hover:text-white"
              aria-label={`Remove ${item}`}
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
          placeholder="Add one, then Enter"
          className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100"
        />
        <button
          type="button"
          onClick={addTag}
          className="rounded-lg border border-slate-600 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
        >
          Add
        </button>
      </div>
      <textarea
        value={text}
        onChange={(e) => syncFromText(e.target.value)}
        placeholder="Or paste multiple (comma or newline separated)"
        rows={3}
        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100"
      />
    </div>
  );
}
