export type ClanRank = 'leader' | 'officer' | 'veteran' | 'member' | 'recruit';

export type ClanMember = {
  id: string;
  nickname: string;
  discord_tag: string | null;
  game_uid: string | null;
  rank: ClanRank;
  joined_at: string;
  timezone: string | null;
  active: boolean;
  notes: string | null;
  created_at: string;
  updated_at: string;
};
