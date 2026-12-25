create table public.team_lex_agent_status (
 id text primary key check (id in ('lex','iris','themis','chronos','athena')),
 owner_id uuid references auth.users(id) on delete set null,
 status text not null default 'unknown' check (status in ('unknown','idle','working','waiting','attention','completed')),
 task_category text check (task_category is null or task_category in ('Office coordination','Email triage','Legal research','Scheduling','Teaching','Office development','Status reconciliation')),
 last_verified_at timestamptz,
 expires_at timestamptz,
 check ((last_verified_at is null and expires_at is null) or (last_verified_at is not null and expires_at is not null and expires_at > last_verified_at))
);
alter table public.team_lex_agent_status enable row level security;
revoke all on public.team_lex_agent_status from anon,authenticated;
grant select on public.team_lex_agent_status to authenticated;
create policy "Owner reads assigned agent statuses" on public.team_lex_agent_status for select to authenticated using (owner_id = (select auth.uid()));
insert into public.team_lex_agent_status(id) values ('lex'),('iris'),('themis'),('chronos'),('athena');
alter publication supabase_realtime add table public.team_lex_agent_status;
