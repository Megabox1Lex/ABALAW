create table public.team_lex_presence (
 id text primary key check (id in ('lex','iris','themis','chronos','athena')),
 status text not null check (status in ('unknown','idle','working','waiting','attention','completed')),
 last_verified_at timestamptz,
 expires_at timestamptz
);
alter table public.team_lex_presence enable row level security;
revoke all on public.team_lex_presence from anon,authenticated;
grant select on public.team_lex_presence to anon,authenticated;
create policy "Read only generic office presence" on public.team_lex_presence for select to anon,authenticated using (true);
insert into public.team_lex_presence(id,status,last_verified_at,expires_at) select id,status,last_verified_at,expires_at from public.team_lex_agent_status;
create schema if not exists team_lex_internal;
revoke all on schema team_lex_internal from public,anon,authenticated;
create function team_lex_internal.mirror_presence() returns trigger language plpgsql security invoker set search_path='' as $$
begin
  insert into public.team_lex_presence(id,status,last_verified_at,expires_at)
  values(new.id,new.status,new.last_verified_at,new.expires_at)
  on conflict(id) do update set status=excluded.status,last_verified_at=excluded.last_verified_at,expires_at=excluded.expires_at;
  return new;
end;
$$;
revoke all on function team_lex_internal.mirror_presence() from public,anon,authenticated;
create trigger mirror_team_lex_presence after insert or update of status,last_verified_at,expires_at on public.team_lex_agent_status for each row execute function team_lex_internal.mirror_presence();
alter publication supabase_realtime add table public.team_lex_presence;
