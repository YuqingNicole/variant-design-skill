# Anonymous event counts (2026-12-26)

The owner approved counting the actions that matter to the business goal with an anonymous counter in the existing Supabase project, with no new vendor. Before this, the site measured nothing except search terms.

## What is recorded

The table `event_counts` holds one row per hour, event, language and path, with the number of times it happened (`hits`). There is no row per action.

| Event | Counted when |
|---|---|
| `copy_install_command` | The install command is copied with the button in the Connect dialog (in the header of every page, the home included), on `/docs/install` or on `/lab/workbench`. Also when a visitor selects this skill's install command and copies it by hand, which is the only way on `/skills` |
| `github_click` | A link to this project's repository is followed, including its releases and files. Issue links are not counted here |
| `submit_cta` | On `/submit`: a link that opens the GitHub submission form. On any other page: a link to `/submit`, the header and footer included |
| `sponsor_cta` | On `/sponsor`: the inquiry button, the GitHub inquiry link, or an inquiry sent. On any other page: a link to `/sponsor`, the footer included |

- `language` is `en` or `zh`. `path` has no language prefix, query or hash; an address with no page behind it, or in an unusual form, is stored as `/other`, and so are the few pages served from the app shell (such as `/lab/workbench`).
- The browser sends the event name, language and path. It sends no cookie, referrer or session, signed in or not. The database adds the hour (UTC).
- Not stored: visitor ID, account, IP address, user agent, or the text that was copied. Supabase's own access logs may still record the IP address and user agent of the request, as for any request; the privacy page says so.
- Only the production build on Vercel sends counts. Development, CI and previews send nothing.
- At most 2,000 counts an hour are kept for the whole site, the same limit as search terms. Counts older than 13 months are deleted when a later one is added.

## Reading the numbers

- They are actions, not people. One person who copies the command three times counts three times.
- Someone who presses the inquiry button on `/sponsor` and then sends the form counts twice. The number of inquiries sent is the row count of `sponsor_inquiries`.
- Bots that run scripts and click are not filtered out, and a script can call the public function directly. Treat a sudden jump as suspect.
- A copied command is not an install.

## Weekly counts by event and language

Run it in the Supabase SQL editor. Weeks start on Monday, UTC.

```sql
select date_trunc('week', hour, 'UTC')::date as week, event, language, sum(hits) as total
from public.event_counts
where hour >= date_trunc('week', now(), 'UTC') - interval '12 weeks'
group by 1, 2, 3
order by 1 desc, 2, 3;
```

To separate a started submission or inquiry from a click on the way there, keep only the page itself:

```sql
select date_trunc('week', hour, 'UTC')::date as week, event, language, sum(hits) as total
from public.event_counts
where (event, path) in (('submit_cta', '/submit'), ('sponsor_cta', '/sponsor'))
group by 1, 2, 3
order by 1 desc, 2, 3;
```

## Checks

- Migration, on a local PostgreSQL 17 with Supabase-like default privileges: `anon` can add a count but cannot read, insert into or delete from the table; `authenticated` cannot call the function; unknown events and malformed paths store nothing; 2,100 more calls stop at 2,000 for the hour; a row 14 months old is deleted by the next count.
- Production, after the migration was applied on 2026-12-26: a call with an unknown event through the public API returns 204, and reading or inserting into the table directly is refused (401). No valid count has been written there yet; check the first real one after the release.
- `tests/event-count.spec.mjs`: each action sends one count, the payload has exactly three keys and no identifying header, a failing counter does not affect the page, and development sends nothing.
- Home script, gzip, against a budget of 120 KB: 117.1 KB (en) and 117.8 KB (zh) in the CI build, unchanged; 115.7 and 119.1 KB in a production-mode build with counting and accounts on.
- `website/scripts/event-count.test.mjs`: the switch is on only for a build with `VERCEL_ENV=production`.
