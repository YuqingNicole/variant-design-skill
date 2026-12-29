# Search indexing: baseline and what changed (2026-12-25)

Goal: get the site's pages discovered and indexed sooner, and be able to measure the business goal (skill installs). The checks below ran on 2026-12-25 and 2026-12-26.

## Baseline

From Search Console, 2026-09-23 to 2026-12-23, as reported by the maintainer's coordinator (not re-read for this note):

- 205 impressions and 2 clicks, all on branded queries.
- Only the home page is indexed. `/zh`, `/inspiration/*`, `/skills`, `/docs` and `/zh/collections` are "URL is unknown to Google".
- `sitemap.xml` (914 URLs) had been pending for a month. It was resubmitted on 2026-12-25.

## IndexNow

After a push to `master`, `.github/workflows/indexnow.yml` waits until Vercel reports the commit deployed, then runs `website/scripts/indexnow.mjs`. Vercel reports here through a commit status and creates no GitHub deployments, so a `deployment_status` trigger would never fire.

- The script compares the live sitemap with the last one submitted, which is kept in the GitHub Actions cache. It sends new pages, pages whose `lastmod` changed, and pages that left the sitemap.
- The first run has nothing to compare with, so it sends every URL. The same happens if GitHub drops the cache, which it does after 7 days without use.
- An edit that does not change a page's `lastmod` is not noticed. To send everything, run the workflow by hand with `all` ticked.
- One submission runs at a time, with at most 10,000 URLs per call and 2 seconds between calls.
- A failure is a warning and never a failed job. The saved sitemap then stays as it was, so the next deploy sends the same changes.
- The key is public by design. It is in the script and in `website/public/<key>.txt`, and a test checks that the two match.

**Google does not take part in IndexNow.** Bing, Yandex, Naver, Seznam and others do. For Google, the sitemap in Search Console is still the way in, so this change alone will not move the baseline above.

### How to check that it worked

1. GitHub → Actions → IndexNow → the latest run. The run summary says how many URLs were sent and the HTTP status. 200 means accepted. 202 means received, with the key file still to be checked. A warning gives the reason when nothing was sent.
2. The key file: `https://variantdesign.xyz/<key>.txt` returns the key and nothing else.
3. Bing Webmaster Tools → IndexNow lists the received URLs, once the site is verified there. Nobody has checked whether it is.

A 200 or 202 means the URLs were received. It does not mean they were crawled or indexed.

Before release, a dry run against the live sitemap found 914 URLs to send. No real submission has been made: the key file is live only after this change is merged and deployed.

## The count in the home description

The live English description says "278 so far", and it is correct. The build computes it (`website/scripts/prerender.mjs`), `og:description` uses the same text, and tests compare it with the published list. The English home lists 278 references. The Chinese home says 488.

- The home feed leaves out the Videos page: 533 Chinese detail pages minus 45 videos is 488, and 298 English ones minus 20 is 278.
- English is lower because production leaves out references whose English is still marked draft: 235 of the 533.

So nothing was changed here. Reviewing the draft English is what raises the English number, and it also adds English pages that can be indexed. A search for other hard-coded library counts in the site's page copy, `index.html`, the manifest and the READMEs found none.

## Analytics

The site loads no analytics. "PostHog" and "Plausible" appear in the home page's HTML because both are entries in the library. The privacy page says that no analytics script is loaded, and that the page will change before one is. So no events were added: the maintainer has to choose a tool and approve the privacy wording first (`TODO.md` group 7, B1, B4 and B5).

The events wanted are: copy the install command, open the GitHub repository, the submit-work button and the sponsor button. Until they exist, installs that start on the site cannot be measured.

## Redirects

| Request | Hops |
|---|---|
| `http://variantdesign.xyz/` | 308 to `https://variantdesign.xyz/` |
| `https://www.variantdesign.xyz/` | 308 to `https://variantdesign.xyz/` |
| `http://www.variantdesign.xyz/` | 308 to `https://www.variantdesign.xyz/`, then 308 to `https://variantdesign.xyz/` |

The last one cannot become a single hop in `vercel.json`. Vercel sends HTTP to HTTPS on the same host before the project's own rules apply, and its documentation says this "can't be disabled" ([Encryption](https://vercel.com/docs/cdn-security/encryption)). It would take a different service in front of `www`. Two permanent redirects are something search engines follow, so this was left as it is.
