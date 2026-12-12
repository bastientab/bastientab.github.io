-- Espace Jeux de Bastien. À exécuter dans le SQL Editor Supabase.
begin;
create schema if not exists bt_games_private;
revoke all on schema bt_games_private from public, anon, authenticated;

create table if not exists bt_games_private.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 24),
  share_progress boolean not null default false
);
create unique index if not exists bt_games_profile_name_ci on bt_games_private.profiles (lower(name));
create table if not exists bt_games_private.scores (
  id bigint generated always as identity primary key,
  user_id uuid not null references bt_games_private.profiles on delete cascade,
  game text not null,
  score integer not null check(score between 1 and 10000000),
  duration_ms integer not null check(duration_ms between 1000 and 3600000),
  created_at timestamptz not null default now()
);
alter table bt_games_private.scores drop constraint if exists scores_game_check;
alter table bt_games_private.scores add constraint scores_game_check
  check(game in ('runner','temple','slice','jetpack','jump','hill','rope','rhythm','crossing','plants','shark','candy','birds','cat'));
create index if not exists bt_games_scores_lookup on bt_games_private.scores(game, created_at desc, user_id);
create index if not exists bt_games_scores_submit on bt_games_private.scores(user_id,game,created_at desc);
create table if not exists bt_games_private.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  chapter integer not null check(chapter between 1 and 1000),
  completed integer not null check(completed between 0 and 1000),
  progress_save jsonb not null check(jsonb_typeof(progress_save) = 'object' and octet_length(progress_save::text) <= 65536),
  updated_at timestamptz not null default now()
);
create table if not exists bt_games_private.questions (
  id text primary key,
  category text not null,
  prompt text not null,
  options text[] not null check(cardinality(options)=4),
  answer smallint not null check(answer between 0 and 3),
  explanation text not null
);
create table if not exists bt_games_private.daily (
  day date primary key,
  question_ids text[] not null
);
create table if not exists bt_games_private.attempts (
  day date not null references bt_games_private.daily on delete cascade,
  user_id uuid not null references bt_games_private.profiles on delete cascade,
  started_at timestamptz not null default now(),
  primary key (day,user_id)
);
create table if not exists bt_games_private.answers (
  day date not null,
  user_id uuid not null,
  q_id text not null references bt_games_private.questions,
  choice smallint not null check(choice between 0 and 3),
  correct boolean not null,
  primary key(day,user_id,q_id),
  foreign key(day,user_id) references bt_games_private.attempts on delete cascade
);
alter table bt_games_private.profiles enable row level security;
alter table bt_games_private.scores enable row level security;
alter table bt_games_private.progress enable row level security;
alter table bt_games_private.questions enable row level security;
alter table bt_games_private.daily enable row level security;
alter table bt_games_private.attempts enable row level security;
alter table bt_games_private.answers enable row level security;
revoke all on all tables in schema bt_games_private from public, anon, authenticated;
revoke all on all sequences in schema bt_games_private from public, anon, authenticated;

create or replace function public.bt_games_get_profile() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('name',name,'shareProgress',share_progress) from bt_games_private.profiles where user_id=auth.uid()
$$;
create or replace function public.bt_games_set_profile(p_name text,p_share boolean) returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Connexion requise'; end if;
  if p_name is null or char_length(trim(p_name)) not between 2 and 24
     or trim(p_name) !~ '^[[:alnum:]][[:alnum:] _-]*$'
  then raise exception 'Pseudo : 2 à 24 caractères, lettres, chiffres, espaces, tirets.'; end if;
  insert into bt_games_private.profiles(user_id,name,share_progress) values(auth.uid(),trim(p_name),coalesce(p_share,false))
    on conflict(user_id) do update set name=excluded.name,share_progress=excluded.share_progress;
  return public.bt_games_get_profile();
exception when unique_violation then raise exception 'Ce pseudo est déjà pris.';
end $$;
create or replace function public.bt_games_submit_score(p_game text,p_score integer,p_duration integer)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid();
begin
  if u is null or not exists(select 1 from bt_games_private.profiles where user_id=u) then raise exception 'Choisis un pseudo dans ton profil.'; end if;
  perform pg_advisory_xact_lock(hashtextextended(u::text || coalesce(p_game,''),0));
  if exists(select 1 from bt_games_private.scores where user_id=u and game=p_game and created_at > now()-interval '2 seconds')
    then return jsonb_build_object('saved',false); end if;
  insert into bt_games_private.scores(user_id,game,score,duration_ms) values(u,p_game,p_score,p_duration);
  return jsonb_build_object('saved',true);
end $$;
create or replace function public.bt_games_save_progress(p_chapter integer,p_completed integer,p_save jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'Connexion requise'; end if;
  insert into bt_games_private.progress(user_id,chapter,completed,progress_save)
  values(u,p_chapter,p_completed,p_save)
  on conflict(user_id) do update set chapter=excluded.chapter,completed=excluded.completed,progress_save=excluded.progress_save,updated_at=now()
    where excluded.completed >= progress.completed
      and (progress.progress_save->>'playId' is null or progress.progress_save->>'playId' = excluded.progress_save->>'playId')
      and case when (progress.progress_save->>'revision') ~ '^[0-9]{1,10}$'
         then case when (excluded.progress_save->>'revision') ~ '^[0-9]{1,10}$'
              then (excluded.progress_save->>'revision')::bigint > (progress.progress_save->>'revision')::bigint else false end
         else true end;
  return jsonb_build_object('saved',found);
end $$;
create or replace function public.bt_games_get_progress()
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('chapter',chapter,'completed',completed,'save',progress_save,'updatedAt',updated_at)
  from bt_games_private.progress where user_id=auth.uid()
$$;

create or replace function public.bt_games_start_daily() returns jsonb language plpgsql security definer set search_path = '' as $$
declare d date := timezone('Europe/Paris',now())::date; u uuid := auth.uid();
declare ids text[]; payload jsonb;
begin
  if u is null or not exists(select 1 from bt_games_private.profiles where user_id=u) then raise exception 'Choisis un pseudo dans ton profil.'; end if;
  select question_ids into ids from bt_games_private.daily where day=d;
  if ids is null then
    -- Une question par catégorie, puis cinq catégories tirées pour la date.
    select array_agg(v.id order by v.order_key) into ids
    from (
      select y.id, md5(d::text || ':cat:' || y.category) as order_key from (
        select distinct on (q.category) q.id,q.category
        from bt_games_private.questions q
        order by q.category,md5(d::text || ':' || q.id)
      ) y order by 2 limit 5
    ) v;
    if coalesce(cardinality(ids),0) < 5 then raise exception 'Le défi classé n’est pas encore initialisé.'; end if;
    insert into bt_games_private.daily(day,question_ids) values(d,ids) on conflict(day) do nothing;
    select question_ids into ids from bt_games_private.daily where day=d;
  end if;
  insert into bt_games_private.attempts(day,user_id) values(d,u) on conflict do nothing;
  select jsonb_build_object('date',d,'total',cardinality(ids),'answered',count(a.q_id),
    'score',count(*) filter(where a.correct),
    'results',coalesce(jsonb_agg(jsonb_build_object('id',q.id,'correct',a.correct,'answer',q.answer,'choice',a.choice,
       'explanation',q.explanation) order by pos.ord) filter(where a.q_id is not null),'[]'::jsonb),
    'questions',jsonb_agg(jsonb_build_object('id',q.id,'category',q.category,'prompt',q.prompt,'options',q.options) order by pos.ord))
  into payload
  from unnest(ids) with ordinality pos(id,ord)
  join bt_games_private.questions q on q.id=pos.id
  left join bt_games_private.answers a on a.day=d and a.user_id=u and a.q_id=q.id;
  return payload;
end $$;

create or replace function public.bt_games_answer_daily(p_id text,p_choice integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare d date := timezone('Europe/Paris',now())::date; u uuid := auth.uid(); ids text[];
declare q bt_games_private.questions; picked smallint; n integer; score integer;
begin
  if u is null then raise exception 'Connexion requise'; end if;
  if p_choice is null or p_choice not between 0 and 3 then raise exception 'Réponse invalide.'; end if;
  perform 1 from bt_games_private.attempts where day=d and user_id=u for update;
  if not found then raise exception 'Relance le défi du jour.'; end if;
  select question_ids into ids from bt_games_private.daily where day=d;
  select * into q from bt_games_private.questions where id=p_id and id=any(ids);
  if not found then raise exception 'Question invalide.'; end if;
  select choice into picked from bt_games_private.answers where day=d and user_id=u and q_id=p_id;
  if not found then
    select count(*) into n from bt_games_private.answers where day=d and user_id=u;
    if ids[n+1] is distinct from p_id then raise exception 'Réponds aux questions dans l’ordre.'; end if;
    picked := p_choice::smallint;
    insert into bt_games_private.answers(day,user_id,q_id,choice,correct) values(d,u,p_id,picked,picked=q.answer);
  end if;
  select count(*), count(*) filter (where correct) into n,score from bt_games_private.answers where day=d and user_id=u;
  return jsonb_build_object('id',q.id,'correct',picked=q.answer,'answer',q.answer,'choice',picked,'explanation',q.explanation,
    'score',score,'answered',n,'total',cardinality(ids));
end $$;

create or replace function public.bt_games_leaderboard(p_game text,p_period text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare result jsonb;
begin
  if p_game='quiz' then
    with totals as (
      select a.user_id,sum(case when a.correct then 1 else 0 end) as score,count(*) as plays
      from bt_games_private.answers a
      where a.day >= case p_period when 'today' then timezone('Europe/Paris',now())::date
         when 'week' then date_trunc('week',timezone('Europe/Paris',now()))::date else date '2026-01-01' end
      group by a.user_id
    ), ranked as (
      select p.name,t.score,t.plays,
      case when t.score>=300 then 'Maître' when t.score>=100 then 'Expert' when t.score>=30 then 'Curieux' else 'Explorateur' end as badge,
      rank() over(order by t.score desc) as position
      from totals t join bt_games_private.profiles p on p.user_id=t.user_id
      order by t.score desc,p.name limit 50
    ) select jsonb_agg(to_jsonb(r) order by r.position,r.name) into result from ranked r;
  elsif p_game='detective' then
    with progress as (
      select p.name,d.completed as score,case when d.completed>=10 then 'Détective' when d.completed>=3 then 'Enquêteur' else 'Recrue' end as badge,
        rank() over(order by d.completed desc) as position
      from bt_games_private.progress d join bt_games_private.profiles p using(user_id)
      where p.share_progress order by d.completed desc,p.name limit 50
    ) select jsonb_agg(to_jsonb(r) order by r.position,r.name) into result from progress r;
  else
    with best as (
      select distinct on (s.user_id) s.user_id,s.score,s.duration_ms
      from bt_games_private.scores s where s.game=p_game
      and (p_period <> 'week' or s.created_at >= date_trunc('week', timezone('Europe/Paris',now())) at time zone 'Europe/Paris')
      order by s.user_id,s.score desc,s.duration_ms asc
    ), ranked as (
      select p.name,b.score,b.duration_ms,rank() over(order by b.score desc) as position,
        case rank() over(order by b.score desc) when 1 then 'Or' when 2 then 'Argent' when 3 then 'Bronze' else null end as badge
      from best b join bt_games_private.profiles p using(user_id)
      order by b.score desc,p.name limit 50
    ) select jsonb_agg(to_jsonb(r) order by r.position,r.name) into result from ranked r;
  end if;
  return coalesce(result,'[]'::jsonb);
end $$;

revoke all on function public.bt_games_get_profile(), public.bt_games_set_profile(text,boolean),
  public.bt_games_submit_score(text,integer,integer), public.bt_games_save_progress(integer,integer,jsonb),
  public.bt_games_get_progress(), public.bt_games_start_daily(), public.bt_games_answer_daily(text,integer),
  public.bt_games_leaderboard(text,text) from public, anon, authenticated;
grant execute on function public.bt_games_get_profile(), public.bt_games_set_profile(text,boolean),
  public.bt_games_submit_score(text,integer,integer), public.bt_games_save_progress(integer,integer,jsonb),
  public.bt_games_get_progress(), public.bt_games_start_daily(), public.bt_games_answer_daily(text,integer) to authenticated;
grant execute on function public.bt_games_leaderboard(text,text) to anon,authenticated;
notify pgrst, 'reload schema';
commit;
