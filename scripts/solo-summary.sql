-- Completed weeks for the retained, opted-in plays. No identifiers or free text.
SELECT school, week, COUNT(*) AS completed_plays
FROM solo_weeks
GROUP BY school, week
ORDER BY school, week;

-- Selected action counts. Story beats and exams do not count as choices.
WITH actions AS (
  SELECT w.week, json_extract(e.value, '$.id') AS event_id
  FROM solo_weeks AS w, json_each(w.events_json) AS e
), cards AS (
  SELECT week, CASE
    WHEN event_id LIKE '%-preparation-%' THEN 'preparation'
    WHEN event_id LIKE '%-study-%' THEN 'study'
    WHEN event_id LIKE '%-meeting-%' THEN 'meeting'
    WHEN event_id LIKE '%-life-%' THEN 'life'
  END AS card FROM actions
)
SELECT week, card, COUNT(*) AS selections
FROM cards WHERE card IS NOT NULL
GROUP BY week, card
ORDER BY week, card;

SELECT date(created_at, 'unixepoch') AS utc_day, COUNT(*) AS submissions
FROM solo_feedback GROUP BY utc_day ORDER BY utc_day DESC;
