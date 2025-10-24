// app/(dashboard)/programs/actions.ts
'use server';

import { createServerActionClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

export async function createProgramAction(formData: FormData) {
  const title = String(formData.get('title') || '').trim();
  const description = String(formData.get('description') || '').trim();

  if (!title) {
    return { ok: false, error: 'Title is required' };
  }

  const supabase = createServerActionClient({ cookies });

  const { data, error } = await supabase.rpc('create_program', {
    _title: title,
    _description: description || null,
  });

  if (error) return { ok: false, error: error.message };
  return { ok: true, program: data };
}
