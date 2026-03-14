'use server';

import { revalidatePath } from 'next/cache';

import { supabaseAdmin } from '@/lib/supabase';
import { ClanRank } from '@/types/clan';

const ALLOWED_RANKS: ClanRank[] = ['leader', 'officer', 'veteran', 'member', 'recruit'];

export async function createMember(formData: FormData) {
  const nickname = String(formData.get('nickname') ?? '').trim();
  const discordTag = String(formData.get('discord_tag') ?? '').trim();
  const gameUid = String(formData.get('game_uid') ?? '').trim();
  const rank = String(formData.get('rank') ?? 'member').trim() as ClanRank;
  const timezone = String(formData.get('timezone') ?? '').trim();
  const notes = String(formData.get('notes') ?? '').trim();

  if (!nickname) {
    throw new Error('Nickname is required');
  }

  if (!ALLOWED_RANKS.includes(rank)) {
    throw new Error('Invalid rank value');
  }

  const { error } = await supabaseAdmin.from('clan_members').insert({
    nickname,
    discord_tag: discordTag || null,
    game_uid: gameUid || null,
    rank,
    timezone: timezone || null,
    notes: notes || null
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/');
}

export async function setMemberRank(formData: FormData) {
  const id = String(formData.get('id') ?? '').trim();
  const rank = String(formData.get('rank') ?? '').trim() as ClanRank;

  if (!id || !ALLOWED_RANKS.includes(rank)) {
    throw new Error('Invalid data for rank update');
  }

  const { error } = await supabaseAdmin.from('clan_members').update({ rank }).eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/');
}

export async function toggleMemberStatus(formData: FormData) {
  const id = String(formData.get('id') ?? '').trim();
  const currentActive = String(formData.get('active') ?? 'false') === 'true';

  if (!id) {
    throw new Error('Missing member id');
  }

  const { error } = await supabaseAdmin
    .from('clan_members')
    .update({ active: !currentActive })
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/');
}
