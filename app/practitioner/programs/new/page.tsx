'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

export default function NewProgramPage() {
  const supabase = createClientComponentClient();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error } = await supabase.rpc('create_program', {
      _title: title,
      _description: description || null,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data?.id) {
      router.push(`/programs/${data.id}`);
    } else {
      router.push('/programs');
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold" style={{ color: 'var(--oma-sage)' }}>
        Create Program
      </h1>

      <form onSubmit={handleCreate} className="mt-6 grid gap-4 max-w-md">
        <input
          className="border rounded-lg p-2"
          placeholder="Program title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="border rounded-lg p-2"
          placeholder="Program description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl px-4 py-2 shadow font-medium"
          style={{
            background: 'var(--oma-sage)',
            color: 'var(--oma-cream)',
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? 'Creating…' : 'Create Program'}
        </button>

        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>
    </div>
  );
}
