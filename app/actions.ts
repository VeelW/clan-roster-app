'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { createServerSupabaseClient } from '@/lib/supabase-auth';
import { supabaseAdmin } from '@/lib/supabase';
import { ClanRank } from '@/types/clan';

const ALLOWED_RANKS: ClanRank[] = ['leader', 'officer', 'veteran', 'member', 'recruit'];
const HOME_PATH = '/';

function urlWithMessage(type: 'error' | 'info', message: string) {
  return `${HOME_PATH}?${type}=${encodeURIComponent(message)}`;
}

function mapErrorMessage(rawMessage: string) {
  const message = rawMessage.toLowerCase();

  if (message.includes('email not confirmed')) {
    return 'Please confirm your email before signing in.';
  }

  if (message.includes('for security purposes')) {
    return 'Please wait about one minute before trying this action again.';
  }

  if (message.includes('invalid login credentials')) {
    return 'Invalid email or password.';
  }

  if (message.includes('duplicate key value') && message.includes('clan_members_nickname_key')) {
    return 'Member with this nickname already exists.';
  }

  if (message.includes('unauthorized')) {
    return 'Please sign in to continue.';
  }

  return rawMessage;
}

function fail(message: string): never {
  redirect(urlWithMessage('error', mapErrorMessage(message)) as any);
}

function info(message: string): never {
  redirect(urlWithMessage('info', message) as any);
}

function getCaptchaToken(formData: FormData) {
  return String(formData.get('captcha_token') ?? formData.get('cf-turnstile-response') ?? '').trim();
}

async function requireUser() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error
  } = await supabase.auth.getUser();

  if (error || !user) {
    fail('Unauthorized');
  }

  return user;
}

export async function signInWithEmail(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '').trim();
  const captchaToken = getCaptchaToken(formData);

  if (!email || !password) {
    fail('Email and password are required.');
  }

  if (!captchaToken) {
    fail('Please complete CAPTCHA challenge.');
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
    options: {
      captchaToken
    }
  });

  if (error) {
    fail(error.message);
  }

  revalidatePath(HOME_PATH);
  redirect(HOME_PATH);
}

export async function signUpWithEmail(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '').trim();
  const captchaToken = getCaptchaToken(formData);

  if (!email || !password) {
    fail('Email and password are required.');
  }

  if (!captchaToken) {
    fail('Please complete CAPTCHA challenge.');
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      captchaToken
    }
  });

  if (error) {
    fail(error.message);
  }

  revalidatePath(HOME_PATH);

  if (data.session) {
    info('Registration successful. You are now signed in.');
  }

  info('Registration successful. Please confirm your email before signing in.');
}

export async function signOut() {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    fail(error.message);
  }

  revalidatePath(HOME_PATH);
  info('Signed out successfully.');
}

export async function createMember(formData: FormData) {
  await requireUser();

  const nickname = String(formData.get('nickname') ?? '').trim();
  const discordTag = String(formData.get('discord_tag') ?? '').trim();
  const gameUid = String(formData.get('game_uid') ?? '').trim();
  const rank = String(formData.get('rank') ?? 'member').trim() as ClanRank;
  const timezone = String(formData.get('timezone') ?? '').trim();
  const notes = String(formData.get('notes') ?? '').trim();

  if (!nickname) {
    fail('Nickname is required.');
  }

  if (!ALLOWED_RANKS.includes(rank)) {
    fail('Invalid rank value.');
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
    fail(error.message);
  }

  revalidatePath(HOME_PATH);
  redirect(HOME_PATH);
}

export async function setMemberRank(formData: FormData) {
  await requireUser();

  const id = String(formData.get('id') ?? '').trim();
  const rank = String(formData.get('rank') ?? '').trim() as ClanRank;

  if (!id || !ALLOWED_RANKS.includes(rank)) {
    fail('Invalid data for rank update.');
  }

  const { error } = await supabaseAdmin.from('clan_members').update({ rank }).eq('id', id);

  if (error) {
    fail(error.message);
  }

  revalidatePath(HOME_PATH);
  redirect(HOME_PATH);
}

export async function toggleMemberStatus(formData: FormData) {
  await requireUser();

  const id = String(formData.get('id') ?? '').trim();
  const currentActive = String(formData.get('active') ?? 'false') === 'true';

  if (!id) {
    fail('Missing member id.');
  }

  const { error } = await supabaseAdmin
    .from('clan_members')
    .update({ active: !currentActive })
    .eq('id', id);

  if (error) {
    fail(error.message);
  }

  revalidatePath(HOME_PATH);
  redirect(HOME_PATH);
}