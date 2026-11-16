-- Run in the OLD project's SQL editor and save the result as JSON.
-- It is the entire shared document: planner, prayers, dreams, memories,
-- money, music notes, settings and the two profiles.
select jsonb_pretty(data) as shared_universe
from public.universe_spaces
where join_code = 'PASTE_YOUR_JOIN_CODE';

-- Then, in the NEW project after both of you have signed up and one of you
-- has created the universe, paste that JSON into this statement.
-- Replace the join code with the one shown in Settings on the new project.
--
-- update public.universe_spaces
-- set data = $data$
-- { ...paste the exported JSON here... }
-- $data$::jsonb
-- where join_code = 'NEW_JOIN_CODE';
