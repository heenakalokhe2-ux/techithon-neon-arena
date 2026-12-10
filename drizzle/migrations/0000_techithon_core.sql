create type public.app_role as enum ('admin');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);
alter table public.user_roles enable row level security;
grant select on public.user_roles to authenticated;
create policy "own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.bootstrap_first_admin()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  end if;
  return new;
end $$;
create trigger on_auth_user_created_admin after insert on auth.users
for each row execute function public.bootstrap_first_admin();

create table public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  tagline text not null default '',
  description text not null default '',
  rules text[] not null default '{}',
  eligibility text not null default '',
  team_min int not null default 1,
  team_max int not null default 1,
  prize text not null default '',
  schedule text not null default 'To be announced',
  venue text not null default 'To be announced',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.events enable row level security;
grant select on public.events to anon, authenticated;
grant update on public.events to authenticated;
create policy "events public read" on public.events for select to anon, authenticated using (true);
create policy "events admin update" on public.events for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));

create table public.registrations (
  id uuid primary key default gen_random_uuid(),
  reg_code text not null unique default ('TK27-' || upper(substr(md5(gen_random_uuid()::text), 1, 8))),
  full_name text not null,
  email text not null,
  phone text not null,
  college text not null,
  department text not null,
  year_of_study text not null,
  event_id uuid not null references public.events(id) on delete restrict,
  participation text not null default 'individual',
  team_name text,
  team_members jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
create unique index registrations_email_event_uniq on public.registrations (lower(email), event_id);
create unique index registrations_phone_event_uniq on public.registrations (phone, event_id);
create index registrations_event_idx on public.registrations (event_id, created_at desc);
alter table public.registrations enable row level security;
grant select on public.registrations to authenticated;
create policy "registrations admin read" on public.registrations for select to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));

insert into public.events (slug,title,category,tagline,description,rules,eligibility,team_min,team_max,prize,schedule,venue,sort_order) values
('code-clash','Code Clash','Programming','Algorithms at lightspeed.','A high-intensity competitive programming contest. Solve algorithmic problems of rising difficulty against the clock and climb the live leaderboard.', array['Individual participation only.','C, C++, Java and Python are allowed.','Internet access is not allowed during the contest.','Plagiarism leads to disqualification.','Ties are broken by total submission time.'],'Open to all undergraduate and postgraduate students.',1,1,'₹30,000','Day 1 · 10:00 AM – 1:00 PM','Lab Block A',1),
('hackathon','Hackathon','Innovation','36 hours. One real problem.','A 36-hour build marathon where teams tackle real-world problem statements from industry partners and present a working prototype to judges.', array['Teams of 2 to 4 members.','Problem statements are released at the opening ceremony.','All code must be written during the event.','Open-source libraries are allowed with attribution.','Final pitch is 5 minutes plus 3 minutes of Q&A.'],'Open to students from any college or discipline.',2,4,'₹1,00,000','Day 1 · 9:00 AM → Day 2 · 9:00 PM','Innovation Hall',2),
('robo-wars','Robo Wars','Robotics','Steel. Sparks. Strategy.','Design and drive combat robots in an arena battle. Push, flip or disable your opponent within the knockout bracket.', array['Teams of 2 to 5 members.','Robot weight limit is 15 kg.','Wireless control only; no flame or liquid weapons.','Each bout lasts 3 minutes.','Safety inspection is mandatory before entry.'],'Open to engineering and diploma students.',2,5,'₹50,000','Day 2 · 11:00 AM – 5:00 PM','Central Arena',3),
('ai-innovators','AI Innovators','AI & ML','Train it. Ship it.','Build machine learning solutions on curated datasets and defend your model design, accuracy and real-world impact before a panel.', array['Teams of 1 to 3 members.','Datasets are shared 24 hours before the event.','Any framework may be used.','Evaluation covers accuracy, approach and presentation.'],'Open to all students with basic ML knowledge.',1,3,'₹40,000','Day 2 · 10:00 AM – 4:00 PM','AI Lab, Block C',4),
('web-warriors','Web Warriors','Development','Pixels meet performance.','A timed website development challenge. Receive a design brief and ship a responsive, accessible website before the buzzer.', array['Teams of 1 to 2 members.','Any framework or plain HTML/CSS/JS is allowed.','Brief is revealed at the start.','Judged on design, responsiveness, code quality and accessibility.'],'Open to all students.',1,2,'₹25,000','Day 1 · 2:00 PM – 6:00 PM','Lab Block B',5),
('cyber-quest','Cyber Quest','Cybersecurity','Capture every flag.','A capture-the-flag style cybersecurity challenge covering cryptography, web exploitation, forensics and reverse engineering.', array['Teams of 1 to 3 members.','Attacking the event infrastructure is forbidden.','Flag sharing between teams leads to disqualification.','Scoring is dynamic based on solves.'],'Open to all students.',1,3,'₹35,000','Day 3 · 10:00 AM – 3:00 PM','Cyber Lab',6),
('tech-quiz','Tech Quiz','Knowledge','Think fast. Answer faster.','A multi-round technology quiz spanning computing history, current tech, gadgets, startups and science, ending in a live buzzer final.', array['Teams of 1 to 2 members.','Written preliminary round; top 6 teams reach the stage final.','Mobile phones are not allowed.','Quizmaster decisions are final.'],'Open to all students.',1,2,'₹15,000','Day 3 · 11:00 AM – 1:00 PM','Seminar Hall',7),
('project-expo','Project Expo','Exhibition','Show the world what you built.','Exhibit your innovative hardware or software project to judges, industry experts and visitors throughout the fest.', array['Teams of 1 to 4 members.','A working prototype or demo is required.','Each team gets one stall with power supply.','Judging is based on innovation, impact and presentation.'],'Open to all students and recent graduates.',1,4,'₹30,000','Day 1 – Day 3 · 10:00 AM – 5:00 PM','Exhibition Ground',8);