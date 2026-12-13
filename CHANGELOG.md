# Changelog

## Unreleased — Parent Voices uploads

- Route the existing video QR and links to the signed-in Google upload form. Remove the Dropbox request and permission-only handoff from the website and analytics. Keep earlier consent records distinct and offer private contact without Google.
- Checked the signed-in Google form without submitting. Independent campaign and UX reviews led to private completion for earlier contributors and clearer permission wording. Local validation passed 157 Python and 49 Node tests and the 153-file public site check.

## Unreleased — UK Parliament petition

- Feature the open UK Parliament petition on Home and Get involved; keep Richmond’s closed petition and its verified figures in the historical record. Add a dated Campaign updates entry without removing the earlier moderation record.

## Unreleased — 7 December school cuts rally

- Record the advertised 7 December demonstration on Campaign updates as accessible text with the approved original flyer. Attribute the organizers and do not imply the event took place.

## Unreleased — York House rally video on Home

- Feature the campaign’s 12 November rally video on Home, with a direct YouTube watch link, then the council petition button. Keep the 14 October campaign film, media links and transcript at the existing share permalink.
- Use Richmond’s verified 24 November closure date in the active campaign routes. Keep the council’s dated signature record and the separately verified Parliament moderation link visible after closure, with the live online-signature refresh retired.
- Independent campaign and evidence reviews confirmed the featured source, retained film and petition wording. Independent UX review checked the finished layout at 320 and 1440 pixels with light, dark and no-script variants. A native iPhone 17 Pro running iOS 26.5 verified opening the film disclosure by touch. Homepage smoke, privacy and security, Node unit, manifest and navigation checks passed locally. Hosted checks and live verification are recorded in the release pull request.

## Unreleased — legal fund wording

- Record the campaign’s 11 November Letter Before Action in the legal fund update and use time-neutral wording beside the donation link.

## Unreleased — group photo in the 12 November rally update

- Replace the interview still in the dated York House rally entry with the full, uncropped group photograph. Serve two local image sizes and keep the original event date, the direct link, the homepage illustration and the October photo.
- Remove the unused interview stills from the site bundle.

## Unreleased — homepage rally illustration

- Replace the homepage interview still with a wide illustration based on footage of the 12 November York House rally. It shows the crowd and placards with faces drawn indistinctly, and the caption identifies it as an illustration. Keep the existing hero layout, petition actions and dated rally update.

## Unreleased — petition signatures and rally imagery (23 November)

- Make the separately dated combined council total the homepage card’s display numeral: 529 signatures, including 223 on paper, checked 13:12 GMT on 23 November 2026. Keep online-only refreshes in a smaller, separately dated line that cannot overwrite or recalculate the combined snapshot. Remove the online percentage, progress meter, remainder and 1,000-signature goal emphasis; retain the committee’s 500-signature threshold explanation.
- State that the separate UK Parliament petition is awaiting checks and is not open for public signatures yet, with a dated official status link. Keep the council signing route and 13/14 January expiry guards.
- Replace the homepage’s ladybird photo with a reviewed adult-interview still from the 12 November York House rally, using responsive 480/720 images and accurate alt text, dimensions, event date and supplied-video provenance. Add the same still inside the existing dated rally update. Keep the October rally photo, Ram film, transcript and recruitment routes intact.
- Update the existing card styling and design cache version 2026112301 throughout the generated pages. Add only the two reviewed JPEGs to the public allowlist; source media and processing material remain private.
- Independent campaign, evidence and rendered UX reviews of the actual implementation are complete with findings resolved. Local privacy/security, generator, unit and affected browser checks are recorded in TESTING.md. Exact-revision hosted checks and verified deployment remain release gates.

## Unreleased — 12 November decision, petition total and campaign updates

- Replace "next-stage vote is 12 November" with the decision in both the static homepage status and `home-stage.js` (cache version `2026112001`): the committee approved publishing statutory notices proposing closure on 31 August 2027; the final decision is planned for April 2027. Historical date branches remain.
- Homepage petition tracker: refresh the dated fallback to 306 online (529 total minus 223 paper, council page checked 17:51 GMT, 20 November 2026) and add a separate dated "529 signatures in total, including 223 on paper" line outside the elements an online-only refresh rewrites or hides. The online goal of 1,000 is unchanged. Repair the collector's parser for the council's combined total/paper sentence, retaining its identity, date, bounds and ambiguity guards. The compatible Worker was deployed and its read-only endpoint verified to return 306 online; existing method/origin guards passed without recording an analytics event.
- Dates: `#next-committee` now records the decision, the council's 338-response consultation summary (91.7% strongly opposed) and the next stage (at least four weeks for representations once notices are published; dates not yet published). The leaflet timetable stays verbatim with a dated caveat. Get involved's closed response stage and the homepage press note match.
- Campaign updates: newest-first entries for the national petition awaiting Parliament's checks (status link only, no signing action), MyLondon's 18 November article, the committee decision with the dated petition total and an attributed campaign position, and the 12 November rally as a past event reusing `#next-rally` with the travel invitation retired. The recovery entry links Appendix 5 and the 22 October recovery film, qualified as made before the committee approved the statutory stage. Shortcuts point to the new entries; the October rally photo keeps its own label. No rally photo is added in this change.
- Add the organiser-supplied campaign Instagram to the "Amplify the campaign" footer row on every standard page through the navigation generator. Parent Voices and Open Day links stay in their separate row.
- Update the `committee-november-2026` source record, its Evidence card and the exported closure-status caveat in `sources.csv`.
- Independent campaign/evidence and UX planning and actual-diff reviews informed the change (recovery qualifier wording; `#respond [data-stage="closed"]` selector; total kept separate from the online tracker). Rendered mobile, desktop, no-script and doubled-text review found no remaining regression; 20 independent journey checks passed. Complete hosted checks and website deployment remain release gates. Native Safari was unavailable through computer use: neither the Simulator bundle nor the selected Xcode installation's Simulator app could be opened. Local checks and limits are recorded in TESTING.md.

## Unreleased — 12 November rally time correction

- Correct the 12 November rally start to 6pm, as confirmed by the owner, in both the displayed invitation and machine-readable time. Date the rally note and Campaign updates page 11 November 2026.
- Lead-agent evidence review: this is a confirmed factual correction; the committee meeting remains listed separately at 7pm. The existing gathering-point and access qualification is retained.
- Update the existing rally browser expectations. All eight focused browser cases pass across iPhone/desktop WebKit and Android/desktop Chromium, with scripts enabled and disabled. All 157 Python checks, 44 Node checks, navigation freshness and 148-file public validation pass. Complete hosted checks and deployment verification remain release gates.

## Unreleased — November events and legal fund

- Add a voluntary GoFundMe handoff for the parent-led legal fund on Get involved, preserving the petition, letter and parent-video order and separating it from school/PTA fundraising. No payment form or external embed is added.
- Correct the 12 November campaign rally to 6:30pm. Link the published committee agenda/report, distinguish the next consultation stage from final determination, and add dated petition, legal-fund and 28/30 October press updates.
- Refresh the homepage’s dated petition fallback to 296 online: the council showed 519 total including 223 paper at 12:47 GMT on 5 November. Keep the online campaign target distinct from the committee referral threshold, which has been passed. The existing aggregate collector rejects the changed paper-inclusive source paragraph, so the clearly dated fallback remains available; no collector deployment is included.
- Update current status and no-script deadline fallbacks; retain the original leaflet timetable with its attribution and explain its date wording alongside the newer report.
- Independent campaign, evidence and UX planning reviews informed placement and source wording. Independent actual-diff campaign/evidence reviews and mobile/desktop/no-script UX review passed. Native iPhone 17 / iOS 26.5 Safari rendering was inspected; touch, keyboard and external-link Back behavior passed in browser emulation. Python 157/157, Node 44/44, navigation freshness and 148-file public validation pass. Exact-revision browser checks and deployment verification remain release gates.

## Unreleased — riverside poster redesign

- Restyle every page with the owner-approved riverside poster system adapted from the Kikin style on Refero Styles: forest masthead and bands, cream canvas, meadow-green primary actions with a forest edge, Archivo extra-condensed headings and Instrument Sans text, a Parent-led campaign · Independent badge, a sticker photo caption and a Kew riverside illustration. Add DESIGN.md and point AGENTS.md at it.
- Self-host both fonts under the SIL Open Font License and allow them with `font-src 'self'` in the security policy. Recolour the favicon to the new campaign mark and set the browser theme colour to forest.
- Content, links, anchors, Menu entries, action order, permissions and no-script behaviour are unchanged. Protected first-screen actions keep or improve their arrival positions. Fonts and the illustration are preloaded so Back returns to the same reading position.
- Back to a page opened at a fragment, such as a shared brief's `#reply`, no longer jumps to the fragment before returning to the reading position in WebKit. The current site already did this for about two frames. `navigation.js` now restores the position during `pageshow` and again after WebKit's queued fragment scroll, keeping its two-frame correction. Its cache version moves to `2026103001` on every page, along with the shared assets that use the same version.
- Independent campaign and UX reviews' findings were corrected and rechecked. Tests now serve the new public files, pin the new palette, read heading wording rather than CSS case, and cover the Get involved petition at 320 × 568, the Dates deadline at 1440 × 900, the Play focus ring, printed status text and a replay of WebKit's queued fragment scroll after Back. The film poster check waits for its lazy image to load before decoding. Hosted checks and live deployment remain separate release gates.

## Unreleased — campaign YouTube channel

- Add the new campaign YouTube channel beside TikTok and X in all 23 standard footers, with its icon, visible label and distinct accessible name. Preserve the separate Parent Voices recruitment link.
- Independent campaign planning and actual-diff/rendered UX review found no remaining issue. Baseline homepage smoke 10/10, focused social/footer browser cases 67/67, Python checks 157/157, Node checks 44/44 and 140-file public validation pass. Current-revision hosted checks and live verification remain release gates.

## Unreleased — tighter recovery letter

- Condense the 21 October letter, removing repeated recovery arguments while preserving its opening, personal account, quotation and qualification, and closing request. Move detailed capacity comparisons and recovery-assessment scope into the existing supporting note. Keep the letter’s permanent link and sharing controls.

## Unreleased — staff video letter

- Add the owner-requested staff video to Community letters, credited as Staff voice and framed as a personal account and opinion, with the existing player, permanent link, sharing and removal routes. Generate the matching no-script watch link.
- Lead-agent evidence review checked the exact YouTube title and description; no new layout, navigation or interaction. Publication requested by the owner on 22 October 2026.
- Verification: 157 Python checks, 44 Node unit checks, 24 focused video-letter browser cases and 140-file public validation pass; generated fallback and whitespace checks pass. Hosted checks and live deployment are separate release gates.

## Unreleased — letter sign-off correction

- Remove the mistakenly added AI sign-off from the 21 October letter and its no-script copy, as requested by its author. The letter’s wording and sharing controls are otherwise unchanged.

## Unreleased — individual letter sharing and recovery letter

- Publish the owner-approved 21 October letter asking for supported recovery, with its funding note and public source links as supporting material. Keep the meeting account, personal interpretation and requested commitments distinct.
- Add Share to each written/video letter: native sharing sends a neutral title and canonical letter link; clipboard and selected manual-copy fallbacks remain available. Cancellation copies nothing. Existing attribution, report/removal and permission choices remain.
- Generate readable no-script written letters alongside video links, preserving permanent fragments. No new public data fields or providers.
- Local verification: 65 focused browser cases, 157 Python checks, 44 deadline/backend unit checks, 140-file public validation and whitespace checks pass. Native iPhone 17 / iOS 26.5 Safari on an isolated preview opens the correct Share sheet and cancels back without a copy notice. No message or test submission was sent. Independent campaign/evidence actual-diff reviews passed; rendered UX actual-diff reviews passed; exact-revision hosted checks remain the release gate.


## Unreleased


### Campaign social profiles — 20 October 2026

Add “Amplify the campaign on our socials” to all 23 standard page footers, with labelled TikTok and X icons linking directly to the campaign profiles. Keep school visits and Parent Voices in their separate existing row. Static links need no scripts or embeds; refresh the shared footer stylesheet cache version. Preserve the recruitment-only `/visit/` handoff. Further platform links await confirmed campaign destinations. Independent reviews and local verification are recorded in TESTING.md; no live release is claimed.

### Contribution order — 19 October 2026

Move Record a parent video directly after Write a community letter, retaining a standalone Discover the school label and the same recruitment-only content and permissions. Move Offer an idea or help after sharing and visit downloads so it is the last current-action card. Preserve existing anchors and the closed consultation reference beneath the actions. Update no-script, keyboard, destination and Back regression coverage; verification and publication are recorded separately.

### Current actions first — 19 October 2026

- Put the verified 13 January 2027 petition closing date on its button and retain eligibility/account requirements in a shorter paragraph. Shorten the page introduction and give councillor/MP lookups their own descriptive buttons.
- Move the closed consultation notice to the bottom, preserving its incoming anchor, timetable and response-checklist download. Current no-script HTML now shows the closed stage; historical open-stage ordering still works with scripts.
- After the petition closes, change both its heading and action to viewing, keeping the dated closure visible and preserving focused/pressed targets. Refresh changed asset versions and maintained page metadata.
- Independent campaign/UX reviews and verification are recorded in TESTING.md and the release pull request. No improved action-taking rate is claimed.

### Visual contribution cards — 19 October 2026

- Get involved replaces the story, help and sharing paragraphs with custom SVG icons, explicit action buttons and shorter prompts. Writing goes directly to the existing letter composer, with reading kept visible.
- Recruitment videos and Open Day QR downloads have their own Discover the school section. The video card describes the existing permission-first route and possible automatic publication after checks. Campaign/recruitment downloads and old anchors remain distinct.
- Preserve the untouched composer’s visible arrival position when a slow Letters feed arrives, extending the active-writer safeguard without moving focus. Refresh the letter renderer’s cache version.
- Independent campaign and rendered UX reviews found no remaining issue. Refreshed browser/native verification and hosted deployment evidence are recorded in TESTING.md and the release pull request. No improved submission rate is claimed.

### Video letters ready to play — 19 October 2026

Load video-letter players with the Letters page, with playback still requiring Play. Remove the extra paragraph and Load/Close buttons, retain direct watch/privacy/removal links and update the privacy notice. Preserve an active writer's screen position when a delayed feed arrives in Safari. Refresh the Letters asset versions and generated no-script fallback. Verification and deployment are recorded separately.

### First complete video letter — 19 October 2026

Add an owner-approved complete video letter to the existing newest-first Community letters feed, using the contributor’s generic credit and a factual editorial introduction. The matching YouTube upload is Unlisted and permits embedding; the separate recruitment excerpt remains unchanged. Player loading is deliberate and the direct-watch/removal routes work without JavaScript. The navigation generator preserves the new renderer/style versions for returning readers. Checks and actual deployment evidence are recorded separately; this entry alone is not a release receipt.

### Video-letter feature refreshed — 19 October 2026

Resume the existing draft feature against the current site, preserving homepage media/security and browser-harness protections. Version the changed letter renderer and styles so cached older scripts cannot reject the new optional video field. Clarify the privacy notice’s deliberate player-loading behaviour. No recording is added and this is not a deployment.

### Video letters in the Community letters feed — 16 October 2026

Prepare an optional, strict YouTube-ID video-letter card within the existing newest-first Letters feed. It uses a click-to-load privacy-enhanced player, a persistent YouTube link, a generated no-JavaScript watch/removal fallback and video-specific attribution. The ordinary written-letter route and its permissions remain unchanged. No recording or contributor details have been added to the public feed, and this source change is not a release.

### Revised audio on the unlisted YouTube copy — 18 October 2026

- Point the homepage's YouTube sharing link to the revised music/effects upload and remove the voice-only qualifier. Preserve the existing native player, downloads and dated retirement guards.
- Keep the earlier unlisted upload available for existing shared links, with a description pointing to the replacement. Provider publication/playback and website deployment are verified separately in the release record.

### Campaign video music and quieter effects — 18 October 2026

- Restore the original music and effects in both website video formats. Reduce selected effect bursts by 4–6 dB and the loud page turn by 12 dB, with smooth gain ramps. Keep narration timing and copy the original encoded picture/captions unchanged.
- Version all website video requests and restore accurate download sizes. Remove the website's voice-only label; identify the existing unlisted YouTube upload as the voice-only version.
- Independent campaign and rendered UX actual-diff reviews found no remaining issue. Audio signal checks, automated transcription and passing local checks are recorded in TESTING.md. Subjective listening quality has not been assessed; hosted checks and verified deployment remain separate release gates.

### Recent press interviews and rally timing — 18 October 2026

- Add the campaign's 15 October South West Londoner interview update and its attributed report of further 16 October interviews following the arranged Richmond Nub News visit. Keep interviews distinct from published coverage and retain the earlier article links and anchors.
- Point Media updates to the newest interview entry. Add the campaign's approximate 6:45pm rally finish and the official 12 November, 7pm committee listing, retaining planned-event and gathering/access qualifications.
- Specialist review and verification results are recorded in TESTING.md and the pull request; this entry does not establish deployment.

### Petition counter runtime compatibility — 18 October 2026

- Use Cloudflare-supported manual redirect handling for the fixed council fetch; reject non-success responses before reading or caching the count. Keep the dated fallback, exact source, timeout, payload bounds and aggregate-only cache.
- Add a redirect refusal regression and verify the exact handler in Cloudflare’s temporary remote runtime with successful source reads and cache hits. Public website asset bytes are unchanged.

### Campaign updates and video follow-through — 18 October 2026

- Publish narration-only soundtracks in both Ram film formats. Copy the original H.264 picture streams unchanged, preserving animation and captions; encode the existing clean narration at −16 LUFS / −1.5 dBTP. Version media requests so returning visitors receive the new sound.
- Restore a petition action immediately below the player, with the same eligibility/account/date and London-date retirement as the hero. Add native sharing, clipboard/manual-copy recovery, MP4 downloads and an unlisted YouTube viewing link. Retire every enhanced video-sharing route after the published petition deadline.
- Add local Campaign updates links to the recovery proposal, existing media coverage, the approved rally photograph and the dated 12 November rally plan. Attribute the proposal's financial prospects to the campaign and the planned rally to the 14 October briefing; do not imply council acceptance, a confirmed gathering point or venue access.
- Add an online-only petition tracker after the hero eligibility note: dated council snapshot, campaign goal of 1,000, first campaign milestone of 500 and a bounded functional read through the existing no-log Worker. Cache only the aggregate/source/check time for 15 minutes; preserve the dated fallback on failure and retire active targets after the petition deadline. Explain the functional request in Privacy.
- Independent campaign, evidence and rendered UX planning/implementation reviews completed; the sharing-expiry finding was corrected and narrowly rechecked. Completed checks and remaining hosted release gates are recorded in TESTING.md and the pull request. This entry does not establish deployment.

### Homepage petition and video simplification — 17 October 2026

- Keep one homepage petition button and one visible closing-date/eligibility/account note in the hero; remove the duplicate invitation below the video.
- Use “Campaign video” and “Play video”. Keep the duration/Ram credit and a short dated personal credit; move full attribution into the closed “Transcript” disclosure. Preserve the recording and burned-in captions.
- Show a direct video link only after playback fails, with Retry and the matching portrait/landscape file. Retain native poster fallbacks without working scripts and January expiry retirement.
- Independent campaign and UX planning reviews informed the change; campaign actual-diff and rendered UX reviews found no remaining issue. Local checks and release status are recorded in TESTING.md and the pull request.

### Portrait homepage film and shorter introduction — 17 October 2026

- Use Ram’s approved 4:5 film/poster on screens up to 700px, retaining the landscape cut above that width. Preserve deliberate loading, responsive static/download fallbacks, captions/transcript, native controls and expiry; rotation/resizing does not restart or change the playing source.
- Remove the closed-response sentence from the homepage introduction while retaining proposal/conditional decision wording, existing response guards and dated information elsewhere.
- Independent planning/implementation reviews completed. Actual local checks are recorded in TESTING.md; hosted gates and live deployment remain separate release checks.
- Make historical response-journey tests use explicit dates while preserving closed-stage overrides, extra-tab coverage and timer checks. Keep continuous rotation playback and separate pause/seek regressions.

### Ram-narrated homepage campaign film — 16 October 2026

- Add the owner-approved 85.5-second landscape petition film after the existing hero/photo, with a still, deliberate playback, native controls, captions, a transcript and the full Ram/personal-capacity credit. Preserve hero actions and recruitment separation.
- Publish only the finished film and poster; allow same-origin media on the homepage and retain blocked frames/external media. Keep direct-file and failed-script recovery, date-aware petition/consultation wording and post-deadline retirement with current council links.
- Independent planning/implementation reviews and actual local checks are recorded in TESTING.md. Hosted checks, deployment and live verification remain separate release gates.

### Campaign milestones — 16 October 2026

Add three concise entries to Campaign updates: the 16 October consultation response deadline, submission of the parent volunteers’ costed recovery plan on 16 October, and the BBC News article published on 15 October. Keep the deadline wording tied to its exact date and link to the existing current-response details, so the entry remains useful as history after the deadline. Record submission as a proposal for consideration without claiming acceptance or publishing model figures. Retain the earlier BBC television entry and all existing update anchors. Independent campaign, evidence and UX planning reviews completed; the evidence finding was resolved by omitting an unconfirmed recipient. Independent campaign/evidence actual-diff and rendered UX reviews found no remaining actionable issue. Local checks pass: 151 Python tests, 41 Node tests, five generator freshness checks, 132-file public validation and 16 focused browser cases. Rendered WebKit checks cover 320px light, 390px dark, 1440px light and 320px without scripts. Hosted release checks and live publication remain to be verified separately.

### Parent Voices testimonial notice alignment — 15 October 2026

Align the testimonial page and privacy notice with the planned v4 Google and Dropbox choices: separate affirmative AI processing, possible automatic YouTube release after checks, and a meaningful excerpt of a longer school-life testimonial. Keep this intake for school-life recordings; closure-focused video letters and website embedding still require a separate dated exact-recording agreement. Preserve all earlier v1–v3 permission scope and the independent media and paid-ads choices. Provider rollout and live verification remain separate steps.

### Parent Voices video privacy notice — 15 October 2026

Explain the conditional AI-assisted review, VEED editing and YouTube release workflow, including separate dated permission for the exact recording and for website embedding or a public excerpt. Clarify that the current form alone does not grant these extra uses, earlier permissions retain their scope, Unlisted letters remain shareable, and withdrawal covers the website embed. Keep the parent-testimonial submission page focused on school discovery and retain its existing provider route. This is a notice/source change; it does not attest rollout readiness or process any submission.

### BBC television appearance — 14 October 2026

- Add the owner-confirmed live BBC appearance on 13 October at 6:30pm to Campaign updates, with the dated BBC iPlayer bulletin link labelled as the full programme and limited availability. Lead-agent evidence review keeps the claim within the owner’s account; playback availability could not be verified. Retain existing update anchors and newest-first order. The merged release exposed a WebKit lazy-image test race: wait for the existing rally photograph to load before decoding it, retaining decoding, alt-text and 4:3 checks. Also await the intercepted provider document before testing direct next-steps navigation, matching the adjacent test’s existing boundary. Release checks and publication evidence are recorded in the release PR.

### Approved preview rally photo — 13 October 2026

Bring the existing approved Sites preview's York House rally entry and original photograph into the production candidate. Date, conversations with council members and face permissions were confirmed during preview creation. Retain the full 4:3 photo and neutral caption without implying council endorsement or a turnout total. The home page remains concise. Source verification and checks are recorded in the release PR.

### Petition deadline countdown — 13 October 2026

Add the same days-left styling as the council response to the existing Sign the petition note, counting London calendar days until 13 January 2027. Retain the fixed date and eligibility, final-day/expired states, no-script fallback and stable touch/keyboard handoff. The council's petition page was retrieved again and confirms 13/10/2026–13/01/2027. Petition-link opening analytics already exist in this PR; deploy the additive backend labels before releasing the site. The owner approved production deployment once required current-revision checks pass. Completed checks and release evidence are recorded in TESTING.md and the PR.

### Supporting research without duplicated campaign actions — 13 October 2026

Keep useful research as maintained secondary pages below the concise landing page, removing blanket archive warnings from those destinations. Add a focused six-question page with the original sourced articles; retain financial figures, alternatives, historical cases and their source dates/limits. Remove repeated campaign introductions and generic response/preparation/contribution blocks from research, using Dates and Get involved for current actions. Keep eight contextual funding feedback routes with one privacy/routing explanation. Old Options anchors reveal only their current handoffs, and recruitment remains separate.

Update navigation/SEO/public-file validation for six maintained supporting pages and six actual archives. Extend automatic all-page coverage to the new Questions page; preserve source controls, full-page/print state, native no-script details and old-link recovery. Add the Questions analytics label, which must be deployed to the backend with a future live release. Independent campaign/evidence implementation findings are resolved; actual rendered UX and verification are recorded in TESTING.md. This updates PR #47 and its separate Sites mockup; it does not publish to the campaign domain.

### Optional supporting research restored — 13 October 2026

Added a closed Supporting research & alternatives footer section after press and About/appearance. Restored dated-reference access to the six council questions, evidence and sources, finances and closure costs, ways to keep Kew open and historical school cases. The hero, main actions and five-page Menu are unchanged. Destination archive notices remain; the publication guard allows only five declared reference routes in this homepage footer. Verification is recorded in TESTING.md.


### Retain the concise landing page — 13 October 2026

Moved the added “Why keep Kew Riverside open” section unchanged from Home to About after owner feedback on the team preview. Retained the five-page Menu and homepage actions. Old homepage case anchors continue to About. This is a PR and Sites-preview correction, not a live campaign-domain deployment. Verification is recorded in TESTING.md.


### Slim five-page campaign site — 13 October 2026

- Reduce the live site to five Menu pages: Home, Dates, leaflet & FAQs (`dates.html`), Get involved (`get-involved.html`), Campaign updates (`updates.html`) and a shorter About & contact, plus the existing Discover the school group. Retire the header participation tiles and live-page "On this page" choosers; the wide-screen header shortcut is Get involved.
- Home: rename Help the campaign to Get involved (now `get-involved.html`) and add a three-point "Why keep Kew Riverside open" section with its caveat. From 17 October 2026 (London date) hide the Respond button and its note so the petition leads; the intro still states the proposal and the conditional next steps, and the petition note drops its consultation reminder.
- Dates, leaflet & FAQs moves the response deadline, the council's leaflet and two FAQs and the leaflet's verbatim timetable onto a live page. Get involved gathers Respond (form, leaflet email and postal routes, checklist), the petition, councillors and MP, letters, parent testimonial videos for families choosing a school, ideas, and the homepage and Open Day visit QR codes; `campaign.js` swaps both pages' open and closed consultation blocks after the deadline and moves the petition above the closed note on Get involved.
- Campaign updates lists six dated entries verified against public sources or the site's own records (petition, news coverage, records received, Full Council questions, Parent Voices, community letters).
- Archive `proposal`, `faq`, `understand`, `evidence`, `options`, `lessons`, `lessons-sources`, `rally`, `supporters` and the fundraising briefs in place: generated dated banner, an Archived label that stays in view on deep links (also without scripts), an archive date in the wide-screen status strip and `noindex,follow`; removed from the sitemap and footers; `check_site.py` rejects live links to them, including from the response checklist's source. Rebuild the response checklist PDF without its six links to archived evidence pages. Replace the archived supporter form with a pointer to the petition. Retarget live task-page links and four homepage legacy routes to the new pages.
- Fix footer link regeneration, which had stopped matching after the footer discovery row was added.
- About: replace the request for existing organising efforts with a neutral contact line; other people's roles are described only with their agreement.
- Add analytics labels for the new pages and the petition (deploy the worker's `labels.json` before the site). Update tests deliberately for the new shell and journeys; checks actually run are recorded in TESTING.md and the pull request. Not yet deployed.

### Community letter — 13 October 2026


### Hourly statistics and mobile operator dashboard — 13 October 2026

- Hourly page-open totals: independent all-page receipt-hour counters, updated first-visit notice, v5 scope with v1–v4 choices preserved, and no hourly browser/device/referral breakdown. Private dashboard adds a narrow Mobile tab with in-cell bars; daily chart/data sources remain. Eight SQLite backend checks and 150 Python validation checks pass. All 368 analytics cases are verified across four browser engines (364 initially passed; four exact choice-version expectations were updated and rechecked). Independent privacy/evidence and rendered 320×568 WebKit UX reviews have no remaining findings. [PR #49](https://github.com/ystoneman/savekewriversideprimaryschool-site/pull/49) passed every current-revision hosted browser batch and required gate. The merged production run also passes, reusing verified browser evidence. All 19 changed public assets match the checked release. The existing Cloudflare collector was deployed with logs disabled and unchanged retention. A controlled ordinary-Chrome visit and reload each incremented the hourly/page counters while the daily browser estimate stayed unchanged; the native Sheet’s counts, timestamp and populated bars match the fresh source. The three-hour automation retains its existing interval and sharing. Native iOS Simulator verification was attempted but its window became unavailable; phone WebKit emulation and Google-rendered desktop Sheet checks are recorded separately.


- Add one eligible community letter with the author's submitted wording and display name, labelled AI screened. Publication and the optional one-time notice remain pending until the canonical and compatibility releases are verified.

### Petition details and school-discovery Menu — 13 October 2026

- Add a concise first-time visitor introduction to every homepage deadline state: Richmond Council’s proposed 1 September 2027 closure remains undecided, and supporters seek time to test costed recovery and sustainable alternatives. Keep the no-JavaScript and post-deadline wording explicitly dated, preserve the link-free hero and four existing homepage actions, and leave the Open Day route separate.

- Add the verified Richmond e-petition to the Parent action plan with borough eligibility, dates, petitioner attribution and a reminder that signing does not replace the official consultation response. Add a separate Discover the school Menu group; keep Parent Voices visible on the video page and route Open Day booking through the recruitment-only `/visit/` handoff, now pointed at the verified registration form.

### Mobile homepage menu width — 13 October 2026

- Keep the homepage Menu panel as wide as its mobile header when the analytics notice positions its wrapper at button width. This fixes clipped links and sideways scrolling, including after dismissing the notice. Bump the homepage stylesheet version for cached visitors.
- Add regressions for fresh/dismissed analytics, script/no-script, every menu link, keyboard Escape/focus and navigation at 320/390/700/820/1440px. The two analytics-state cases fail on the previous CSS; all 16 new cases pass across Chromium and WebKit. Chromium subpixel vertical scrolling has a 1% viewport tolerance; horizontal overflow and link bounds remain explicitly checked.
- Independent UX planning and actual-diff/rendered review found no remaining issue. Local validation: 149 Python checks, 29 Node checks and 124-public-file staging pass. Full hosted checks and verified deployment are recorded in the release pull request.

### Homepage petition and visible footer links — 13 October 2026

- Add Sign the petition as a main homepage action alongside Help, retaining the official response first. State Richmond borough eligibility, Richmond Account requirement, the separate consultation response and the petition’s published 13 January 2027 closing date. After that date, scripts label the same destination View the petition; the no-script invitation retains its dated qualification.
- Add a visible Parent Voices YouTube icon/link and Visit our Open Days link to every public content-page footer, including Home outside the More pages disclosure. Label the parent-run channel explicitly and keep school-visit wording free of campaign participation requests.
- Preserve the shared Menu, former anchors, forms and existing campaign routes. Review, checks and deployment evidence are recorded in the release pull request; this entry does not claim publication.


- Replace the campaign contact email on the homepage, press route and About page with `savekrps@gmail.com`; keep the existing contact placements and campaign/recruitment separation. Verification and publication evidence will be recorded in the release pull request.

### One Menu, council dates and documents — 13 October 2026

- Use the same Menu on the homepage as on every other page. Add Council dates & documents after Proposal & dates; remove Questions for the council from the Menu. Add Our case for Kew to every footer. Bump the shared navigation version.
- Add a visible Council timetable and documents section to Proposal & dates: the response form's 16 October 2026 deadline and official response link, the consultation leaflet, both council FAQs and the council page, then the leaflet's timetable table reproduced verbatim (PDF page 7).
- Retitle two options: "Help build a costed alternative to closure" and "Help plan fundraising" (summary keeps "No donations are being collected yet"). Replace remaining "keep teaching at Kew" wording on Options' intro.
- Archive the early question list on Evidence in place: dated note, statuses labelled "Open at 8 Oct 2026", named once as Archived questions in the section chooser; every anchor retained. Point Evidence's top action, its introduction and About's press links at the council documents instead; start Our case's route list with them instead of the archived list. Rename the homepage footer disclosure "More pages, about & appearance" so its page links are discoverable.
- Update protected-journey tests deliberately for the shared Menu and the new routes; add arrival, no-script, keyboard and option-title checks. Local and hosted results are recorded in the pull request. Not yet deployed.

### Campaign-led openings and deduplication — 12 October 2026

- Lead Evidence with the keep-open position and let its findings add evidence. Replace repeated pitch text with source provenance and retain one exposed alternative-viability qualification.
- Lead Lessons with selected examples of stopped proposals and three named, usable findings. Keep selection, long-term recovery, rural/faith-school and petition-effect limits alongside the claims; retain the complete case records and citations.
- Ask for realistic alternatives to be assessed on Options before explaining their requirements. Remove repeated general warnings while retaining option-specific safeguards, official response and direct family/school routes.
- Put About's purpose first; shorten FAQ's redundant introduction and financial repetition, Letters' origin-recovery notice and source-card review boilerplate. Keep consent, source dates, search terms and original targets.
- Independent campaign/evidence planning and actual-diff reviews completed; the evidence review's agreement-scope correction was applied. Rendered UX and local verification are recorded in TESTING.md. Hosted gates, canonical deployment and retained-copy verification will be recorded in the release pull request.

- Emphasise only the homepage days-remaining phrase with bold ink-coloured text and a short gold underline. Keep the exact wording, line height, spacing, automatic rollover and expired/no-script guidance. Independent rendered UX review and local checks pass; hosted/live release evidence will be recorded in the pull request.

- Add the approved short London calendar-day countdown beneath the homepage Respond action, retaining the exact published date. Update on visible minute ticks, return and activation; show singular/today states and retire the invitation after the deadline. Keep the no-script dated fallback and Safari pressed-target guard. Independent campaign/evidence/rendered UX review found no remaining issue. Local verification is recorded in TESTING.md; hosted release and live verification pending.

- Add estimated daily visitors (unique browsers) through a browser-local date marker and cross-tab lock. Repeat page views do not create additional daily increments. Preserve earlier scopes and refusals, remove the marker on Off, and send only an isolated aggregate total. Update the compact notice and privacy/storage explanation, including UTC boundaries, conservative undercount and browser-versus-people limits. Implementation verification and deployment pending.

### Narrow publishing queues — 12 October 2026

- Allow production validation to run independently, serialize canonical publication briefly, and reconcile the retained legacy sites under a separate queue. Preserve all validation/browser checks, exact-result reuse and non-cancelling publication locks.
- Refuse obsolete canonical revisions immediately before publishing. Require an actual successful deployment action before compatibility work; retire confirmed superseded reconciliation truthfully while keeping genuine failures visible. Preserve every compatibility file/hash/MIME and live-copy check.
- Add adversarial queue/provenance/cancellation regressions and record independent review plus local validation in TESTING.md. Hosted release and live verification evidence belongs in the implementation pull request. No public asset changes.

### Mobile follow-up simplification — 12 October 2026

- Compact the inner-page phone header while keeping exposed Community letters / Share ideas, Menu and the named section chooser. Move its existing page/update strip into Menu on phones; preserve desktop status and the maintained action deadlines.
- Bring the Share ideas message earlier with a short introduction and compact native category cards. Keep the reading route, all six categories/descriptions, original guidance and unchanged private/public choices accessible.
- Lead letter cards with shorter verbatim excerpts before attribution tools. Retain visible campaign/domain provenance, complete original letters, exact copying, reporting, direct arrivals and full printing.
- Apply the remaining approved mobile audit to FAQ search, Evidence exploration groups, About contact and the supporter statement/actions. Retain original information through named disclosures, essential qualifications beside decisions, source/deadline routes and unchanged consent. School recruitment remains separate; homepage content is unchanged.
- Local, independent review and final hosted/live evidence are recorded in TESTING.md and the implementation pull request. These changes are design judgments, not measured visitor-study improvements.

### Screened community letter — 12 October 2026

- Add one community letter with current publication consent, preserving the contributor's complete wording and chosen display name and labelling it AI screened. Local privacy, data and public-asset validation pass. Complete browser gates, deployment and verification on all retained origins are separate release checks.

### Verified PR browser results after merge — 12 October 2026

- Make publication conditions explicit: successful validation and browser coverage, successful canonical deployment before compatibility updates, and no cancellation. This allows intentional verified browser skips without bypassing failed gates.
- Pin the supported GitHub API version that exposes merge identity; the first hosted integration safely fell back when the newer API omitted it.
- Reuse complete successful PR browser results only for identical tracked contents, public bytes and runtime, backed by ten verified receipts from the matching first-attempt run. Keep fresh main validation and independently staged deployment artifacts.
- Require evidence from the same London day and within six hours; fall back to the full browser suite for every missing or uncertain condition. Main workflow reruns deliberately force fresh checks. Add adversarial provenance, archive, freshness and publication-gate regressions.
- Independent implementation reviews found no blocking issue. Complete hosted suites passed for PRs #30, #32 and #33; real production evidence reuse succeeded after the API correction. A concurrent merge exercises the changed-tree fallback. Local and hosted integration outcomes are recorded in TESTING.md, with final deployment evidence in the verification pull request. No visitor-facing file changes from this optimisation.

### Aggregate analytics audit and clearer choices — 12 October 2026

- Document purpose, necessity, limits and exclusions in ANALYTICS.md. Add separate fixed referral/browser/OS/device counts, public-page arrival pairs, per-page active thresholds and coarse page-loading measurements; retain immediate daily aggregation, privacy exclusions, objections and unchanged Umami payload scope.
- Preserve earlier saved measurement scope until reviewed; new choices save v3. Explain the benefit and optional provider processing with equal clear actions. Update the public privacy explanation.
- Unique estimation is assessed but not implemented: the proposed IP/browser sketch needs a defensible anonymity and key-erasure design. Validation and release evidence are recorded in TESTING.md when completed.


### Short reading layers throughout the website — 12 October 2026

- Extend the owner-approved compact approach to the other campaign pages: short arrivals and large actions, with complete original guidance, evidence, notices and historical material in named native disclosures. The roughly 80% reduction is a design aim for initial reading, not a measured result on every page. The approved homepage remains intact.
- Compact the shared header to exposed Community letters / Share ideas links and a single wide-screen Parent action plan shortcut; keep the other destinations in Menu. The Parent plan exposes the official response, writing, offering help and family next steps before its optional full guide. Retain campaign contact at pcfs2026@gmail.com and keep school recruitment separate.
- Preserve full reading, printing, original anchors, repeated links and Back recovery. Keep new disclosures open without scripts, retain original sources/downloads and add filtering with clear/no-results recovery to the existing research source catalogue. Forms, permission wording, endpoints, saved drafts and contributor content retain their existing semantics.
- Extend date-aware official-response shortcuts across the pages, including plain links and direct arrivals. After the published deadline, route to current council information and show an adjacent dated explanation while preserving older information with its original dates. Correct the new petition summary to say totals do not guarantee success.
- Source-preservation audits found no removed main-content IDs, links or form semantics. Independent implementation reviews and bounded automated, rendered and native Safari checks are recorded in TESTING.md, including corrected exploratory failures and the limits of those runs. Complete current-revision release checks, deployment and live verification remain pending; no visitor study or measured engagement improvement is claimed.

### Faster release checks — 12 October 2026

- Split each Safari/WebKit browser project into three parallel shards, retaining the full five-project suite, existing assertions and required aggregate success gate. Keep two workers per runner, zero retries and separate failure evidence for each shard.
- Cancel obsolete PR checks when a newer revision arrives; keep production deployments serialized. Add an early homepage smoke command using existing regressions and configurable output/report directories for safe parallel local testing.
- Add coverage and publication-gate regressions for the matrix. No public website asset or visitor behavior changes. Local partition verification covers all 2,602 unique test IDs once; four smoke checks pass in 3.9s, and all 81 Python and 19 Node checks pass. Independent implementation review has no remaining actionable findings. Successful hosted checks and measured timings are recorded in the pull request when completed; no faster runtime is claimed yet.

### Compact main campaign homepage — 12 October 2026

- Port the owner-approved short prototype to the canonical website's main homepage: a brief appeal, large Respond / Help / Share actions and the existing local leaf-and-ladybird photograph. Restore the ladybird after the owner rejected the exterior still's quality. The campaign contact is pcfs2026@gmail.com.
- Share the permanent campaign address through the native share sheet, clipboard or a selectable manual fallback. Refresh the London-date consultation state on return, visible-page intervals and before response activation; after the deadline, retire the form shortcut and direct visitors to current council information. Without scripts, retain an explicitly dated council-information fallback.
- Put supporting tasks in Menu and the complete footer routes in About & appearance. Preserve the recent campaign curation, source/search/download and legacy links, saved appearance and privacy choices, and the ordinary shared shell on other pages. Historical school-enquiry links hand directly to the separate school contact route; the short campaign homepage carries no recruitment promotion.
- Independent campaign, evidence and rendered UX planning/implementation reviews completed, with findings corrected and bounded rechecks recorded in TESTING.md. Local validation has completed; the interrupted full browser run is not a pass. Exact-revision hosted gates, deployment and live verification remain pending.

### Campaign-first curation — 12 October 2026

- Replace numerical arrival headlines with this parent-led site’s case for keeping Kew open: assess on-site alternatives, compare full costs and protect children’s continuity. Promote Ways to keep Kew open in shared exploration; retain the former numbers route as Our case for Kew, with subordinate supporting research.
- Place the intact charts, financial figures and educational evidence in an optional native research disclosure. Preserve direct/repeated source and section links, no-script access, exports and print-state recovery.
- Lead Evidence, its direct council-question arrival, the homepage overview and journalist guidance with campaign priorities and community voices. Retain receipt/review statuses, adverse facts and qualifications in their supporting context; no additional factual findings or collective mandate is asserted.
- Independent campaign, UX and evidence planning and actual-diff reviews completed without remaining actionable findings. Local validation and browser results are recorded in TESTING.md; hosted publishing gates and verified deployment remain pending.

### Campaign search discovery — 11 October 2026

- Add a curated ten-page canonical sitemap and permissive robots file. Keep recruitment, form-focused routes, exports and noindex pages out of this initial campaign sitemap; leave existing routes and permissions intact. Canonical SEO files are excluded from both legacy bundles.
- Give seven existing campaign pages specific search/social titles and descriptions, retaining the independent publisher and process/financial/research qualifications. Keep metadata replacement inside the head; restore 22 Evidence chart-point labels corrupted by the earlier global title replacement.
- Add homepage Search Console ownership metadata, crawl-asset GET/HEAD/MIME and packaging regressions, plus the stage-change and weekly-review operating checklist. Account exports and outreach drafts remain private. No outreach, later campaign stage or search growth is claimed.
- Implementation validation, independent actual-diff reviews and exact-revision release/live evidence are recorded in TESTING.md and the implementation pull request as completed.

### Count arrivals at shared sections — 11 October 2026

- Confirmed old-home and GitHub-letter redirects reach the canonical site, but fresh visitors arriving at a section could remain uncounted because the first-visit notice was above the viewport.
- Put the compact explanation, Choices and Off in persistent page navigation. Require the entire notice to be visible, keep the anchor heading clear and recover refusal focus to the header. Preserve consent-only Umami, objections and private-route exclusions.
- Independent UX and privacy planning and actual-diff reviews completed without remaining actionable findings. All 256 focused analytics checks across four script-enabled browsers, 71 Python checks, five SQLite backend checks and 117-file staging pass. Native iPhone 17 Pro/iOS 26.5 Safari touch Choices, dismissal, section navigation and Off work in an isolated preview. Exact-revision hosted gates and publication remain pending.

## Aggregate default and consent-only Umami — 10 October 2026

- Prepared a separate daily-counter Worker/D1 collector for page opens, broad sources, viewport groups and fixed interaction thresholds, with no individual analytics rows or identities. Backend deployed and its D1 binding, disabled application logs/traces, Free plan and daily retention trigger verified; website release and receipt still pending. Umami is explicitly consent-only; old refusals/privacy signals and old basic-only scope persist.
- Updated the in-flow first-visit notice, direct objection and privacy explanation. Home notice follows Parent action plan; anchor arrivals wait for actual notice visibility, without forced scrolling/focus. Prior claim that merely avoiding individual Umami reports qualified its retained records for the exception is withdrawn.
- Planning privacy/evidence and UX reviews completed. Actual privacy review corrected cross-tab consent timing, legacy-basic payload scope and explicit default wording. Independent rendered recheck has no remaining actionable findings, including 320px settings, enlarged text and the short-phone response route. Native iPhone 17/iOS 26.5 Safari touch choices, refusal, Parent action plan and Back worked. Five real-SQLite backend tests, 70 Python tests and 356 focused browser checks pass. Complete browser/hosted gates and real receipt remain pending; the website change is not published.
- Preserve concurrent PR #18. Its integrated source passes 71 Python checks and a bounded mobile/focus review. The first hosted complete run found the stale one-collector test-harness CSP allowance; corrected the exact endpoint list and strengthened both-collector non-production assertions. Final PR #19 revision passed the complete hosted gates; main deployment and compatibility synchronization succeeded. All 117 live assets matched the release. Native Safari default FAQ receipt, refusal on the next page and consent-only Umami receipt were verified. Historical candidate checks above describe their status at the time.


## Unreleased

### Campaign identity and source attribution — 9 October 2026

- Identify the publisher as Save Kew Riverside Primary School Campaign throughout the shared masthead, footer, page titles, social metadata and previews. Give CAMPAIGN a readable, prominent subtitle; retain scoped evidence dates and named operator responsibility.
- Place the campaign name and permanent domain link beside each letter's displayed author/date. Add Copy attribution with success feedback and a selectable manual-copy fallback; use existing public fields and canonical letter IDs without arrival query parameters. Explain unavailable letter addresses after the feed loads.
- Add About's For journalists section with preferred campaign credit, displayed-name attribution, individual-letter links, the official school website and the existing contact route. Source attribution grants no extra reuse permission. Align About's publication summary with the existing screening policy.
- Print long letters in full once, retaining contributor, publisher and canonical URL while excluding screen-only excerpts and controls. Keep reading disclosure state intact. Refine keyboard focus recovery after native scrolling to keep controls clear of both viewport edges.
- Independent UX and campaign planning and actual-implementation reviews completed; all actionable findings are fixed and rechecked. All 71 Python checks and complete hosted browser gates pass (2,378 passed, 93 existing intentional skips). Executed checks and native-iOS/user-trial limitations are recorded in TESTING.md and [PR #18](https://github.com/ystoneman/savekewriversideprimaryschool-site/pull/18). Publication and live verification are pending.

### Research freshness and received budget — 8 October 2026

- Replace stale case-research masthead dates with scoped update labels. Keep historical source access dates and the separate other-schools report date. Add regressions for current labels and the received-budget status on the Numbers page's arrival.
- Record receipt of the final three-year budget summary, retain its indicative future-year status, and narrow the remaining financial requests to the ledger, current monitoring, commitments and assumptions. Publish a one-page copy with the handwritten signature removed, with the original financial figures and approval date retained. Show the source's penny values in the existing optional table and explain the earlier whole-pound rounding difference.
- Add the separate DfE borough forecast check: 221 pupils / 1.48% and 504 / 3.37% overestimates for one target year. Preserve the Kew-area comparison, scope qualifications and unanswered repeated school/year-group checks. Update the source register, data downloads and consultation checklist.
- Independent evidence and UX planning and actual-implementation reviews completed. Resolve stale date/status wording and retain All types as the no-script filter default. Privacy/security/data checks, rendered source/PDF review and native Safari disclosure/Back checks are recorded in TESTING.md. Hosted gates and verified deployment are recorded with [PR #17](https://github.com/ystoneman/savekewriversideprimaryschool-site/pull/17).

### Analytics collection and first-visit choices

- Update the first-party collector, all page CSPs and fixture/asset validators to Umami Cloud’s documented gateway endpoint. Retain the existing website ID, fixed labels, omitted credentials/referrers and all privacy exclusions.
- Make analytics choices discoverable with a compact first-visit prompt. Both tiers stay off until selected; Keep off saves refusal. No automatic focus or overlay: the compact notice sits after the protected arrival action/information, is inserted before the configuration fetch resolves, and restores stable focus when dismissed. Cache versions are bumped together.
- Populate the operator’s previously empty Umami dashboard with traffic metrics and a chart; its configured hostname matches the current site. Independent UX planning review informed overlap protection. Local/hosted verification and live receipt remain pending.


- Add two face-free photographs from the school website, with local responsive images, source credit and alternative text. Refine shared header decoration/spacing and homepage action emphasis while protecting urgent phone entry points and the six task routes.
- Put the newest-first community letters feed before the open writing form, with visible writing anchors and retained drafts, permissions, individual links and recovery. Update the J4 decision and directional copy.
- Focus the Parent action plan and related homepage/options entries on current actions. Move September event details outside the active plan, retain older links, and mark the 6 October rally page as archived advertised information.
- Preserve the clicked action’s reading position when WebKit reloads an anchored page on Back, including its late native fragment jump after the first frame. Keep manual restoration, user-input cancellation and matching-history safeguards. Use the digest-pinned official Playwright image for hosted browser dependencies after slow package-mirror downloads; retain all five projects and required release gates.
- Independent UX, campaign and evidence/date planning and implementation reviews completed; direct writer destinations and date-safe Letters copy were corrected. Retire the old meeting panel from analytics section registration. All 67 Python privacy/security checks pass; local Chromium has 1,075 passing checks across the full run and its 38 corrected-failure rerun, with five intentional skips. A retained-trace investigation resolved the late native fragment reset; the deterministic old-script failure, 16 local browser checks, four exact-image Linux checks, native Safari Simulator card return and independent rendered UX recheck verify the bounded fix. Exact-revision hosted checks and live deployment are recorded with PR #15 when complete.

- Show community letters newest first by publication date, with later additions first on the same day. Keep existing letter links, full-text controls and public records intact. Release checks and live verification are recorded with the associated pull request.

- Add one author-approved community letter using the existing human-reviewed publication route. Preserve the approved wording and display name; independent campaign review found no actionable J4 concerns. Deployment and live verification are pending.

- Wait for a dispatched legacy run to complete before checking its input-based metadata, which GitHub may initially return before initialization. Keep exact dispatch IDs, prerequisite checks and stale-release rejection; never claim completion from a queued or mismatched run. The queued-metadata regression passes with all 67 Python checks.

## 7 October 2026 — consolidated source and verified compatibility release

- Complete source, tests and direct allowlist publishing now live in `savekewriversideprimaryschool-site`; both legacy repositories contain only deployment configuration. Source and destination histories are preserved. All 112 canonical public assets remain identical to the verified final-domain promotion.
- Generate minimal legacy redirects and origin-specific Copy/Clear/Continue recovery, with actual downloads and matching public data. Old forms and analytics are removed; printed school-visit handoffs remain separate. Independent rendered UX review, affected-finding recheck, native Safari Simulator evidence and completed checks are recorded in TESTING.md.
- PR #6 passed current validation and all five browser projects, then merged as `e1a33ac`. Production `37697015198` passed validation, browser tests and direct deployment; legacy `37698478894` and `37698724452` verified their own 72-file bundles. Canonical attempt 3 reverified both copies and completed successfully. Earlier attempts stopped on initializing run metadata without bypassing any check. All 112 canonical live bytes and MIME types matched source. The metadata follow-up above remains unreleased until its own checks and deployment pass.

### Earlier final-domain redirects

- Forward ordinary HTML on both previous addresses directly to `savekewriversideprimaryschool.org`, preserving query strings and fragments. Saved-letter recovery, old-origin forms, downloads and the school visit handoff remain available. Legacy artifacts omit analytics initialization.
- Browser redirects use replace navigation with a manual no-script link; no DNS migration is needed. Verification is recorded in TESTING.md.

Visitor-facing changes and significant maintenance changes, newest first. The historical entries below were reconstructed from repository commits on 22 September 2026. Dates are commit dates, not independently verified publication times. A commit records a change; it does not by itself prove a successful deployment or a particular test result.

## Unreleased

- Add one newly consented community letter through the existing AI screening workflow, preserving the submitted wording and chosen display name. Three-host deployment and live verification are pending.

- Add one consented community letter with the existing AI-screened label, preserving the submitted wording and chosen display name. Three-host deployment and live verification are pending.

### Primary School domain migration preparation

- Prepare the separate `savekewriversideprimaryschool.org` deployment with its own restricted form endpoint, new-origin analytics gate and share URLs, retaining the latest authoritative content and all routes (J1–J9).
- Keep explicit saved-letter recovery links for both the previous custom domain and the earlier GitHub address. No browser data transfers automatically; old origins must remain usable for draft and pending-return recovery (J4).
- Independent UX planning review completed; actual-diff review and browser checks remain pending. Local privacy/security validation: 54 Python checks and 112 public assets passed. This candidate does not enable any old-domain redirect.

- Add one newly consented community letter through the existing automatic screening workflow, preserving its submitted wording and Anonymous byline. Publication and three-host live verification are pending.

### Shorter research reading layer — 6 October 2026

- Shorten the three current Kew findings, remove duplicate jump choices and move detailed child-provision requests to the existing unanswered-question section. Keep supporting sources and essential forecast, feasibility and conditional-place qualifications visible (J1/J6/J7).
- Make the three-year forecast and £1 reconciliation optional at `understand.html#budget-forecast`. Explain annual versus accumulated deficits in the FAQ with one example and link to the full forecast. Trim recovery-plan repetition and explain funding delays and review conditions plainly.
- Preserve earlier anchors, source links, downloads and contribution safeguards. Record the accepted extra activation for technical depth in UX-DESIGN-DECISIONS.md. Independent UX and evidence reviews and completed checks are recorded in TESTING.md. Prepared as a refinement to PR #62; not merged, published or deployed.

### Current Kew research — 5 October 2026

- Put a concise, directly sourced Kew summary first on the existing Evidence route (J1/J6), retaining historical cases, search, incoming anchors and downloads. Explain the annual budget gap versus accumulated balance, the conflicting reserve wording, dated pupil/forecast counts, conditional Darell offer, school-specific equality questions and limits of the PFI accounts.
- Distinguish the published indicative forecast from the missing approved underlying budget. Add its three-year table and qualified CSV rows; correct the related homepage, FAQ, Proposal and printable checklist explanations. Test alternatives against funding, staffing, approvals, contracts and a costed comparison, rather than promise savings or imply a proven land motive.
- Mark September invitations and the expired Full Council question deadline as past. Preserve the official 16 October response, Parent plan, current rally caveats and existing private contribution categories. Recruitment content and permission/provider controls are unchanged. Add two public primary-source records; the library now has 59 records. The public-file allowlist remains 108 assets; no private research artifact is included.
- Independent campaign, evidence and UX planning and actual-implementation reviews completed; actionable findings were corrected and rechecked. Navigation rationale is in UX-DESIGN-DECISIONS.md. Completed verification and its limits are recorded in TESTING.md. Prepared for pull-request review only; not published or deployed.

### Rally map destination

- Replace the address search with Richmond Council's exact York House Google Maps place link after a phone selected Richmond Road. Preserve the venue/assembly-point distinction and existing rally route (J2).
- Lead-agent evidence and UX review of this bounded correction; Google Maps shows the York House building card, photo and pin on desktop and native iPhone 17 / iOS 26.5 Safari. The new intercepted handoff regression rejects the prior search link. All 20 rally browser checks, 54 Python checks and the 108-file public validation pass. Hosted checks and deployment remain pending.

### Anonymous community letter

- Add one contributor-consented letter under Anonymous, preserving the original wording and using Human reviewed after explicit operator approval. Existing letters, labels, consent controls and removal routes remain unchanged (J4).
- Reconciled the private moderation decision; no private identity, contact details, queue reference or consent record is included in the public change.

Verification and deployment pending.

### Tuesday rally information

- Add a shareable parent-led rally page for 6 October, with the planned York House schedule, map and tentative calendar, optional photography guidance, visible pending gathering/access arrangements and official-response reminder (J1/J2/J3/J9). Link it within the Parent action plan after the existing action shortcuts. Mark the September prep sessions and meeting as past while retaining their shared anchors.
- Independent campaign, UX and evidence planning and implementation reviews; all actionable findings resolved. Local checks: 54 Python tests, 108 public assets, 1,936 browser checks with 49 expected skips; 159 affected checks passed after review corrections. Native iPhone 17 / iOS 26.5 Safari arrival, menu-to-plan and Back verified. Publication and live verification pending.

### Full school name: priority identity update

- Use Kew Riverside Primary School in the shared brand, homepage appeal, page titles, sharing metadata and footer (J1–J9). Split the brand across two lines and allow text reflow to retain the existing participation tiles.
- The owner requested a priority release before the complete local browser suite. Independent UX source review flagged the longer hero; shorten its introduction to “Keep” while retaining the full name. A focused iPhone WebKit arrival check caught the 375×667 response button below the screen; adjust mobile spacing without shrinking text, then confirm both 375×667 and 390×844 arrivals.
- **Priority release published:** the [canonical-site PR #4](https://github.com/ystoneman/savekewriverside-site/pull/4) merged as `a491a4d` on 1 October after its checked candidate revision passed validation and all five hosted browser projects. [Pages run 36886080401](https://github.com/ystoneman/savekewriverside-site/actions/runs/36886080401) succeeded. All 109 public assets at `https://savekewriverside.org/` returned HTTP 200 and matched the promoted file hashes. The wider sweep below is a subsequent release.
- Extend the full name through editorial page copy, summaries, evidence-search terms, downloadable data, calendar reminder, the two-page response checklist, eight exhibit images, the 44-page research report and six sharing images. Version the six preview-image URLs so sharing services can request their refreshed artwork. Preserve submitted letters and direct quotations; keep the external Parent Voices channel's actual identity. Update exact-label test expectations without weakening the journey assertions.
- The follow-up retains the same source IDs, figures, provider destinations, permissions and official-response routes. Local static validation, 54 Python checks and 147 focused desktop Chromium journey tests passed. A structural comparison confirmed that all 16 edited HTML pages retain their IDs, links and form destinations, and five edited JSON files retain all non-text data. Rendered implementation review and current-revision hosted checks are required before the follow-up publishes.

### Simple parent testimonials — 1 October 2026

Source PR #57 merged as `ff4bc7a` after exact-head validation and all five browser projects passed (run `36876649899`, attempt 2; stalled dependency setup retried). Later native iPhone 17 / iOS 26.5 taps opened Help and the live permission form; Back returned correctly. No response/upload was submitted. The synchronized new-domain candidate retains its existing host/provider bindings and passed 54 Python checks plus 109-file validation. Source-main deployment, candidate hosted checks, guarded promotion and final live verification are pending.

- Put “Share your parent testimonial” before the instructions, fully visible on plain-page and shared `#upload` arrivals at 320 × 568. Three custom icons explain: film only yourself, 30 seconds–3 minutes, and do not discuss the council consultation. The purpose is helping new families discover the school (J8/J9).
- Remove the private-praise invitation and the background-audio exclusion. Keep children off camera and retain the exclusions for identifying/private details. Keep the short consent cue beside the button, all existing permission scopes, saved private-only choices and separate council/letter routes.
- Put prompts, recording help, permissions and older-upload recovery in one optional Help disclosure. Preserve old section links and native no-script access; retain Help state on browser Back without changing shared navigation.
- Update both live Google Forms and the Dropbox request to match the adult-only filming guidance, duration and purpose. Publication/storage/media/ads wording, answer markers, required/optional settings and provider URLs remain unchanged; the adult attestation now says “in the picture”. Original records retain their original wording and scope.
- Independent campaign and UX planning and implementation reviews; rendered Chromium/WebKit mobile and desktop evidence. Local Python/privacy/security checks: 54 passed; public allowlist: 105 files. Full local browser run: 1,896 passed, 48 skipped, two Back tests failed because the fixture overwrote the disclosure state. Preserve unrelated history state in that fixture; both Safari cases then passed with every scroll/history assertion retained. Current-revision hosted checks and both-site deployment remain pending.
- Native iPhone 17 / iOS 26.5 Safari: styled local arrival and complete first-screen button visually verified. An unfamiliar person's real-phone attempt has not occurred; this is an owner-directed release of the approved mockup, not a user-study result. Native interaction and hosted provider receipt are recorded separately in TESTING.md.

### Full school name: priority identity update

- Use Kew Riverside Primary School in the shared brand, homepage appeal, page titles, sharing metadata and footer (J1–J9). Split the brand across two lines and allow text reflow to retain the existing participation tiles.
- Owner requested the priority release before local browser checks; a wider naming/content/download sweep and rendered review follow publication. Required hosted deployment gates remain applicable.
- Lead validation: 54 Python tests, 104-public-file validation, generated navigation/research/comparison freshness and whitespace checks passed. Independent UX source review flagged the longer hero; shortened its introduction to “Keep” while retaining the full name. A two-case iPhone WebKit arrival check caught the 375×667 response button below the screen; reduced mobile header/hero spacing without shrinking text, then both 375×667 and 390×844 passed. Hosted and live results remain pending.

### Forward the original address after verified new-domain launch

- Prepare browser forwarding from the old GitHub address to the matching page, query and section at `https://savekewriverside.org/` (J1–J9). Keep the custom domain assigned only to its separate deployment repository.
- Preserve complete no-JavaScript/manual fallback, old-origin letter drafts and pending return controls; leave downloads, public JSON and the school `/visit/` handoff unchanged. Omit analytics from generated old pages without changing saved consent.
- Handle inaccessible browser storage getters inside the Letters form's existing error guard, so recovery remains usable with blocked site data. Form fields, permissions, retention and provider bindings are unchanged.
- Add artifact boundary and fictional browser regression coverage. Planning campaign/UX review accepted the refined design. Release checks, implementation review and production forwarding verification are pending.


### Independent new-domain candidate

- Prepare `savekewriverside.org` as a separate deployment candidate from authoritative source `d9d059e`. The original GitHub Pages address remains independent and receives no redirect. Share/preview/PDF addresses and new QR downloads use the new domain; the four earlier QR files remain unchanged (J1–J9).
- Reuse the previously validated PR #47 domain assets without regenerating the PDFs or QR images. New-origin analytics starts off until a visitor explicitly chooses, because original-origin objections and drafts cannot transfer. The letter draft notice links to the still-working original Letters page for recovery in the same browser.
- Use the separate Formspree endpoint `xjykjyrk` for all five new-domain forms and preserve private-submission state clearing, exact validation and intercepted tests. The original site keeps its working project. All 52 Python checks, 108-public-file validation, generated research freshness, script syntax and whitespace checks passed. The draft-recovery regression passed all four scripted browser projects. Independent campaign/UX source review found no additional code blocker; full browser, rendered and live verification remain pending. This entry does not claim publication, HTTPS availability or provider receipt.

### Video route for families choosing a school

- The Share a video page now says the videos are for families choosing a school. The council line under the steps redirects views on the closure proposal to the official response, keeping its date and link (J3, J9).
- Replaced the council prompt and one other prompt with questions about everyday school life; “What happens next” says videos mainly about the proposal are not posted. Recording tips no longer say “All viewpoints are welcome”.
- Letters, Share ideas and the Parent action plan describe the video's audience; on Share ideas it leaves the “Personal view?” sentence. The plan's video link moves from step 1 to its own line in step 5, marked “Adults only.”, and the jump link becomes “Letters”. The card summary says a video “may be” posted. Link-preview title and description updated. Consent wording, channel name and Menu unchanged.
- Pre-release checks: 52 Python tests, public-file validation (104 files after the domain restoration), JavaScript syntax and the full browser suite (1,699 passed, 15 skipped, before rebasing). Independent campaign and UX reviews of the plan and of the diff; their fixes (“may be posted”, “Adults only.” in the plan, the Share ideas split, no prompt-count assertion) are included.

### Restore the original website address

- Restore canonical, sharing, PDF and downloadable QR destinations to `https://ystoneman.github.io/kew-riverside-website/` after the custom-domain cutover failed to provide a working HTTPS site on phones (J1–J9). Preserve the approved community letter and later release records.
- Restore the original-host analytics gate and existing browser choices, and remove the now-inapplicable new-domain draft notice. Browser storage on the original address is available again.
- The custom-domain setting was removed before this code rollback. On 28 September the original slashless URL redirected only to its trailing-slash path, and that homepage plus all 17 stylesheets returned HTTPS 200. No custom-domain redirect may be reintroduced until the new domain is independently verified with HTTPS, styled mobile pages, deep links and provider configuration.
- All public files match the previously deployed `26daa3d` revision byte for byte; 52 Python checks, 104-public-file validation and JavaScript syntax checks passed. Independent campaign and UX source review found no rollback blocker. Full browser verification and deployment are pending. Historical cutover checks below describe the attempted release, not the current domain configuration.

### Community letter

- Add one author-approved, human-reviewed letter to the Community letters board, with its approved display name. It appears first in newest-first order; the contribution form and consent choices are unchanged (J4).

## 28 September 2026

### Campaign domain cutover (rolled back)

- Prepare GitHub Pages to serve `savekewriverside.org` at the domain root. Update public link previews, share links, PDFs and current source links to the new address. New downloadable homepage and school-visit QR images use the new domain; the earlier four QR files and direct page anchors remain (J1–J9).
- Restrict analytics collection to the new production hostname and root-level pages. Both levels start off on that hostname until a visitor chooses a level, because objections saved on the old origin cannot transfer. The privacy notice explains the change and that unfinished drafts remain in old-origin storage.
- [PR #47](https://github.com/ystoneman/kew-riverside-website/pull/47) merged as `0503892` on 28 September after [PR run 36450310218](https://github.com/ystoneman/kew-riverside-website/actions/runs/36450310218) passed validation and all five browser projects. [Main run 36451812804](https://github.com/ystoneman/kew-riverside-website/actions/runs/36451812804) passed the same gates and Pages deployment.
- Squarespace's website-default DNS preset was replaced by GitHub Pages' four apex A records, four apex AAAA records and `www` CNAME, all with 30-minute TTL. The Domain Connect and Email Security presets were retained. Public DNS and GitHub's DNS check confirmed the new records. Formspree's project restriction now accepts `savekewriverside.org`; the existing Umami website ID is retained with that domain. The new homepage and `/visit/` route are served by Pages, and old GitHub Pages homepage and visit URLs redirect to matching new paths. HTTPS certificate issuance and final secure-link checks remain in progress.
- Pre-release checks: 52 Python tests, 108-file public validation, generated research-page check, JavaScript syntax and 586 affected browser tests passed (15 skipped). Independent QR decoding and PDF link/render checks passed; the official response form opened and still states 16 October. Campaign and UX implementation reviewers rechecked their findings after the privacy, PDF, QR and draft-notice fixes. Provider settings and HTTP redirects were verified after release; secure-link checks await GitHub's certificate. See TESTING.md for the limits of each check.

### Community letter

- Added one consented, human-reviewed letter to the existing Community letters board, preserving its submitted wording and display name. It appears first in newest-first order; the submission flow is unchanged.
- **Published and verified:** [PR #46](https://github.com/ystoneman/kew-riverside-website/pull/46) merged as `26daa3d` on 28 September 2026 after [PR run 36447694507](https://github.com/ystoneman/kew-riverside-website/actions/runs/36447694507) passed validation and all five browser projects. [Main run 36449216756](https://github.com/ystoneman/kew-riverside-website/actions/runs/36449216756) passed the same gates and Pages deployment. Local checks passed: 52 website Python tests, 64 letter-specific moderation tests, 1,686 browser checks with 15 expected skips, and 104-public-file validation. All 104 live files matched the deployed commit byte for byte; the rendered board showed the full letter first with its submitted display name, joint signature and Human reviewed label. Campaign and evidence reviews found no remaining publication issue after the board-order correction.

### Owner-delegated decisions and a live end-to-end video test

The owner delegated the open Phase 0 and Menu decisions on 27 September.

- **Clearer page names:** Understand is now **Numbers & results** and Options is **Ways to keep Kew open**, in the page labels, Menu, desktop link row and homepage cards. Evidence keeps its name. URLs and anchors are unchanged.
- **Menu emphasis:** “Respond to the council” now has the same bold emphasis as the Parent action plan in the Menu’s Take part group (J3).
- **Kept as they are:**
  - At 320 × 568 the video card’s council reminder starts just below the permission button, rather than shrinking text or cutting consent wording.
  - The Proposal page keeps two response buttons, at the page top and at the plan’s opening, because visitors arrive at both.
- **Uploads without permission:** unmatched uploads are not watched; the person gets one reminder and the upload is deleted after 14 days (VIDEO-PERMISSIONS.md).
- **Live end-to-end test:** native iOS 26.5 Safari (iPhone 17e simulator, dark) went from the homepage through Menu → Share a video → Give permission (three taps) to the shortened form. It submitted a labelled test permission with no sign-in, followed the confirmation’s upload link, chose a 6-second TEST clip from Photos and saw Dropbox confirm “Finished uploading”. The records are labelled TEST for the owner to delete. The same check found that the Dropbox description’s long form address could not wrap on a phone and cut off every line; the description now links to `videos.html#upload`, is shorter and wraps correctly.
- **Published and verified:** PR #44 merged as `b6653df` on 27 September 2026 after all required hosted checks passed. Main deployment run 36335713135 passed validation, all five browser projects and deploy. All 104 live public files then matched `b6653df` byte for byte.

### Downloadable visit QR code for open-day flyers

- Publish a QR code for the permanent enquiry address (`https://ystoneman.github.io/kew-riverside-website/visit/`, trailing slash included) at the permanent paths `qr/kew-riverside-visit-qr.png` (980 px, error correction H) and `qr/kew-riverside-visit-qr.svg`, both added to `PUBLIC_FILES`. The redirect and its destination are unchanged.
- Parent action plan “More ways to help” adds a `#visit-qr` paragraph after the homepage QR. It says the code passes through this website to the school's contact page, that a future registration page is planned rather than promised, and asks makers to keep closure campaigning off open-day flyers and to agree wording with the school or PTA when using their branding (J8). Homepage QR link names now start “Homepage” so all four download names are distinct. No menu, page or homepage content was added.
- Lead-agent generation check: the PNG and a rendered SVG decode to the `/visit/` URL (OpenCV). The browser test now pins each filename to its paragraph, exact link name and SVG title, and checks download filenames, signatures and served content types in four scripted projects. Independent UX and campaign plan reviews set the link names, conditional wording, branding caveat, exact-name test and direct-file sharing route; implementation reviews of the diff (UX rendered at 320 px; lead check at 390 and 1440 px, no overflow) left one wording split, now applied. Local: 52 Python checks, 104-public-file validation and the new test in all four scripted projects passed. The full local browser run (1,620 passed, 15 skipped) had iPhone WebKit menu/orientation timeouts under heavy machine load, partly from an overlapping run clearing its `test-results`; unchanged `main` failed the same menu spec under the same load, so hosted checks are the release gate. Native iOS Safari download behaviour is unverified.

### A shorter, grouped Menu

The Menu had grown from 7 to 17 flat links in two days because the navigation builder listed every page. The owner approved the grouped rebuild on 27 September.

- **Three labelled groups, 13 links:**
  - **Take part:** Respond to the council (`proposal.html#take-part`), Parent action plan, Community letters, Share a video and Share ideas.
  - **Understand the proposal:** Proposal & dates, FAQ, Understand, Options, Evidence and the indented Unanswered questions.
  - **This website:** Home and About & contact.
- **Official response first**, so “Take part” never suggests website contributions are the official response (J3).
- **Moved to the footer:** Lessons, Supporters, Corrections and Research citations now sit in every page’s footer, next to Privacy and Analytics choices. Lessons also stays linked from the homepage research shortcut and Evidence (J6). No page, URL or anchor was removed.
- **Chosen, not generated:** the builder now renders the Menu and every footer from curated lists (`MENU_GROUPS`, `FOOTER_LINKS`), so registering a page never adds a Menu row by itself. Group labels are visible headings for accessible groups. Deep action links never claim the current page.
- **No renames:** the Understand, Options and Evidence names are unchanged; renaming them remains an open owner decision.
- **Published and verified:** PR #41 merged as `1782985` on 27 September 2026 after all required hosted checks passed. Main deployment run 36329517219 passed validation, all five browser projects and deploy. All 102 live public files then matched `1782985` byte for byte. Native iOS 26.5 Safari (iPhone 17e simulator, dark) showed the live grouped Menu with its Take part and Understand the proposal groups, and Community letters marked current. Earlier, after the Phase 0 release, the same device went Letters → Menu → Share a video → Give permission on the live site and reached the shortened permission form. Nothing was submitted.

### Video route, dark-mode buttons and top parent journeys (Phase 0)

The owner reported on 26 September that a first-time visitor tapped three times and still could not find where to submit a video. The route's button said “Start your video submission” but opened a permissions-only form. In dark mode the main buttons across the site were almost the colour of the page. The private submission monitor recorded no permission forms or uploads between 22 and 26 September. The owner approved this release on 27 September.

- **Share a video (J9).** The page and its Menu entry are now called “Share a video”; “Parent Voices” remains the YouTube channel name. The upload card shows two numbered steps: the main button “Give permission” opens the permission form, and step 2 explains that the upload link follows Submit. The council reminder sits directly under the steps, keeping its date and official-form link. The returning-visitor Dropbox link, private contact, required-YouTube and optional news-media/paid-ads wording stay in the card. On phones the page opens with a short heading so the permission step starts sooner; the short page no longer shows an “On this page” list. `videos.html#upload`, all provider links and consent wording are unchanged.
- **Menu order.** Community letters, Share a video and Share ideas now follow the Parent action plan, so Share a video is visible without scrolling the Menu on small phones. The Menu and all in-site video links open `videos.html#upload`, as the flyer QR code does. No page was added or removed; the fuller Menu rebuild follows separately.
- **Dark-mode primary buttons.** Primary buttons use the existing dark-theme teal with dark text (about 7.6–10.4:1 against dark surfaces), matching the Options response button. Light mode is unchanged; lime stays reserved for the Parent action plan spotlight and Share ideas tile.
- **Top parent journeys (J2, J3, J7).** “My child’s next steps” now leads the six homepage routes. The homepage hero lost its duplicate “A parent’s initiative” label and some phone spacing, so “Respond by 16 October” is fully on the first screen at 375 × 667 and 390 × 844 without shrinking text; at 320 × 568 the Parent action plan keeps the first screen. The Parent action plan opens with its own “Respond to the council” button and “Respond to the council by 16 October 2026. You can respond now or use answers from the 29 September meeting.” The page-top deadline panel is unchanged.
- **Letters and Proposal links.** “Prefer to talk? Share a video.” replaces the longer Letters sentence, and the plan’s step 1 now says “share a video” and names the optional paid-ads permission alongside news-media; the next-steps page link says “Share a video”. They remain text links, so the letter’s Next button and the plan’s official-response buttons stay the strongest controls.
- **Published and verified:** PR #40 merged as `33fb30d` on 27 September 2026 after all required hosted checks passed. Main deployment run 36324737428 passed validation, all five browser projects and deploy. All 102 live public files then matched `33fb30d` byte for byte.
- **Providers (not in this repository).** The Dropbox-route permission form is now titled “Share a video · Step 1 of 2: your permissions” and opens with “There's no upload on this page. When you press Submit, you'll get the link to upload your video (step 2 of 2).” Its confirmation message now starts “Nearly done. Your video hasn't been sent yet.” with the Dropbox link first. The Dropbox request description is shorter and starts with a link back to step 1. The Dropbox description now also names the optional paid-ads permission, matching the v3 forms. At the owner’s request the form’s own text was then shortened, with detail linked to the privacy notice: a three-line introduction, the filming prompts moved to the website link, a short “Your privacy” block naming who runs the collection, and shorter optional-question descriptions; every tick-box label and answer marker is unchanged. Consent wording, the privacy block and notice versions are unchanged; the previous texts are kept privately.
### Downloadable homepage QR code for parent flyers

- Publish a QR code for the homepage (`https://ystoneman.github.io/kew-riverside-website/`) at the permanent paths `qr/kew-riverside-website-qr.png` (980 px, error correction H) and `qr/kew-riverside-website-qr.svg`, both added to `PUBLIC_FILES`. It encodes the plain URL because analytics records no query strings. It is separate from the `/visit/` school-enquiry QR.
- Proposal's Parent action plan “More ways to help” disclosure now names sharing and links both files next to “Invite family and friends to take part”, asking makers to publish flyers in their own name and leave out community letters, videos and children's details (J9). No menu, footer or page was added.
- Lead-agent generation check: the PNG decodes to the homepage URL (OpenCV). New browser test covers the disclosure, descriptive link names, download filenames, file signatures and served content types in four scripted projects. Independent UX and campaign plan reviews moved placement from About to the Parent action plan and added the own-name caveat. Rendered paragraph inspected at 390 and 1440 px with no horizontal overflow. Full local run: **1,611 browser checks passed with 15 expected skips**, 52 Python checks and 102-public-file validation. Downloads are not yet in the analytics `DOWNLOADS` map. Native iOS Safari download behaviour is unverified.

### Optional paid-ads permission for Parent Voices videos

- Add a separate, optional and unchecked paid-ads permission (notices `2026-09-26-videos-v3` and `2026-09-26-videos-dropbox-v3`, answer marker `[Ads v3]`). It covers Yann's own paid ads on YouTube, Facebook and Instagram inviting families to learn about or visit the school and encouraging people to take part in decisions about its future; not fundraising. The contributor approves the exact excerpt and ad wording before an ad first runs. Withdrawal pauses ads normally within two working days; ads stop by 30 September 2028.
- Videos and Privacy explain the choice, ad-library retention, who runs and pays for the ads (including Yann's PTA membership) and that earlier records grant no paid-ads permission. The YouTube-only limit now says “in paid ads”. Letters' quote permission (“Not in paid adverts”) and the Letters/Proposal route text are unchanged.
- Existing YouTube and news-media choices and their markers are unchanged (J9).

Review: independent campaign, UX and evidence planning reviews shaped the purposes, placement limits, approval-before-first-run rule, withdrawal time, ad-library and “who paid” wording, and the single private route for earlier contributors. Independent implementation reviews of the actual diff (campaign/evidence; UX rendered in Chromium and WebKit at 320 × 568, 390 × 844 and 1440 × 900) led to: approval before first run stated as “uses it only if you agree” on the site and both live forms; one route for adding paid ads to earlier videos, with a dated record of agreement; removal of unlisted ad-excerpt uploads on withdrawal; the full earlier Dropbox notice ID; and a shorter, split paid-ads paragraph with a link to the privacy detail. Local checks: 52 Python tests, 100-file validation, and 1,607 browser checks passed with 15 expected skips before the review fixes; the three affected specs (212 checks) passed after them. Both live Google Forms were checked in public view without submitting: the paid-ads question follows news-media, starts unchecked and is not required. Native iOS was not run; no touch, focus or menu behaviour changed.

### Community letter, 26 September 2026

- Added one new community letter to the Community letters board through the existing v3 automatic-screening route: processing and publication-with-display-name consent were present, and the letter was screened as relevant, clearly authored and free of contact details, abuse or specific allegations. Wording and paragraph structure are preserved exactly; it is labelled “AI screened · Opinion” and appears first (newest). A duplicate form submission of the identical letter is published once.
- No interface, permission or schema changes (J4).

### Sharing previews for the fundraising briefs

- Add role-specific Open Graph and Twitter titles, descriptions, canonical URLs and original 1200 × 630 PNG cards to both direct-link briefs. The images identify the recipient role and proposed fund, with donations closed; no charity approval or live appeal is implied.
- Preserve the entire visible page body, noindex metadata and absence of incoming visitor links. Only the two preview images are added to public assets. Canonical metadata is distinguished from visitor hyperlinks in the no-incoming-link regression.
- Validate raw, script-free metadata and image responses, PNG dimensions and file sizes. Visual review and release results are recorded in TESTING.md; a commit alone is not a verified WhatsApp client preview or deployment.

### Plainer wording across the site

- Reword 231 passages on 15 pages in plainer English: everyday words instead of long ones (for example “does not show” for “does not establish” in negative statements), fewer abstract nouns, and long, qualifier-heavy sentences split. Facts, figures, dates, hedges, attributions, decision-stage wording, consent conditions and protected labels are unchanged. Sentences of 25 words or more fall from 95 to 38.
- Measured Flesch Reading Ease on the rendered pages (community letters excluded) rises on every edited page, for example Proposal & dates 53.6 → 58.9, FAQ 52.8 → 59.2, Options 47.2 → 53.5, Evidence 39.9 → 48.9, Letters 58.6 → 63.8 and Corrections 50.0 → 59.1.
- Use one wording for the November stage in the homepage and FAQ answers (“whether to move to formal consultation”, checked against the council leaflet and FAQ). Use “what visits are available now” consistently on Home, FAQ and Options; three browser assertions were updated for the new visit wording.
- Replace the coverage note on the 53 “Reviewed” Evidence source cards with a plainer definition; Index-only and Not-retrieved cards keep their note. Source summaries stay aligned across `sources.json`, the cards, their search keywords and `sources.csv`, and removed words remain searchable. FAQ search keeps “amendment”, “transferring”, “proceed”, “judgements”, “application”, “acceptance” and “guaranteed”.
- Regenerate Understand, Lessons and Research citations from their templates and data. `lessons-report.pdf` and the exhibit graphics keep their earlier wording (same facts).
- Make Privacy wording clearer without changing any permission, recipient, processor, retention period or right. Consent checkbox labels, notice versions and checkbox values are unchanged; the Privacy page date is updated.
- Keep the current wording wherever a question was open: meeting-invitation text, consent checkbox labels, the indicative-timeline sentence, the Letters link to videos and several formal terms.

Review: independent evidence (two), UX and campaign planning reviews changed or withdrew draft wording before implementation. Independent implementation reviews of the actual diff (evidence, UX with rendered WebKit 320 × 568 and 390 × 844 and Chromium 1440 × 900, and campaign) found no blocking or material issues; their optional search-keyword suggestions were applied. Checks before rebasing onto the fundraising-briefs release: all 50 Python checks, 95-public-file validation and navigation, comparison, research and source freshness checks passed. The complete local browser suite passed 1,513 checks with 15 expected skips, and the FAQ-related specs passed again after the final keyword additions. After rebasing, all 51 Python checks, 98-public-file validation and the freshness checks passed. A rendered comparison confirmed that all 231 edits display the approved wording and that no other visible text changed except the Privacy date. Native iOS Safari was not run, because no touch, focus, menu or layout behaviour changed. Hosted checks and publication are tracked in the pull request.

### Direct-link fundraising role briefs

- Add concise trustee and authorised account administrator briefs as public pages for sharing by URL. Both retain proposal status, pending charity approval and no donations; neither grants authority to set up accounts or launch a fundraiser.
- Keep the briefs out of incoming site navigation and all existing pages. Retain the standard outgoing navigation, appearance controls and public source links. Mark the pages noindex; they are publicly accessible, not access-controlled.
- Remove local preview, private worksheet and PDF references. Publish only the two HTML pages and their small stylesheet; keep the broader setup pack outside the public repository.
- Independent campaign/evidence/UX planning and implementation reviews found no remaining material issue. Verification is recorded in TESTING.md; publication remains pending until deployment and live checks complete.

### Prioritised unanswered questions

- Replace the document-led gap list with eight plain questions: viability; children’s outcomes; selection criteria; net closure costs and the site; costed alternatives; recruitment support; forecasts and housing; and written answers. Keep existing question anchors, source links and dated request records, while distinguishing new questions from earlier requests.
- Put resolved inspection evidence and process/background records below the unresolved list. Keep all eight summaries and status labels visible, with Known and Still unanswered detail and a reminder that parents can respond now.
- Keep the overview compact on arrival and reopen a specific question through direct or repeated section links. Preserve native disclosure, keyboard, touch, source-filter recovery and no-JavaScript access. Update the section navigator and version the changed script and stylesheet.

Independent evidence, campaign and rendered UX reviews passed after shortening the phone introduction and correcting light-theme link/status contrast. All 50 Python checks, 95-public-file validation and 70 focused browser checks passed; separate light/dark contrast coverage protects the summary labels and links. Full regression and publication results are tracked in the pull request. Native iOS interaction remains unverified because Simulator input is disabled. No private discussion text, personal details or meeting documents were added to the public files.

### Unanswered questions menu shortcut

- Add a direct, indented **Unanswered questions** link immediately beneath Evidence in the full Menu on every content page. The link is exposed when Menu opens and retains the existing `evidence.html#gaps` destination.
- Use the same label for the destination heading, its section-navigation entry and the Evidence page's introduction shortcut. Existing questions, evidence status and source links are unchanged.
- Preserve the exposed participation links, Parent action plan, short desktop navigation and native no-JavaScript links. Refresh the shared stylesheet version across generated pages.

Independent UX planning and implementation reviews found no actionable issues. Rendered checks covered desktop Chromium, 320/390 px WebKit, keyboard, repeated activation and no JavaScript. Privacy/security/structure checks and 95-public-file validation passed. Full regression and publication results are tracked in the pull request; native iOS interaction remains unverified because the simulator input controls were disabled. See TESTING.md for the checked scope.

### Stable arrivals and Back recovery before publication

- Settle the final stylesheet before navigation measures the persistent bar, then initialize navigation before page-specific fragment handlers. Preserve the stylesheet cascade and regenerate consistent navigation versions across all 16 pages. A delayed-stylesheet regression checks the initial offsets and the existing 600ms arrival-stability requirement.
- Recover a saved reading position only when a browser Back/Forward return unexpectedly lands at zero. Store only coordinates and the current URL in that history entry; preserve unrelated state, manual form recovery and successful native scrolling. New navigation or user input cancels the one-frame recovery. Consume the marker after its one return assessment so it cannot revive a stale position later.
- Keep the intercepted video handoff committed before testing Back. Retain the actual upload-arrival assertion, and add later-section/top-departure, state-preservation and cancellation coverage. No real upload or form is sent.

Publication remains pending. PR #23 merged, but production run 36066710325 correctly blocked deployment on a WebKit arrival failure. The stylesheet-only PR #24 revision passed 1,443 hosted checks (15 expected skips); its local run then exposed the separate video Back defect. The final combined fix requires fresh complete local and hosted checks. Detailed diagnostic and review evidence is in TESTING.md. Native Safari interaction remains unverified.

The combined public implementation passed all 1,451 local browser checks (15 expected skips). Hosted validation found only an over-specific new Back-test setup: native WebKit reapplies incoming fragments on the deployed baseline too. The precision test now uses an unfragmented entry while preserving every assertion and separate QR-fragment coverage; 48 focused repetitions passed. Fresh exact-head hosted checks remain required.

### Page orientation and clearer Proposal questions

- Keep the current page visible in one compact scrolling bar; add a curated section/subsection navigator, section-link copying with a selectable fallback, and the full page menu at every width. About follows Home; Options and Lessons are ordinary menu destinations. Keep exposed Community letters and Share ideas, the named Parent action plan and existing deep links, filters, downloads and no-script routes.
- Make FAQ the actual heading and label all six homepage question cards with their existing destination page/section. Evidence’s old future-timeline anchor now points to Proposal & dates while preserving the historical record.
- Put the two child-focused Proposal questions first, remove their repeated fold-outs and use plain source-attributed blocks with one relevant explanation link each. Preserve all question IDs. Label the research slides optional and allow normal browser opening from Proposal. Clarify verified request attribution and About’s accurate AI-use disclosure.
- Preserve the owner’s supplied suggestions verbatim in the private navigation plan. Source checking corrected the suggested sibling wording, clarified the reserve/accumulated-deficit distinction and limited the forecast-check description to the available Kew-area evidence.

Review: independent evidence, campaign and rendered UX implementation reviews found no remaining actionable findings after fixes for short-screen menu bounds, enlarged labels, Letters heading wrapping and inherited section-link layout. Checks and release status are recorded below as completed; no user-study results or real form submissions are claimed.

The original feature passed 1,439 local and hosted browser checks with 15 expected skips, 50 Python checks and 95-public-file validation. CI now runs the same five browser projects in parallel, with unchanged per-test limits and a required aggregate that fails unless every project passes. Two test-setup corrections retained substantive assertions: no-script Back restores the actual departure position, and the intercepted Letters provider must commit before starting the next page. The production arrival failure and final recovery work above must pass before publication.

### Consented community letter

- Added a contributor-authorised consultation letter to the existing Community letters board, dated 24 September 2026. The public transcript omits a short birthdate-related aside at the owner's request; the remaining wording and paragraph structure are preserved. The original PDF is not a public asset or repository file.
- Retained the existing attributed opinion presentation, accurate AI-screening label, full-letter disclosure and removal route (J4). No interface or permission changes. Independent evidence/editorial planning and implementation reviews found no actionable issues. Lead-agent UX review inspected the unchanged long-letter presentation with fictional data at 390 and 1440 px; direct links open the letter with no horizontal overflow.

Verification: independent source-to-transcript comparison confirms only the requested omission and whitespace normalisation. All 49 Python checks passed, and the 92-file public artifact passes schema/privacy validation and staging. The initial revision also passed all 1,329 local and hosted browser checks, with 15 expected skips. A concurrent main-branch release required a changelog-only conflict resolution; the approved transcript is unchanged. Updated-revision validation and deployment are pending; publication requires its automated checks to pass.

## 27 September 2026 — Participation after the post-release review

A read-only post-release review of the participation pages on 27 September (UX, campaign and evidence lenses, against main `0ae8eb8`) found no blocking problems. Fixes:

- **Share ideas now points to the official response (J3, J5).** A parent with a personal view meets "Send it to the council through the official response form (stated deadline: 16 October 2026)" above the categories, alongside letters and videos. Scripts switch it to the letters-and-videos line from 17 October (London date); without scripts it stays until the post-deadline content update. The next-steps page that carried this reminder is not reachable without Formspree's paid redirect.
- **The 13 October calendar reminder is offered on the letters page (J3).** Step 3 now links `respond-reminder.ics` before 13 October, when scripts can retire it. The file was previously linked only from the unreachable next-steps page.
- **Dark appearance: chosen cards look chosen (J4, J5).** Selected letter choices, the quote rule and the selected Share ideas card use the appearance palette, so a chosen card is stronger than an unchosen one (the ticked border was 2.4:1 against the page, now at least 3:1). The selected card's icon keeps dark lettering on its marigold circle. Light appearance is unchanged.
- **Privacy wording.** "Those would need your new permission" follows a sentence split, so it could be read as covering only the last exclusion. It now reads "Any of these uses would need your new permission", restoring the original scope. The device-storage section now opens with every item this site stores. It states that expired drafts are deleted on the next visit, and mentions the fingerprint kept after "clear both copies now". Analytics states that "Include detailed usage" applies for 180 days. Appearance says a manual choice stays until System is chosen or site data is cleared.
- **Letters page.** The draft notice says drafts are restored for up to seven days, not kept for seven days. The official-form check date matches the 23 September check recorded on the next-steps and proposal pages. Script and stylesheet versions are bumped.
- **Tests.** A regression guards that `sent.html` is never measured and gives no referrer, under both the default and allowed analytics choices. Others cover the Share ideas link at the 16/17 October boundary (placed above the categories at 320 px), the reminder at the 12/13 October boundary, and dark-mode selected-card contrast.

The same review's dark-mode finding on `.primary` buttons (1.0–1.2:1 against dark panels) was passed to the concurrent theme change rather than fixed here. Owner actions for 29 September, 16–17 October, quote records and the council collection are listed in `CODEX-HANDOFF.md`. Native iPhone Air / iOS 26.5 Safari (Simulator) operated the live-equivalent letters flow, Share ideas and next-steps pages. It did not operate Send or Back, because no real submission was made.

Publication: [PR #37](https://github.com/ystoneman/kew-riverside-website/pull/37) merged as `8c3c93d058d1690aa94a53297d805a5a29eab9e1` at 09:44 BST on 27 September 2026, using the owner's standing review override. The exact-head PR run [`36306262155`](https://github.com/ystoneman/kew-riverside-website/actions/runs/36306262155) at `057c4d4` passed `validate` and all five browser projects. The first PR run [`36304253021`](https://github.com/ystoneman/kew-riverside-website/actions/runs/36304253021) had failed two checks in each scripted project: a privacy heading reused the footer select's `id="appearance"`, and the Share ideas line repeated its letter and video links. Both were fixed before merge. Production run [`36307166786`](https://github.com/ystoneman/kew-riverside-website/actions/runs/36307166786) passed validation, all five browser projects and deployment. All 100 public files then matched `8c3c93d` byte for byte over HTTPS, before the next release deployed. A local full run passed 1,635 browser checks with 15 intended skips, and a UX and an evidence recheck confirmed the fixes.

## 26 September 2026 — Government closure guidance cited where parents act

- Cite the DfE *Closing maintained schools* guidance (May 2026, the edition already in Evidence) at the point of use, inside existing paragraphs; the question cards use their existing “(source, PDF page N)” style. No sections, cards, buttons, link routes or navigation are added (J3, J6).
- Proposal “Your response” step: government guidance says every view should be considered, not just counted, with appropriate weight for parents at the school (page 6). To pay for it, the sentence “Leave time to send your response by 16 October, even if questions still have no answer.” is removed: the date stays in the step heading and source note, and “You can respond now if you are ready.” and the questions section’s “respond without waiting for answers” carry the rest. On a 320 × 568 phone the response button bottom moves from 511 px to 537 px and stays fully on screen.
- Proposal question cards: Pupil forecasts adds the guidance’s neutral test, whether the need for places is forecast to rise over the medium to long term (page 8); Alternatives names its examples of a smaller intake or using part of the site differently (page 8). One “→” route per card and all six IDs are unchanged.
- Options “Official response and later stages” (closed on arrival): the signature-count sentence is replaced by the page 6 point, asking people to give their reasons in their own response as well as signing or writing.
- Response checklist (Markdown and PDF): names the guidance once; folds demand after 2031/32 and page 8 into §4, disadvantaged pupils, travel, car use and quality of alternative places balanced against the need to reduce surplus places (pages 21–22) into §5, and community-impact evidence (page 28) into response-structure item 5. The PDF stays at two pages. The deadline was rechecked on the official form on 26 September 2026 (still 16 October 2026) and GOV.UK still lists the May 2026 edition.
- New browser regressions check the citations, a single response button, the Options citation, and full response-button visibility on an emulated 320 × 568 phone (`isMobile`). The phone check failed in all four scripted projects on an intermediate draft whose button bottom was 588 px; a resized desktop window had not caught it.

Review: plan-stage evidence, campaign and UX reviews (26 September) shaped scope, placement and tone. Implementation reviews of the actual diff: evidence (restored “everyone’s views”, replaced a one-sided page 8 citation with its neutral test, balanced quality against surplus capacity, named the document), campaign (avoid discouraging non-parents and petition signers; replace rather than stack the Options sentence) and rendered UX at WebKit 320 × 568 / 390 × 844 and Chromium 1440 × 900 (the first draft pushed the response button half off a 320 px screen; wording was compressed and a phone-emulated regression added). A final evidence/campaign recheck confirmed all implementation findings resolved; its optional “is forecast to rise” and surplus-places precision were applied, and its optional longer weighting phrase was declined to keep the button on screen. Local checks: 52 Python checks, 100-file validation and the full browser suite (1,588 passed, 15 expected skips) on the first revision; the final revision is recorded in TESTING.md. Final hosted results are required before release.

Publication: [PR #34](https://github.com/ystoneman/kew-riverside-website/pull/34) merged as `1a0f483b968140b1268c5b544a523e3c671030b6` at 15:36 BST on 26 September 2026, using the owner's standing review override after exact-head PR run [`36248354446`](https://github.com/ystoneman/kew-riverside-website/actions/runs/36248354446) passed `validate` and all five browser projects at `9eb7306`. Production run [`36249108145`](https://github.com/ystoneman/kew-riverside-website/actions/runs/36249108145) passed the same gates and deployed at 15:46:27 BST. All 100 published HTTPS files matched the merged commit byte for byte. Live checks in emulated WebKit 320 × 568 phone and Chromium 1440 × 900: all four citation links present, the response button fully on screen (bottom 537 px on the phone), the Options citation visible after opening its disclosure, no horizontal overflow or script errors. Only site-origin GET requests were allowed; nothing was submitted. Native iOS Safari was not checked.

## 26 September 2026 — Detailed usage analytics on by default


- **Why:** Umami's Events report showed no custom events for the week to 25 September 2026 because detailed usage was opt-in and almost nobody opts in. In one deliberate operator visit to live Lessons (Claude's built-in Chromium browser, 20:01–20:04 UTC), “Allow detailed usage” was chosen through the footer control and a scripted click on the menu's Parent action plan link followed, with navigation held locally. `cloud.umami.is/api/send` accepted the fixed `Action opened` payload with HTTP 200 and session and visit identifiers, as for page views. The visit sent three Lessons page views and that one event; the browser was then set to “Turn analytics off”. Dashboard display was not checked because it needs the operator's sign-in. A local two-server experiment found no click event lost to the collector aborting in-flight requests at `pagehide` (0 of 20 in each Chromium/WebKit case), so that behaviour is unchanged.
- **Change (owner's instruction):** detailed usage (fixed section labels, active-time milestones and named link/download opens) is now part of the default with page counts, under legitimate interests and the ICO statistical-purposes exception. “Basic counts only” and “Turn analytics off” remain one tap away in every footer; earlier saved choices keep their meaning; Do Not Track, Global Privacy Control, unreadable storage, no JavaScript and private routes still send nothing. No banner, cookie or new storage.
- **Choices panel:** “Allow detailed usage” becomes “Include detailed usage” (no longer a consent grant), “Basic page counts are on by default” is kept, and the three buttons move above the longer text so all fit a 320 × 568 screen. The default status reads “basic page counts and detailed usage (the default)”.
- **Sections:** labels now follow each page's “On this page” list: new Evidence (including the search box and source library), Options and Videos sections and Understand's forecast and finance sections; the letter-writing area as a whole; stale homepage IDs removed. A nested section's own area is taken out of its parent's so it can be the one in view. `analytics.js` is cache-busted on every page.
- **Notice and records:** privacy notice (what is sent, when it counts, what changed on 26 September 2026, five-year choice retention, no profile review or targeting), Evidence method note, README, ANALYTICS.md (contract, ICO conditions, how to read the free reports and why opens are not responses), UX-DESIGN-DECISIONS.md and TESTING.md.
- **Fix:** a jump within the same page (its “On this page” menu, Back to top, skip link) was counted as `Opened <that page>`, inflating those labels. Only links to another page are now counted; the new regression test fails on the previous code.
- **Reviews:** independent UX and evidence planning reviews, then independent UX (rendered Chromium/WebKit at 320, 390 and 1440 px) and evidence reviews of the actual diff. Incorporated: buttons visible at 320px, nested-section viewing, label wording, same-release notice changes, a dated change statement, retention and lapse wording, accurate timing wording (section timing pauses in form fields; page viewing time does not), aggregate-only and no-targeting rules, the participation-area contract, the in-page link fix and notes on short sections that rarely register viewing time. Deferred with rationale: a header-menu “Analytics choices” entry.

Verification (local, final revision): all 52 Python checks and 100-public-file validation passed. Under Node 24.19.0, 1,595 browser checks passed with 15 expected skips; the analytics and theme suites also passed 268 checks across the four scripted browser projects. Hosted PR run `36196486036` passed `validate` and all five browser projects on the first revision. Collection requests are intercepted in every test; native iOS Safari was not checked.


Publication: [PR #31](https://github.com/ystoneman/kew-riverside-website/pull/31) merged as `b7927ccb2e42d629e9a0396b0e41fe08dfe613c5` at 00:00 BST on 26 September 2026, using the owner's standing review override after exact-head PR run `36197894588` passed `validate` and all five browser projects. Production run `36199241944` passed validation and all five browser projects and deployed at 00:12:05 BST. All 100 published HTTPS files matched the merge commit byte for byte. Live desktop Chromium (1440 × 1000) and iPhone WebKit emulation on Evidence, with Umami requests intercepted locally, loaded `analytics.js?v=2026092502` and sent the page view plus `Section reached` (records, gaps), `Section viewed 10s` (gaps) and `Active viewing` 15 without any saved choice. The panel showed “basic page counts and detailed usage (the default)” and the live notice carried the 26 September change statement. Umami receipt of the new default events has not yet been checked in the dashboard; native iOS Safari was not checked.

## 24 September 2026 — Manageable Options and PTA session details

Publication record: [PR #22](https://github.com/ystoneman/kew-riverside-website/pull/22) merged as `3463007` after [PR run 36045056456](https://github.com/ystoneman/kew-riverside-website/actions/runs/36045056456) passed at `fb74bf3`. [Main run 36047729062](https://github.com/ystoneman/kew-riverside-website/actions/runs/36047729062) passed validation, browser checks and Pages deployment on 24 September 2026 at 19:37 UTC. Both hosted runs passed all **1,390 browser checks with 15 expected skips**, **50 Python checks** and **94-public-file validation**. All 94 published HTTPS files matched the merged commit byte for byte. The concurrently approved community letter remains intact.

Live browser verification: desktop Chromium (1440 × 900) and mobile WebKit (375 × 812) passed the seven closed contribution rows, 320-word initial layer, phone title/deadline/button, Parent plan and legacy response arrivals, keyboard disclosure, all eight funding question links, repeated links, Back/Forward, contextual feedback and direct school enquiry. All three PTA date/time/room pairs match the supplied flyer. Source/download references match the local reference exactly (Options 19/1, Proposal 21/2). All four screenshots were inspected; no horizontal overflow or script errors occurred. These are browser-emulation checks, not native Safari. External origins and non-GET/HEAD requests were blocked; no form or message was submitted.

### Options: a manageable first step for parents

- Promote the official response and 16 October date into the first phone screen, with the printable checklist. Keep the original `#option-7` address and full later-stage participation guidance.
- Replace the repeated takeaway/index/card structure with one short explanation and seven expandable contributions. Each starts with a bounded question, public source or relevant experience; full explanations and material limitations remain. Default visible main text measures about 320 words, down from 1,099, without shrinking the type. These are page measurements, not a parent comprehension study.
- Reflect the supplied PTA flyer’s invitation to get informed, ask questions and prepare together. Link directly to optional PTA sessions and the separate council meeting. Correct the canonical Friday afternoon session from the earlier supplied 3.20pm to **3.30pm in the Rainbow Room**; show Friday and Monday 9am sessions separately in the **School Hall**. This supersedes the earlier arrangement recorded below; it does not change the 29 September council meeting.
- Retain direct school enquiries, the independent parent-site status, contextual contribution/privacy routes, all existing IDs and source/download links. Funding questions reveal their helper text individually, and old question links open both nested disclosures. Static-open fallback preserves access when scripts fail or are disabled. No filters, countdown, sticky action bar or unsupported task-time estimates were added.
- Synchronise the structured options data with the promoted response and seven optional contributions. Numeric order in the data describes display order, not success probability or a required sequence.

Review: independent evidence and campaign implementation reviews passed. Evidence review found all 48 original detailed paragraphs/list items retained, with no lost source URLs or question links. Rendered UX review passed 320/375/1440 px, light/dark, keyboard, 200% text, nested/repeated links, Back and no JavaScript; all three PTA time/room pairs match the supplied flyer. Native iPhone 17 / iOS 26.5 Safari displayed the revised first screen; simulator taps did not respond, so native disclosure/touch/Back remain unverified. No real form was submitted.

Verification: 32 focused browser checks passed across the affected flows; two initial failures were stale selectors in an existing ranking-link test, corrected without changing its exact council-PDF assertion. All 50 Python checks and 94-public-file validation/staging passed. The initial full suite passed 1,382 checks with 15 expected skips and eight failures, all from two older Options tests across four browser projects. Their setup now follows the renamed checklist and nested explanation while retaining PDF-content and contact-route assertions; the clean full rerun passed **1,390 browser checks with 15 expected skips** across all five browser projects. Lighthouse 13.5 reports accessibility 100 after increasing the new secondary text’s contrast. Its existing shared-brand accessible-name diagnostic is unscored and unchanged. Publication and live asset verification are recorded above.

## 24 September 2026 — Clearer Options, Lessons and Proposal pages

Publication record: [PR #20](https://github.com/ystoneman/kew-riverside-website/pull/20) merged as `4bb25f0` after [PR run 36024604772](https://github.com/ystoneman/kew-riverside-website/actions/runs/36024604772) passed. [Main run 36027249102](https://github.com/ystoneman/kew-riverside-website/actions/runs/36027249102) passed validation, all **1,374 browser checks with 15 expected skips**, and Pages deployment on 24 September 2026 at 16:46 UTC. Both hosted runs passed all **50 Python checks** and **94-public-file validation**. All 94 published HTTPS files matched the merged commit byte for byte.

Live browser verification: desktop Chromium (1440 px) and mobile WebKit (390 px) passed Options actions and funding deep-link/Back/Forward recovery; Lessons named cases, filtered/repeated targets and Back; and Proposal actions, six stages and role disclosures. Source/download link sets matched the local reference exactly (Options 18/1, Lessons 50/17, Proposal 21/2). No horizontal overflow or script errors occurred; all three mobile screenshots were inspected. These were emulated browser checks; no real form was submitted.

- Options now explains three connected priorities at the existing `#options` destination before its eight-option index. Each option exposes a useful first step and important limitation. Funding questions become optional depth with static-open fallback and incoming-link/Back recovery; direct official-response, Parent plan and school-enquiry routes remain exposed.
- Lessons leads with three paired outcomes, the recorded reasons and editorial questions for Kew. Named schools link straight to their cases; Fletching's unresolved long-term viability, closure comparisons and petition non-causality stay visible. All 16 cases, eight graphics, sources and downloads remain. The source/builder remains authoritative for generated pages.
- Proposal prioritises the official response and optional participation, shortens repeated copy, retains family guidance and presents its six stages as now/next/conditional later. Full role and decision-record explanations use native disclosures. Dates and existing stage anchors remain exposed. The consultation page, form, leaflet and FAQ were rechecked on 24 September; other source-check dates retain their original scope.
- Independent planning and implementation evidence/campaign reviews passed. Rendered UX review found no remaining issues after correcting enlarged-text wrapping, the Options incoming-action route and overlapping timeline counters. Existing IDs and source/download routes are preserved. At 390 px, visible main text fell from 1,207 to 1,099 words on Options and 2,815 to 2,042 on Proposal; Lessons increased from 813 to 945 to expose paired outcomes and qualifications. These are content measurements, not a usability study.

Verification: the complete local browser suite passed **1,374 checks with 15 expected skips**; all **50 Python checks** and **94-public-file validation/staging** passed. All 24 new focused browser checks passed after layout fixes and corrected test setup. The initial 211-check run passed 201; its ten failures were confined to new checks (navigation synchronisation, intentionally failed-script fixture handling and enlarged-text overflow). Existing assertions were retained. Native iPhone 17 / iOS 26.5 Safari rendered all three local anchored arrivals; screenshots were inspected. Simulator input was unresponsive, so native taps, Back and landscape remain unverified; emulation covered the interactions. Publication and live asset verification are recorded above.

## 24 September 2026 — Permanent flyer QR link

Publication record: [PR #19](https://github.com/ystoneman/kew-riverside-website/pull/19) merged as `f171ded` after [PR run 36012636236](https://github.com/ystoneman/kew-riverside-website/actions/runs/36012636236) passed. [Main run 36015486870](https://github.com/ystoneman/kew-riverside-website/actions/runs/36015486870) passed validation, all **1,329 browser checks with 15 expected skips**, and Pages deployment on 24 September 2026 at 15:09 UTC. Both hosted runs passed the 49 Python checks and 92-public-file validation.

Live verification: `/visit/` returned HTTP 200 and matched the committed HTML byte for byte. Eight live browser checks covered `/visit` and `/visit/` in Chromium and WebKit with JavaScript enabled and disabled; each reached the exact school destination and returned to its previous page with Back. The school destination was intercepted locally during these automated checks, and no enquiry was submitted.

- Add `/visit/`, initially redirecting to the verified school contact page, with a descriptive native link if automatic refresh is disabled. No scripts, analytics, new menu entry or change to the existing video QR. README explains how to update the destination without reprinting flyers.
- Include nested public assets in the deployment package and browser harness. The harness serves only allowlisted files, supports the GitHub Pages project prefix and can use `KEW_TEST_PORT` for isolated parallel checks. All public HTML is discovered; only the named redirect uses dedicated handoff coverage instead of shared-menu checks.
- Add checks for slash/slashless/direct-file routes, project-subpath arrival, Back, fixed destinations despite incoming parameters, no-JavaScript use, and narrow/desktop fallback with keyboard/touch access. The initial macOS WebKit keyboard check used Tab; it was corrected to the suite's existing Option-Tab convention without changing the page or weakening the focus assertion.

Local validation: all 49 Python tests passed, and all 92 public files staged successfully outside the repository. The print PNG was independently decoded with Apple Vision to the exact permanent `/visit/` URL; print assets are kept outside the public repository. Independent campaign planning and implementation reviews found no actionable concerns. All 56 focused QR and browser-harness checks passed across desktop/mobile Chromium and WebKit, including JavaScript-disabled iPhone WebKit. Native iPhone 17 / iOS 26.5 Safari followed the local public `/visit/` page to the real school Contact Us page; the final screen was inspected, without submitting a form or accepting cookies. Native Back/touch fallback were not separately exercised. Independent UX planning and implementation review found no remaining actionable issues after nested serving/staging was included; rendered Chromium/WebKit checks covered 320/390/1440 px, Back, no JavaScript and keyboard access. Publication and live verification are recorded above.

## 24 September 2026 — Findings before detail

Publication record: [PR #18](https://github.com/ystoneman/kew-riverside-website/pull/18) merged as [`0cdd563`](https://github.com/ystoneman/kew-riverside-website/commit/0cdd5632158beb52224557bc6cc29a1b81fb7587). The corrected [PR run 36005206651](https://github.com/ystoneman/kew-riverside-website/actions/runs/36005206651) and [main run 36010360262](https://github.com/ystoneman/kew-riverside-website/actions/runs/36010360262) each passed **1,289 browser checks with 15 expected skips**, plus **48 Python checks** and public-asset validation. Pages deployment succeeded on 24 September 2026 at 14:26 UTC.

Live verification: all **91 public files** fetched over HTTPS matched the deployed commit byte for byte. Desktop Chromium and mobile WebKit checked the London findings, all 57 sources, search/reset, both saved-query arrivals, Numbers summaries and the financial disclosure without horizontal overflow. Native iPhone 17 / iOS 26.5 Safari separately opened the published legacy saved-query link and displayed the search controls, retained filters and one matching record. Native taps and Back remain unverified. No real form was submitted.

### Findings before navigation on Evidence and Understand

- **Evidence:** opens with four selected London examples: three schools whose closure proposals were rejected in two 2025 adjudications, plus Pooles Park continuing through an academy proposal. Each short account states what changed the outcome and links to its case and original evidence. The collection is not a London total or success rate; it contains no verified Richmond example. A visible Kew takeaway distinguishes useful questions from legal/governance routes that may not apply.
- **Understand:** opens with three substantive findings before the topic navigation: Kew's pupil decline compared with Richmond, the dated reserve versus projected deficit and missing annual bridge, and the bounded forecast check including the Reception underestimate.
- **Source access:** the visible search shortcut bypasses the findings. Saved filter links retain query parameters and normalize initial empty/`#records` fragments to `#source-search`, giving native and scripted recovery the same destination without adding a history entry. Ordinary findings links, direct cases/sources, no-JavaScript reading, all 57 original records and downloads remain available.

Review: independent evidence, campaign and rendered UX agent reviews before and after implementation. The evidence review checked the primary adjudications, indexed judgment and academy register; the forecast scope was clarified to “Kew Riverside-only.” UX inspected mobile/desktop, dark appearance, enlarged text, direct sources, search escape and Back. Its saved-search landing finding was fixed and independently rechecked across 16 fresh Chromium/WebKit arrivals. A test setup was corrected to load each saved URL from the homepage, since adding a fragment to the same document is an ordinary in-page jump. No assertion was weakened.

The initial hosted run recorded 1,283 passes, two failures and 15 expected skips; the two failures exposed saved-search viewport errors in Linux WebKit. The legacy fragment was winning over the scripted search scroll. The correction canonicalizes only initial valid saved searches to `#source-search` using `replaceState`; ordinary findings clicks and specific source/gap links keep their requested destinations. Exact-URL tests intentionally follow this new canonical search route while retaining and extending the viewport, filtering and Back assertions. The correction passed 24 repeated focused checks and all 108 Evidence/homepage browser checks across Chromium and WebKit; public-asset validation and script/whitespace checks also passed.

Earlier validation: all **21 focused browser checks** passed across the four scripted Chromium/WebKit projects and the iPhone no-JavaScript project, covering findings, source escape/Back, named cases, saved searches, enlarged text and Numbers links. All **48 Python checks**, generated-page/export freshness, script syntax, whitespace and the **91-public-file** validation passed. An additional broad run was deliberately stopped under extreme local machine load after 109 passes, with four interrupted and 1,187 unrun; it is not a completed full-suite pass for this revision. The earlier iteration's completed full-suite result is recorded below. Native iPhone 17 / iOS 26.5 Safari displayed the new Evidence findings and refreshed Numbers introduction in portrait; native touch/Back remain unverified as noted below. Publication and final verification are recorded above.

### Earlier iteration: short answers and optional depth for Evidence and Understand

- **Understand:** each question now leads with a concise answer, its measurement date, limitations and sources. Charts, longer explanations and comparison tables sit in named native disclosures. The finance summary keeps the dated revenue reserve, projected accumulated deficit and missing annual bridge together. Forecast, capacity, cohort and learning summaries retain their qualifications and newer evidence.
- **Evidence:** search and four explanation routes precede the optional original-record library; secondary filters are optional. All 57 existing records now sit in one library (46 had been misplaced inside the school-roll figure). The site's historical research stays separate. Council charts and unanswered-question detail expand on request; resolved inspection evidence is visibly marked as found.
- Existing source IDs, chart/table anchors, search terms, downloads and original source contents are retained. New outer disclosures start open in static HTML, then close on ordinary enhanced arrivals, preserving failed-script and no-JavaScript access. Search, incoming/repeated links and browser history reveal their destinations.

Review: independent UX and evidence reviews before implementation and of the resulting changes. Findings on source placement, no-JavaScript access, resolved-gap status, report arrival, repeated chart links and enlarged text were incorporated. A further integration review corrected fragment-free gap defaults and kept modified source-link clicks from expanding the original page. Desktop and narrow Chromium/WebKit rendering was inspected. The iPhone 17 / iOS 26.5 simulator displayed Evidence and the financial summary in native Safari, with portrait and landscape Evidence inspected; web-view taps/swipes did not respond, so native touch and Back are unverified. No real forms or analytics events were sent.

Measurements for that earlier iteration (superseded by the findings-first revision above), at 390 px: Evidence 31,452 → 5,978 px (81% shorter) and Understand 16,963 → 6,186 px (64% shorter) before opening optional content. Understand's initial main text is 858 words versus 2,534 before. These are controlled page measurements, not a user study or a measured reduction in cognitive load. Validation: the full local suite passed 1,268 browser checks with 15 expected skips across all five projects (Node 25.9.0). After the final gap-default and modified-click fixes, all 68 Evidence checks passed across the four scripted browser projects. All 48 Python checks, generated-page/export freshness, script syntax and whitespace checks passed. All 91 public assets validated and staged outside the repository; private/project instructions were excluded. An earlier run caught two outdated interaction setup steps, now updated without removing assertions; overlapping runs also collided in a shared test-output directory, so the final runs used separate output directories. These earlier checks preceded the publication recorded above.

## 23 September 2026 — video QR council response route

Publication record: PR [#16](https://github.com/ystoneman/kew-riverside-website/pull/16) merged as `b5639cf` after hosted validation and browser checks passed in [PR run 35924105847](https://github.com/ystoneman/kew-riverside-website/actions/runs/35924105847). [Main run 35926022097](https://github.com/ystoneman/kew-riverside-website/actions/runs/35926022097) passed validation, 1,247 browser checks with 15 expected skips, and Pages deployment. The live `videos.html` and `videos.css` matched the merged checkout byte for byte over HTTPS. On the published `videos.html#upload` route, the new note and video action were visible at 390 px; at 320 px the note began in the first viewport and the video action required a short scroll. No real form was submitted.

### Video QR landing: council response route

Add a concise reminder inside the `videos.html#upload` card, before video submission, that a video is separate from an official council response. It links directly to the council-linked response form with the initial consultation's stated 16 October 2026 deadline; the existing process and written-routes link remains later on the page. This protects J3 when someone opens the shared video QR route directly while preserving the video contribution route (J9). The note was shortened after UX review to limit how far it moves the video button on a narrow screen.

The lead inspected the previous live Home, Letters and Videos mobile entries at 320 and 390 px and the previous live `#upload` landing. The linked live council form displayed “All responses must be submitted by 16 October 2026” on 23 September. The changed local page could not be opened for a manual screenshot because the browser blocked the local URL; the published page was inspected after deployment as recorded above. The complete local Playwright suite passed on Node 25: 1,247 passed, 15 expected skips. All 48 Python checks passed; the source and Understand builders reported current outputs, and the 91-file public artifact validator and `git diff --check` passed. Pre-implementation UX and campaign/evidence reviews informed the placement and wording; implementation reviews inspected the actual diff.

## 23 September 2026 — dated case evidence and response questions

Publication record: implementation commit [`e5f89c3`](https://github.com/ystoneman/kew-riverside-website/commit/e5f89c3) passed validation, 1,247 hosted browser checks with 15 expected skips, and Pages deployment in [main run 35914201246](https://github.com/ystoneman/kew-riverside-website/actions/runs/35914201246). All 91 public files matched the deployed HTTPS files byte for byte. No real form was submitted.

- Understand now separates the reported 31 March 2026 revenue reserve from the council’s later deficit projection, shows five years of financial actuals in an optional table, and states the missing annual budget bridge. It checks one 2025/26 Kew planning-area forecast against census counts, distinguishes a later forecast revision from measured error, and explains why the school’s PFI charge is not a closure saving. Reviewed aggregate observations are available as CSV and JSON.
- Evidence now has 57 original-source records (53 reviewed, two index-only, two not retrieved), clearer source-search scope, four direct explanation routes and five dated evidence gaps. The request notes record what was sent on 23 September; they do not claim a reply, disclosure or agreement. The historic school-research report remains separately indexed.
- Home and Options direct prospective families to ask the school what visits are currently available. The reported open-day restriction is unconfirmed. Options links the council’s published alternatives explanation and current government guidance while leaving school-specific feasibility unresolved. Proposal offers six optional, sourced questions for an individual official response; FAQ and the two-page checklist point to the canonical explanations.
- Portable builders regenerate the source index, Understand sections/CSV and public checklist PDF. The PDF was rendered and both pages visually inspected; its selectable text, page labels and links were checked. No private request reference, mailbox link or personal reply address was added to the public artifact.

Local and live verification details are recorded in TESTING.md.

## 23 September 2026 — participation and appearance releases

Publication record: PR #11 (WebKit test harness) merged as `fc616bd` and main run `35876646563` passed; PR #12 (iPhone external-link arrows) merged as `9ef2976` and main run `35878650203` passed, with all 76 live public files matching the validated artifact. PR #13 (analytics choices-panel Back position) merged as `cedf22d`; main run `35881231460` passed and all 76 public files matched. PR #14 (participation) merged as `8b8c3bf` after hosted PR run `35883684554` passed; main run `35885782539` passed validation, browser tests and deployment, with all 87 public files matching the staged artifact byte for byte over HTTPS. PR #2 (system-aware appearance) merged as `c87d033`; main run `35891204806` passed validation, 1,206 browser checks with 15 deliberate skips, and deployment. All 89 public files matched the validated artifact byte for byte over HTTPS. No real form was submitted.

### Hosted browser-suite budget

PR #14 run `35880577922` reached more than 1,020 completed browser checks before GitHub cancelled its browser job at the previous 15-minute job limit. The job limit was increased to 25 minutes as the participation suite grew; every browser project and assertion stayed in place. The separate validation job passed, and the final combined run passed as recorded above.

### Letter Send stays still while a draft saves

The delayed saved-draft status and Clear draft control moved Send by 34 px at 390 px width and 61 px at 320 px. Under parallel iPhone WebKit load, that movement sometimes occurred between touch down and release, so the tap landed on the surrounding section and the letter was not submitted (J4). Show a truthful “Saving draft on this device” status and the Clear draft control as soon as writing starts; the later save updates the same space. A regression measuring Send position through the save fails on the previous code and passes at 320 and 390 px. The intercepted submission and position checks passed 200/200 four-worker iPhone WebKit repetitions, plus 24 focused letter checks across scripted browsers. No real form was submitted.

### Deep-linked video upload keeps its Back position

The participation tile cue changed the document's root class on direct `videos.html#upload` arrival. In iPhone WebKit, returning from the intercepted permission-form handoff then left `#upload` in the URL but showed the top of the page (J9). Skip that decorative cue on shared fragment arrivals so the requested target takes precedence. The upload link, permissions, analytics choices and existing QR/Back assertions are unchanged. A new check pins the cue's absence on direct fragment arrival; the cue still runs on ordinary eligible page arrivals. In an isolated copy of the combined branch, the QR/Back test failed 13 of the first 14 focused repetitions before the guard; removing the cue script or its root-class change passed 3/3 and 5/5 respectively, while removing only its stylesheet still failed 3/3. The guard passed 30/30 focused iPhone WebKit repetitions in the final candidate. These are Playwright checks, not native Safari verification; publication is recorded above.

### System-aware appearance

Follow the visitor’s device appearance by default, with a labelled System / Light / Dark selector in the footer. Remember a manual choice in this browser only; System removes that override. Keep navigation and the protected parent-plan arrival in place. Add a deep-green screen palette for text, surfaces, forms, chart series, keys and forecast markers; preserve print styling and downloadable graphics. Version the updated stylesheet URLs so returning visitors do not mix older cached light-only components with the new palette. Document the local preference in Privacy. Storage failures leave the current page usable; Back and other-tab changes recover the current saved preference.

Independent UX planning and implementation reviews covered the actual diff plus supplied 320px/390px, desktop dark/light, chart, form and native footer screenshots. Fixes included preview-button contrast, restored-page preference refresh and a 44px Safari picker. The contrast audit exposed WebKit root-variable inheritance inconsistencies; declaring the same palette on body fixed the repeated footer failures. The audit paints the page in bounded strips and retains its original thresholds. Integration with the shorter homepage and invitation adds dark colours to the new form states and analytics choices panel; the chart assertions follow their Evidence destination. Local focused and rendered checks are recorded in TESTING.md.

The independent review also found that the expanded borough chart had a malformed background variable and rendered transparent. Correct the chart surface in both appearances and pin its computed background and heading colour in a browser regression. An intermediate integrated local run passed 1,202 browser checks with 15 deliberate skips.

Integrated hosted run `35886209568` passed 1,200 browser checks but failed two WebKit cases of the unchanged manual Light persistence assertion: after navigating to Letters under a dark device setting, the page's computed body background retained the dark custom property. Define the light values directly on body as well as root when Light is chosen or the device uses light appearance; preserve each component's light fallback and the existing computed-colour assertion. Add a fresh-page regression under a saved Light choice. The final local and hosted PR runs each passed 1,206 browser checks with 15 deliberate skips, plus 42 Python checks and 89-file artifact validation. Hosted PR run `35889033872` passed, and PR #2 merged as `c87d033`. Earlier native iPhone Air / iOS 26.5 Safari checks covered the appearance picker; the final integrated release has scripted and rendered WebKit checks, but no new native Safari session.

### Warmer invitations to write, ask and suggest, and optional quotes from letters

- **Header tiles.** Community letters (“Read & add yours”) and Share ideas (“Ask or suggest”) become warm tiles with decorative medallions on every page. On the first page of a visit from another site, their icons move once for about a second, never on the homepage, their own page or with reduced motion. Nothing is stored.
- **Letters: write first, and read.** A question heading, the one-line official-response route, then the letter box, which now appears on the first screen on desktop and at 390 px. Starters, a dictation tip and writing ideas help people begin. Choices and Send follow “Next” (all visible without JavaScript). The community board moves directly after the form, because reading each other's letters is part of the purpose: parents gain strength from it and are heard by their community, not only the council.
- **Drafts and returning.** The letter and public name are kept on this device for seven days (never the email or council details), with an early shared-device notice and Clear draft. Clear draft resets the full form, including private fields and every sharing choice. After Send, coming Back asks “Did your letter arrive?”, in view, with the official-form step until 16 October. A Send click or visit to the next-steps page does not prove receipt or erase the draft; the visitor can explicitly clear both browser copies after checking the provider's result.
- **Optional quotes.** A new choice, shown only after “Publish” is ticked and unticked by default, lets Yann quote short, word-for-word extracts from a published letter in his own posts, parent-group messages, leaflets, posters and talks until 30 September 2028. It excludes paid adverts, fundraising, the council, news organisations and school or PTA materials. Value `yes-quote-published-letter-v1`, self-versioned under letter notice v3 (the other choices and values are unchanged). The privacy notice gains a dated “Quotes from letters” section and a “Letter drafts in your browser” section, and its cross-references now name all three optional choices. The site validator and security tests pin the value, keep it optional and never preselected.
- **Share ideas.** Visible category cards replace the dropdown. The static meeting card is date-neutral; scripts add the 29 September date until the 3.30pm start and move the general card last afterwards. With scripts off, the extra categories remain open so a visitor following a privacy/removal link can select the right card.
- **Next-steps page** (`sent.html`, not indexed and not measured by analytics). Neutral unless this tab recorded a letter or idea in the last 30 minutes; a private contact, correction or supporter submission clears any earlier marker. It makes no receipt claim without Formspree's own confirmation. After a letter: make it official first (copy, open the form, calendar reminder), then share with another parent, then read others' letters. Official-form guidance says to answer its actual questions and use relevant letter excerpts; the council's email/post route handles a full written letter. Dated asks switch on 13 and 17 October. The page needs Formspree's redirect, which requires a paid plan; until then the letters page carries the official step.
- **Link previews.** Open Graph images and tags for the homepage, letters, Share ideas and videos. The calendar reminder follows RFC 5545 (CRLF, folded lines); `.gitattributes` keeps its line endings.

Planning research, a clickable prototype and three specialist planning reviews are recorded in the owner's workspace plan, outside this repository. Quote permission had separate campaign and evidence/privacy reviews and follows their scope, nesting, end-date and record-keeping conclusions. Final validation: 1,094 browser checks passed with 15 expected skips, 42 Python checks passed and 87 public files validated locally. The independent campaign, evidence and rendered UX reviews resolved all findings. Native iPhone 17 / iOS 26.5 Safari loaded the Share ideas route in portrait and landscape without clipping, but the simulator's input controls did not operate taps, scrolling or Return, so native letter/Back interactions remain unverified. Hosted and live results are recorded at the start of this release.

### Video QR Back position after analytics

The analytics script attached its hidden choices panel while `videos.html#upload` loaded. In iPhone WebKit, returning from the intercepted permission-form handoff then kept the fragment in the URL but showed the top of the page, outside the upload card (J9). Keep the panel detached until someone opens Analytics choices. The existing QR and analytics controls retain their assertions; the analytics test now checks the panel's deferred insertion. The pre-analytics commit passed three QR repetitions, while the analytics commit and later main failed repeatedly; removing only the initial panel insertion restored Back position in a diagnostic copy. On this branch, the unchanged QR test passed 10 iPhone WebKit repetitions and all 120 analytics tests passed across the four scripted browser projects. These were Playwright browser checks, not native Safari verification. No real form or analytics call was sent. PR #13 merged as `cedf22d` and main run `35881231460` passed validation, browser tests and deployment on 23 September 2026; all 76 public files matched the validated artifact byte for byte over HTTPS.

### External-link arrows render as text on iPhone

In iOS Safari a bare “↗” (U+2197) renders as a blue emoji square, including on the homepage’s main “Respond by 16 October ↗” button. Every ↗ on the site is now followed by the text-presentation selector U+FE0E (`&#xFE0E;`), which keeps the plain arrow. The change covers 84 arrows across the homepage, Evidence, FAQ, Proposal, Understand and Videos pages, plus the two page builders that generate some of them. Link text, accessible names and destinations are unchanged. A new structural test fails if any public page or script contains a ↗ without the selector. It failed on the previous `faq.html` and passes now. Found in the iPhone Air / iOS 26.5 simulator on the live site. The same simulator showed plain arrows on the homepage and Evidence pages of a local preview of this change. Review: lead-agent UX check. This is a rendering fix with no change in meaning or behaviour.

### Legacy-redirect stalls in WebKit browser tests

Stop `homepage.spec.js`'s legacy-fragment test stalling in WebKit on CI, which had blocked three deployments until reruns, the last being the analytics release. Each legacy visit's redirect cancels the homepage's remaining requests. Playwright's Linux WebKit bundles libsoup 3.6.5, which can then lose the redirected navigation ([microsoft/playwright#42803](https://github.com/microsoft/playwright/issues/42803)), and routing every request kept more of them in flight. The test server now uses HTTP/2, like GitHub Pages, with an HTTP/1.1 fallback. The four legacy-route tests run without request routing. For them, the network guard still fails a test on any other-origin request, local write or real letters board, and first checks that no page's policy lets it reach another origin from the test server; the analytics collector sends only from the production host. All other tests, apart from one harness check of the observing guard, still block external requests before they are sent. New harness checks pin HTTP/2 and both guard modes. In Linux CI stress, the unchanged test stalled in 0 of 700 runs, before and after merging the analytics release, against 46 of 400 on `main` at the same times. Stalls never completed within 40 s, while completed redirects took at most 1.8 s, so the 10 s navigation budget is unchanged. Journeys and assertions are unchanged. The diagnosis and measurements are in TESTING.md. This is an internal test-harness change, so no specialist panel was needed. A lead-delegated independent code review found nothing blocking; its suggestions were applied.

Validation: six hosted full runs passed, two on each pre-merge commit (748 browser checks) and two after merging the analytics release (868). Each passed 41 Python checks and validated every public file. Locally, under Node 24.19.0 on a separate port, one full run passed all 868 checks. A second passed 867; one android-chromium long-letter check failed while the Mac's load average was about 600, when a Space press on the focused summary did not reopen the letter. That check passed 300 focused repetitions on this branch and 60 on `main`, and it involves no network activity, so this change does not cause it; its cause was not established.

### Repeated source-link check

Add a regression for a rare desktop Chromium failure. Following gap 7's source link a second time, after a filter had hidden the inspection record, left the page at the link instead of the record. Clearing the filters re-expands the list above the link, scroll anchoring keeps the link in place, and the animated jump to the record did not take effect. Since the shorter-homepage release the library has been on `evidence.html`, whose jumps are immediate. No failure has been seen there: 0 of 160 stressed runs, against 36 of 240 on the homepage version. With animation restored on Evidence it returned in 2 of 79 runs, both with an extra explicit scroll in `app.js`, so that change was not made. The test now requires the repeated jump to land at once; it failed 38 of 40 runs with the animation restored. Its existing assertions are unchanged, and no visitor-facing file changed. Validation: 160 focused repetitions and all 732 browser checks passed locally, as did all 41 Python checks and the 73-file validation; hosted PR run `35854258428` passed the same checks. After merging the analytics release, 80 further focused repetitions and all 852 browser checks passed locally, with the 76-file validation. Details are in TESTING.md.

### Website analytics: basic page counts by default, detailed usage opt-in

- Add a local Umami collector, sending to the operator's Umami Cloud website, in two tiers. **Basic page counts** are on without a banner: one page-view event with a fixed page label and grouped referrer, no cookies and nothing written to the device. **Detailed usage** (section reached/viewed, active-time milestones, named link/download opens) stays off unless the visitor chooses “Allow detailed usage”; that permission expires after 180 days.
- “Turn analytics off” stops both tiers and is remembered. Do Not Track, Global Privacy Control, unreadable storage, private request/Share ideas routes, localhost and other paths on the GitHub host send nothing. Queries, fragments, searches, form values and names never leave the page. CSP permits only the exact collection endpoint; all scripts stay local.
- Add “Analytics choices” to every footer (three equal options, current one marked) and replace the Evidence page's “no analytics” statement. Rewrite the privacy section: legitimate interests for basic counts, consent for detailed usage, Umami's derived location/device and hashed monthly session grouping, six-month retention, objection and deletion routes, and measurement limits.
- Rebased from the unpublished opt-in-only branch (`codex/site-analytics`) onto current main, including the new Evidence and Options pages. Rebuilt Understand and research pages from their generators.

## 23 September 2026 — plainer research shortcut labels

### Plainer research shortcut labels

Replace the homepage shortcut heading “Looking for the 44-page report?” with “What happened to other schools proposed for closure?” under a “Historical research” label. On Evidence, replace “Find the 44-page research report” with “Find lessons from other schools”, which matches the card it jumps to. Visitors who have never heard of the report now see its subject, while the download button still gives its 44-page length. Links, files, destinations and the research wording are unchanged. Review: lead-agent UX and evidence check at the owner's request. The heading describes the research's existing scope of closure proposals, 12 reprieves and four closures. At 320, 390 and 1440 px it wraps to three, two and one line(s), with no horizontal overflow, and the Evidence jump lands on its card. Validation: 356 focused homepage, Evidence, journey, layout and no-JavaScript checks passed.

Publication verification: merged as `921cc5a` (#7) after hosted PR run `35831539219` passed all 732 browser checks. Main run `35832240369` attempt 1 hit the known WebKit legacy-redirect stall (731 passed; see TESTING.md). Rerun attempt 2 passed all 732 checks and deployed `921cc5a`. All 73 public files then matched `921cc5a` byte for byte. The live homepage heading and Evidence jump link show the new wording and the old wording is gone. Native iPhone Air / iOS 26.5 Safari showed the new homepage shortcut.

### Long-letter check time budget

Give the 30,000-character letter `fill` a 20 s action budget. Automated insertion takes about 1.5 s with page scripts on or off, while the page's input handler takes about 1 ms. The 5 s default failed on loaded CI and local runs; the preservation, counter, preview and submission assertions are unchanged.

## 23 September 2026 — shorter homepage, research and video arrival

### Shorter homepage with complete Evidence and Options pages

Move the full evidence library, charts, history, gaps and collection method to `evidence.html`, and all eight strategies to `options.html`. Keep Parent Action Plan, Letters and Share ideas prominent; retain the official response/deadline, compact school meeting, six task routes, research PDF/HTML and school-enquiry route. The homepage has a clear stopping point and about 89% less height in the measured 1280×720 desktop view.

Preserve all 86 moved homepage anchors through automatic replacement routing with native no-JavaScript Continue links. Preserve saved evidence-search queries, filters, source recovery, all source/download data and the exact shared `videos.html#upload` QR route. Update internal links and generators together; new page contents remain reachable from their arrival points.

Independent campaign, UX and evidence reviews informed the design. Final campaign/evidence source reviews found no unresolved issues. Initial validation: all 41 Python checks passed; 73 public assets validated. All 285 focused non-QR browser cases and six repeated QR cases passed. The new QR tests first reproduced an existing WebKit smooth-scroll failure on unchanged baseline content; scoped immediate scrolling fixes direct arrival/tap and Back without changing the URL, provider or permissions. Independent rendered UX review found no remaining issues at desktop 1210×902 and mobile 320×568/390×844. Native iPhone 17 / iOS 26.5 Safari separately passed arrival/action/menu, Evidence/report, old filtered source-link recovery, Back, portrait/landscape and QR/provider/Back checks. No real form was submitted. The official response form was reread through the browser and still states 16 October 2026. Final local validation passed all 718 browser checks across the five projects under Node 24.19.0, all 41 Python checks and the 73-file public artifact validation. A separate temporary test-server port avoided other active project checks; the repository harness and submission interception were unchanged. No publication is claimed here.

Integrated the merged video-permission release (`1cb3f52`) into this branch. The Parent plan keeps its canonical `evidence.html#records` link with the current publication-consent wording; both branches' new no-JavaScript video checks are retained; the identical `#upload` immediate-scroll rule now appears once, with both reasons recorded. No older permission wording remains on the homepage, Evidence or Options pages. This integration adds no new visitor-facing change, so no new specialist panel was run; the lead agent checked the merged wording and routes. Local validation after integration: all 723 browser checks across the five projects under Node 24.19.0 on a separate temporary port, all 41 Python checks and the 73-file public artifact validation passed. Deployment is verified below.

Integrated the merged research-arrival fix (`74ce73e`, #5) as a clean merge and added the video-page scrolling fix below. The QR route, lessons page hooks and permission wording were rechecked after integration. Deployment is verified below.

### Research links land immediately

Make fragment jumps on `lessons.html` and `lessons-sources.html` immediate instead of animated, like the existing FAQ, parent-plan, upload and learning rules. Main deployment run `35781407831` was blocked when desktop WebKit clicked the first research graphic while arrival at `#visual-guide` was still scrolling: the retained trace shows `scrollTop` 1,568 at the click and 1,904 at rest, and `#exhibit-1` stayed closed. Local measurements found every measured research arrival animating after the load event, by up to 33,693 px; at load the linked section's top was still 1,794–3,013 px below the top of the viewport in all five browser projects. The failing test and its assertions are unchanged. New JavaScript and no-JavaScript regressions require shared graphic, case and source links to be in view at load and, where scripts run, to stay still for 600 ms; they failed in all five projects before the fix. Destinations, header offsets, disclosures and layout are unchanged. Validation: 270 focused research repetitions passed; a full local run passed 675 of 676 checks, the exception being a rare, unrelated homepage recovery case explained in TESTING.md, which then passed 100 focused repetitions; the next full run passed all 676. All 40 Python checks passed and 69 public assets validated. Merged as `74ce73e` (#5) after hosted PR run `35787718900` passed all 676 browser checks, 40 Python checks and the 69-file validation; an automated, lead-delegated UX review of the actual diff found no actionable findings. Its main run `35823364131` was then blocked by the video-page failure below and did not deploy; the fix was published with the shorter-homepage release.

### Video page scrolls immediately

Make jumps and focus changes on `videos.html` land immediately by extending the existing `#upload` arrival rule to the whole contribution page, like the forms and research pages. Main run `35823364131` was blocked when desktop WebKit clicked the original Google-form link while focusing the upload-help summary was still smooth-scrolling the page: the retained trace records `scrollTop` 1,209 at the click and 1,511 afterwards, and the page never navigated. The same test also failed main run `35773688429`. A new regression requires focusing and opening the upload help to leave the page still; it failed on the previous CSS in all four JavaScript projects and passed 20 of 20 afterwards. Existing assertions, the exact `videos.html#upload` QR URL, provider links and permission wording are unchanged.

Publication verification: PR #4 merged as `01fc2d3` after hosted PR run `35826772084` passed all 732 browser checks, 41 Python checks and the 73-file validation. Main run `35827695065` attempt 1 failed two intermittent harness checks that had passed on the same commit: the long-letter `fill` limit (see above) and a WebKit legacy-redirect stall, both described in TESTING.md. Rerun attempt 2 passed all 732 browser checks and deployed `01fc2d3`. All 73 public files then matched `01fc2d3` byte for byte. Read-only live checks in desktop WebKit, desktop Chromium and iPhone WebKit emulation confirmed:

- the protected homepage routes, on a 2,206 px desktop homepage;
- Evidence and Options;
- the old `index.html#source-inspection-2026` link reaching its Evidence card;
- still research and QR arrivals, with a graphic opening;
- private contact with Back.

External requests were aborted. Native iPhone Air / iOS 26.5 Safari showed the homepage arrival, the old source link on its Evidence card, the research arrival with graphic 02 opening in place, and the QR upload card. On the earlier video release it also followed private contact and returned with Back.

## 22 September 2026 — video publication consent

### Video publication and optional news-media permission

Change new video submissions to require explicit YouTube publication permission, with separate optional unchecked news-media permission and a visible private-contact alternative. Preserve earlier saved scopes, including delayed uploads, existing provider links, manual review and private unmatched files. Align both Google forms, Dropbox guidance and video/privacy pages; document permission versions in maintenance-only VIDEO-PERMISSIONS.md. Add direct-arrival, private-contact and no-JavaScript regression coverage. Independent campaign, evidence and UX planning reviews informed the consent migration and media wording. Independent actual-diff reviews found and resolved stale invitation copy; rendered UX covered desktop, 390px and 320px. Both live Google forms now show required unchecked YouTube and optional unchecked media checkboxes, adjacent scope/withdrawal text and linked notices; Dropbox public guidance and its owner-only destination were verified. No response or video was sent. All 671 browser checks and 40 Python checks passed; 69 public assets validated. A new JavaScript-disabled private-contact tap failure reproduced three times; scoped immediate scrolling at the upload target fixed it. A recurring existing chart-link click failure received the same bounded fix at the learning target. All 51 focused repetitions passed, with original assertions retained. Native iPhone Air / iOS 26.5 Safari separately checked private contact/Back, the signed-out permission-form handoff and portrait/landscape layout. These provider checks establish UI configuration, not completed backend receipt. PR #3 was merged as `1cb3f52` after hosted run `35780002723` passed all 671 browser checks. Main deployment run `35781407831` then failed the unchanged desktop WebKit research-exhibit disclosure test (`lessons.spec.js:26`); 670 tests passed, validation passed and deploy was skipped. Publication verification: after the research-arrival diagnosis above, evidence-justified rerun attempt 2 of main run `35781407831` passed its browser-test job (the same 671-check suite) and deployed `1cb3f52`. All 69 public files then matched `1cb3f52` byte for byte over HTTPS. Read-only live checks in desktop WebKit, desktop Chromium and iPhone WebKit emulation confirmed the upload-card consent wording, the three provider links, private contact with Back, and the privacy-notice versions; external requests were aborted and nothing was submitted.

### Developer contributions and main-branch protection

Add a fork-to-PR contribution guide, pull-request template and repository-wide code ownership by `@ystoneman`. Document fictional test data, source attribution, private reporting routes, required validation and the distinction between public repository files and deployed assets. Record the intended main-branch protection: one code-owner approval, stale-review dismissal, resolved conversations, current-branch checks from GitHub Actions, and no force-pushes or branch deletion. Keep the owner administrator exception explicit to avoid self-review deadlock and preserve the existing private letter-publication workflow. External-contributor workflows require maintainer approval. The new guidance and configuration are maintenance files only; no visitor-facing asset changes.

Validation: all 40 Python checks passed; the staged artifact contains exactly the same 69 public files, byte-identical to the preceding release, with the contribution files excluded. Local documentation links and protection JSON were checked. On 22 September 2026, the main-branch rules and external-contributor workflow approval policy were applied and read back from GitHub. Administrator enforcement remains explicitly off. This maintenance change adds no visitor interaction; browser/PR results are recorded with the setup pull request, and no new native iOS check is required.

## 22 September 2026 — educational evidence and protected journeys

### Sofiya feedback: educational evidence and existing visitor routes

- Add the school-hosted full 8 July 2026 inspection, all category judgements and improvement areas; resolve gap 7 visibly and reconcile history, newsletter/index records, HTML/JSON/CSV. The original-source library now contains 47 records (42 reviewed, two index-only, three not retrieved); the site-research report keeps its separate identity/count.
- Add `understand.html#learning-and-results` after the existing substantive comparisons. Keep national/borough context, small cohorts, fluctuating results and Darell’s newer recovery visible. Provide responsive chart facets, accessible optional tables, final/provisional/school-reported provenance, and matching aggregate CSV/JSON downloads. Do not infer missing 2024 eligible counts.
- Explain the school’s two-year curriculum with its current alternating-topic example; distinguish inspection observations, personal experience and mixed-age/tutoring research. Hold the conflicting current class count. Append four sourced FAQ answers after the original school-place answers; add contextual family-story and consultation-question links.
- Preserve Letters, Share ideas, the complete Parent action plan arrival shortcut, six task cards, existing anchors and all report/download routes. Add learning links inside the existing comparison preview and visit card. Broaden the existing enrolment option and retain direct school enquiry, proposal context and current official admissions guidance.
- Clarify the contextual evidence route from letters and use a neutral optional mixed-age prompt on the website video page. External permission forms and their prompts are unchanged. Prepare `ENROLMENT-OUTREACH-BRIEF.md` as maintenance material only; no outreach or tracking is launched.
- Reveal linked result disclosures on incoming, repeated and history navigation. Make direct visit-card arrival immediate to fix a reproducible JavaScript-disabled WebKit tap failure. Keep native disclosure fallback and independent publication permissions.

Review: independent campaign/community, UX/discovery and evidence/editorial reviews occurred before implementation and on the actual changes. Source findings corrected inspection locators and added six available 2026 higher-standard cells. UX found the closed-disclosure chart link; it is fixed and rechecked. No remaining actionable review findings. Validation: all 666 browser checks passed under Node 24.19.0; all 40 Python checks passed and 69 public assets validated. The first focused no-JavaScript visit-card test failed in three unchanged repetitions; the scoped immediate-scroll correction passed the same regression and the full suite. One initial desktop WebKit chart-link check did not recur in four unchanged repetitions or the full run. Native iPhone Air / iOS 26.5 Safari separately verified the learning-section arrival, readable chart, direct table URL opening, touch collapse, inspection-source navigation, Safari Back, portrait/landscape inspection-card layout and temporarily enlarged text (then reset). Native horizontal table swiping was not established; labelled table scrolling was verified in rendered/browser checks. No external form was submitted. Published and verified on 22 September 2026 at 18:54 BST: commit `bc80fbb` passed all 666 hosted browser checks, 40 Python checks and the 69-file validation, then deployed successfully in [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35762169088). Seventeen live files returned HTTP 200 and matched the tested commit byte for byte: all seven changed HTML pages, three stylesheets, the comparison script, both attainment downloads, both source exports and the preserved research web/PDF routes. Native iPhone Air / iOS 26.5 Safari followed the published visit card’s learning link and displayed the sourced summary and chart. This later documentation commit changes no public assets.

### Project specialist reviews and protected journeys

- Add campaign/community, UX/discovery and evidence/editorial review skills, with scoped routing before substantive implementation and before release. Reviewers return read-only findings; the lead integrates them. Routine corrections use the criteria without requiring a panel.
- Establish one current journey register in `UX-DESIGN-DECISIONS.md`, protecting prominent participation actions and existing evidence, family, utility and download routes.
- Allowlist the six skill files as maintenance material only. The public asset set and visitor-facing files are unchanged. The surrounding school workspace routes tasks to the same repository instructions and skills without duplicating them.

Validation: all three skills passed the bundled skill validator; UI metadata and 17 local document references/anchors were checked. An independent, source-only scenario review exercised a substantive homepage/claim change, a meaning-neutral typo and a small school-visit factual update; it confirmed relevant routing, proportional review and parent-workspace access, with no material instruction defect found. All 29 existing Python checks passed. A temporary staged artifact contained exactly the same 67 public files, byte-identical to HEAD, with no instructions or skills included. No visitor interaction changed, so no new browser or native iOS run was performed. The initial setup changed no public assets; these skills were subsequently versioned with the educational-evidence release above.

## 22 September 2026 — find the 44-page other-schools report

- Add a compact homepage route with direct links to the existing PDF, readable web research and its Evidence entry.
- Make the report searchable by remembered terms including other schools, 12 schools, saved schools, closure reversals and 44-page PDF. Give the site's synthesis its own labelled card and result count; retain the 46 original source records and their CSV unchanged.
- Preserve `lessons-report.pdf`, `lessons.html` and the proposal's existing report links. Direct and repeated Evidence anchors clear incompatible filters to reveal the report; all report routes also work without JavaScript.

Validation: all 587 browser checks and 29 Python checks passed; 67 public assets validated. New journeys cover remembered search terms, both report formats, provenance, separate counts, filters/reset, direct and repeated anchors, and no-JavaScript access. Native iPhone Air / iOS 26.5 Safari separately verified the homepage web link, Safari Back, the PDF opening with 44 pages, the Evidence link and portrait/landscape layouts against a local public-file preview. No external forms were submitted. Published and verified: commit `3d14a7e` passed the hosted checks and deployed successfully in [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35750966395). The homepage, search script, new stylesheet, PDF, both research pages and existing proposal page returned HTTP 200 and matched that commit byte for byte. The live Evidence search found the report for “44-page PDF”; native iPhone Air Safari verified the published homepage shortcut and opened the 44-page PDF.

## 22 September 2026 — additional verified releases

Previously listed under Unreleased. The seven linked Actions runs were rechecked on 22 September: all completed successfully with the recorded implementation SHAs. Their original validation and live-verification records are preserved below.

### Longer letters with expandable stories

- Increase the community-letter limit to 30,000 characters across the form, public-data validation and private letter processing; preserve the complete text. Other suggestion forms retain their existing 3,000-character limit.
- Show a short opening for letters longer than 1,200 characters, with keyboard-accessible “Read full letter” and top/bottom “Show less” controls. Collapse returns the reading control into view. Short letters remain fully visible; letter links open the full story and reporting/removal links remain outside the disclosure.
- Version the changed letter script and stylesheet. Permit only reviewed local CSS with an optional numeric version in the resource validator.

Validation: all 628 browser checks and 32 Python checks passed; 67 public assets validated. Boundary tests cover 30,000/30,001 characters, emoji, exact preview/intercepted submission text, full public text, disclosure focus, incoming links/history and unchanged permission choices. Independent UX review covered the proposal and rendered desktop/narrow mobile implementation; its offscreen-collapse finding was fixed and rechecked. Native iPhone Air / iOS 26.5 Safari separately verified a fictional near-limit letter, touch expansion, both collapse controls and portrait/landscape layout against a local public-file preview. The saved provider maximum was updated and verified after reload; no external test submission was sent. Published and verified on 22 September 2026: commit `3742ec1` passed all 628 hosted browser checks and the public validation gates, then deployed successfully in [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35756354425). The letter page, script, stylesheet, unchanged letter data and general feedback page returned HTTP 200 and matched that commit byte for byte. Live Chrome confirmed the 30,000-character form and full-text expansion/collapse. Native iPhone Air / iOS 26.5 Safari followed the live reading shortcut and verified touch expansion plus top/bottom collapse with the reading control remaining visible.

### Mixed-age class video prompt

Add “What benefits has your child experienced in a mixed-age class?” to the optional recording prompts on the video page and both existing submission forms. Keep it as guidance for a video, with no new required answer or permission change. Validation: all 570 browser checks and 29 Python checks passed; 66 public assets validated. The new optional prompt was verified in both published responder views, with the existing bullet styling retained. Published and verified on 22 September 2026: commit `87598b4` passed the hosted checks and deployed successfully in [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35748329219). The public video page returned HTTP 200, matched the tested file byte for byte and displayed the prompt in the refreshed browser tab.

### Lightweight action-button motion

- Add a brief, single arrow nudge to the prominent homepage Parent action plan link, plus directional feedback on hover and keyboard focus.
- Give action-link buttons a 2px hover/focus lift and a quick press response. Use CSS transforms, no animation library, and no repeating attention animation.
- Respect reduced-motion preferences: all new movement is opt-in through the browser's no-preference media query. Labels, focus indicators and native links remain available immediately, including without JavaScript.

Validation: all 570 browser checks and 29 Python checks passed; 66 public assets validated. New coverage checks the finite arrow cue, stable spotlight hit area, hover feedback, reduced-motion behaviour and keyboard activation. Native iPhone 17 / iOS 26.5 Safari separately verified the visible homepage shortcut, meeting action button, both plan destinations and Safari Back against the local preview. No external forms were submitted. Published and verified on 22 September 2026: commit `e7d8a94` passed the hosted checks and deployed in [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35747962434). All 13 public HTML pages and the new motion stylesheet returned HTTP 200 and matched the tested files byte for byte. Native Safari checks above used the local preview; reduced-motion checks used Chromium/WebKit emulation.

### Make the parent action plan easy to find

- Add an always-visible homepage shortcut named “Parent action plan” before the meeting invitation, with a brief description of its preparation times and practical actions.
- Use the same name on the meeting invitation button and add the plan to the shared desktop navigation and mobile Menu on every public page.
- Preserve `proposal.html#parent-plan` and the separate proposal, dates, evidence and official-response routes. Let desktop links wrap at intermediate widths and load the entry-point styling as a new public asset.
- Add regression checks for discovery before scrolling on a small phone, navigation at mobile/intermediate/desktop widths and access without JavaScript. The new homepage test failed on the old page because the named shortcut was absent.

Validation: all 562 browser checks and 29 Python checks passed; 65 public assets validated. Native iPhone 17 / iOS 26.5 Safari verified the shortcut before scrolling, its destination, Safari Back, the named mobile-menu entry and portrait/landscape layouts. Desktop layout was visually reviewed. No external forms were submitted. Published and verified on 22 September 2026: commit `678db20` passed the hosted browser and privacy/security checks in [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35744829073) and deployed successfully. All 13 public HTML pages and the new stylesheet matched the tested files byte for byte. The live homepage and plan link were also verified in desktop Chrome and native iPhone Safari.


### Dropbox video uploads without sign-in

- Make a no-account permission form followed by a private Dropbox file request the primary video route. Keep the existing Google upload form live and linked for older flyers.
- Preserve the styled prompts, adult/self-recording declaration, independent YouTube choice and private-review permissions. Match the two steps by email and upload details (filename is optional for phone users); a permission response alone is not an uploaded video, and unmatched files are never publication permission.
- Explain the two storage providers, limited storage, continuation link, legacy route and withdrawal process. Add intercepted handoff coverage for all three links.

Validation: all 553 browser checks and 29 Python checks passed; 64 public assets validated. Native iPhone 17 / iOS 26.5 Safari verified the permission handoff without Google sign-in, Dropbox continuation and the account-free file picker, Safari Back, and portrait/landscape layout. Signed-out desktop checks verified required-field validation; the new editor is Restricted and its response summaries are off. Dropbox request details confirmed private ownership and zero uploaded items. The original Google form remains published and accepting responses. No completed test upload was submitted, so backend receipt is not claimed. A one-off existing desktop WebKit funding-template check passed eight unchanged repetitions and the final full suite; no funding behavior or assertions were changed. The first Linux CI run exposed a pre-existing supporter-form failure: native validation scrolled the page while the next label click was being targeted. Contribution pages now use immediate scrolling; the original required-consent, blocked-submission and label-click assertions remain, with an added in-viewport check. The isolated final suite passed all 553 browser checks and 29 Python checks, with 64 public assets validated; 80 repeated funding/supporter checks passed on all four browser projects. After incorporating the parent-plan navigation update, all 562 browser checks and 29 Python checks passed, with 65 public assets validated. A separate native iPhone Air / iOS 26.5 Safari check blocked an attempt with missing consents and verified label selection; the invalid checkbox did not automatically come into view, so native scroll-to-invalid behavior is not claimed. No real form was sent. Published and verified on 22 September 2026: commit `ae833c9` passed the final 562 browser checks and 29 Python checks and deployed in [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35746612746). The public video page, privacy page and validation stylesheet returned HTTP 200 and matched the tested files byte for byte. The existing browser tab was refreshed and displayed the no-sign-in wording.

### Private video submissions

- Add a focused Parent Voices page reached from community letters and Share ideas, with filming prompts, clear Google sign-in/file limits, a private-review explanation and written alternatives.
- Configure a separate Google Forms intake: verified email, adult/self-recording declaration, required explicit private-review consent, separate unselected Yes/No YouTube permission, optional public credit, one video up to 1 GB, one response per account and 10 GB total cap. Keep editor access restricted and response summaries off.
- Add the video privacy notice and withdrawal route. Explain account metadata, manual review/retention, identifiable face/voice, limited editing permission and public-copy limits. Do not send videos to AI screening or publish them automatically.
- Add journey tests for entry routes, external handoff, privacy/removal, recording/help disclosures and no-JavaScript access; include the new page in existing navigation/layout/link checks.

Validation: all 528 browser checks and 29 Python checks passed; 64 public assets validated. The first suite run exposed the existing desktop WebKit native validation bubble consuming a consent-label click. The test now dismisses that bubble with Escape before the ordinary label click, retaining every focus, consent and blocked-submission assertion; 40 repetitions and the full suite passed. Product consent behavior is unchanged. Native iPhone 17 / iOS 26.5 Safari verified portrait/landscape layout, menu-to-proposal navigation, the permission disclosure, the video privacy anchor, the Google sign-in handoff and Safari Back.

The owner explicitly approved Google Forms/private Drive collection and the intake was published. The upload folder is private to the owner; form editor access is restricted, response summaries are off, and all declared limits were checked. Empty Google form submission is rejected. A synthetic file upload could not be completed because the Chrome extension lacks file-URL access; receipt of a completed upload is not yet verified. No parent video or YouTube post was created.

Published and verified on 22 September 2026: commit `25961bf` passed all 528 browser checks and 29 Python checks in [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35733671997) and deployed successfully. All five changed public assets returned HTTP 200 and matched the tested local files byte for byte. Native iPhone Safari also verified the deployed page and its Google sign-in handoff. This later log-only commit changes no deployed assets.

### Lessons from other schools

- Add a concise, cited proposal summary linking to optional historical research, keeping the eight graphics and full catalogue off the main proposal page.
- Provide 12 selected reprieves, four closure comparisons, eight expandable vector graphics, readable chart data, search/outcome filters, complete methodology and a 45-source / 49-claim citations appendix.
- Redesign the financial comparison with a zero baseline and explicit forecast/scenario labels; separate cash, pledges and resolutions. Replace implied effort rankings with timing groups, highlight the transition concession, and separate paper from online petition counts.
- Offer 4800 × 3000 PNG downloads and a 44-page PDF with vector charts, searchable text and clickable source URLs. Preserve evidence limitations, current-status caveats and the distinction between 12 schools and nine grouped episodes.
- Recheck all 16 school statuses. Of 45 source URLs, 42 were retrievable; S04, S05 and S28 returned HTTP 403. Preserve their earlier inspection record and explicitly disclose the integration access limit.
- Add regression coverage for research routes, every graphic/data disclosure and download, keyboard controls, filters/reset/no results, direct links, citations and no-JavaScript use. Correct an initial table-container class mismatch exposed by the iPhone WebKit overflow check, and mobile heading word spacing found in native Safari.

Validation: all 496 browser checks and 29 Python security/data/structure checks passed; 62 public assets validated. The updated standalone pack passed its viewport, filter, citation and SVG-bounds checks. All 44 PDF pages were rendered and reviewed, with the final source-access note inspected again after its update. Native Safari on iPhone 17 / iOS 26.5 verified the menu-to-proposal route, proposal summary, chart expand/collapse, search (three Lambeth cases), outcome filter (four closures), reset (16 cases) and portrait/landscape layouts. Automated WebKit separately verified horizontal table scrolling and no page overflow.

Published and verified on 22 September 2026: implementation commit `86015ea` passed the same 496 browser checks and 29 Python checks in [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35727959355), then deployed successfully. All 23 changed public pages, scripts/data, graphics and PDF returned HTTP 200 and matched the tested local files byte for byte. The published financial graphic and deep-link disclosure were also checked in native iPhone Safari. This later log-only commit changes no deployed assets.

## Earlier work awaiting release documentation

- Add the first contributor-approved, human-reviewed community letter to the existing public board, preserving the submitted wording and display name.
- Let routine, relevant letters with new explicit publication permission appear after automated screening, with specific concerns held for human review. Update the public form and privacy notice, preserve earlier letters' human-review requirement, and keep council sharing independent.
- Describe the single publication email sent to a supplied reply address after live confirmation, including the displayed name, link and edit/removal route. Show each letter's actual assessment as `AI screened` or `Human reviewed`.
- Extend consent, no-JavaScript, mixed-review-label and invalid-label coverage. Keep real published letters out of browser and deployment test fixtures.

Screening update validation: all 453 browser checks passed locally across Chromium, WebKit and JavaScript-disabled projects; all 24 Python security/data/structure checks passed and 40 public assets validated. Separately, all 80 private workflow tests passed with fictional fixtures, including consent, withdrawal, human reconciliation and interrupted-send recovery. The first Linux CI run passed 452 checks but stopped on the existing desktop WebKit supporter consent recovery test while a native validation popup remained visible; deployment was blocked. The test now clicks the full native consent label on desktop, as it already did on touch, retaining every focus, consent and blocked-submission assertion. All 80 repeated cases and the full 453-check local suite passed after this adjustment; the original failure was not reproduced locally. Follow-up deployment verification is pending. No new simulator check was needed; product touch, focus, menu and layout code are unchanged.

Earlier letter-publication validation, before the screening update: 417 browser checks and 22 Python security/data/structure checks passed; 40 public assets validated.

## 22 September 2026 — family story wording

- Correct the role description to “Our Reception teacher and SENDCo lead” and put “like cousins” in quotation marks, preserving the personal family account.
- Validation: all 545 browser checks and 29 Python checks passed; 64 public assets validated. This is a wording-only change; no visitor interaction has changed. Published and verified: commit `95ee6b1` passed [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35742072428) and deployed successfully. The live About page returned HTTP 200, matched the tested file exactly, and contained both requested corrections.

## 22 September 2026 — shared parent action plan

- Give the homepage meeting invitation a clear preparation → meeting → response sequence and a prominent link to the parent plan.
- Add the five-step guide on Proposal & dates, with PTA preparation sessions on Friday 25 September at 9am or 3.20pm and Monday 28 September at 9am, on school grounds. Keep the council meeting on Tuesday 29 September at 3.30pm and the official response deadline of 16 October distinct.
- Include evidence, voluntary adult videos, community letters, representatives, children’s own letters, friends/family participation and continued work on alternatives. Keep additional actions in a native disclosure and mark the proposed petition as awaiting a verified link.
- Lead the FAQ with participation; retain all school-place answers, citations, search and incoming links. Reframe transfer timing conditionally, retain normal admissions/SEND instructions, and keep practical questions accessible from the homepage.
- Add regression journeys for the plan, dates, privacy wording, official-response handoff, optional actions, FAQ order/search and JavaScript-disabled use.

Validation: all 545 browser checks and 29 Python checks passed; 64 public assets validated. The new JavaScript-disabled path exposed unstable animated anchor navigation; immediate section jumps on the proposal/FAQ pages passed three repetitions. One pre-existing desktop WebKit source-filter reset failure did not recur in eight unchanged repetitions or the final full suite. Native iPhone 17 / iOS 26.5 Safari checked menu navigation, the homepage plan link, session-time shortcut, disclosures, school-place answer and portrait/landscape layouts. No external form was submitted. Published and verified: commit `ab22a97` passed all 545 browser checks and 29 Python checks in [GitHub Actions](https://github.com/ystoneman/kew-riverside-website/actions/runs/35739939328) and deployed successfully. All six changed public assets returned HTTP 200 and matched the tested local files. Native iPhone Safari verified the live homepage button, plan entry and PTA session-time shortcut.

## Meeting invitation — independent wording

- Paraphrase the meeting invitation in the parent-led site’s own voice and remove the staff quotation and personal attribution. Keep the council’s published meeting details as the public source.
- Update the existing meeting check to cover the paraphrase and absence of quotation/attribution markup.

Validation: all 417 browser checks and 22 Python security/data/structure checks passed; 40 public assets validated. Deployment remains gated on GitHub Actions; this entry records the edit without assigning an unverified publication date.

## Family story — a place to put down roots

- Rename the family-story section to “A place to put down roots” and remove the nursery-disruption paragraph. Keep the focus on deliberately choosing Kew Riverside, moving for the school and hoping for seven years of relationships and continuity.
- Copy-only change; no interaction, data or permission changes.

Validation: 417 existing browser checks and 22 Python security/data/structure checks passed. Deployment remains gated on GitHub Actions; this entry records the edit without assigning an unverified publication date.

## 22 September 2026 — meeting invitation and family story

- Put the Tuesday 29 September, 3.30pm school meeting above the homepage introduction, initially use a supplied letter excerpt and encourage broad parent/class/PTA attendance.
- Keep the date explicit; adapt the short timing label in London time and retire the invitation after the meeting date. The full proposal timetable stays available.
- Fix “herefor” in the homepage’s “Why I started this” heading. A literal space now separates the words when the responsive layout hides the line break; correct the same joining issue in the discovery introduction, date note and school-tour note.
- Add a paragraph before “Two schools in two years” expressing the family’s view of the quality of education alongside warmth, inclusion and high expectations.

Validation: 417 browser checks and 22 Python security/data/structure checks passed. The responsive word-spacing regression also reproduces the original “herefor” defect with the old markup. Meeting checks cover date labels, expiry at London midnight, source/details links, placement before the introduction and the no-JavaScript fallback. Publication remains gated on GitHub Actions validation and browser checks.

## 22 September 2026 — visitor routes, practical answers and simpler contributions

Implemented 22 September 2026. See the design record for the options considered and the reasons for this iteration.

- Add six homepage routes and an upcoming-date strip to make practical answers, evidence and actions easier to find.
- Add a dedicated 12-question FAQ with local search, source links and native disclosures, including school-place timing and the limits of the published deficit figure.
- Separate the six-stage conditional future process from the longer historical record.
- Clarify shared actions as **Community letters / Read or write** and **Share ideas / Evidence & suggestions**.
- Simplify contributions into a single-column, six-category form with progressive optional details and publication choices, retaining private intake and a reviewed public board.
- Record the rationale in [UX-DESIGN-DECISIONS.md](UX-DESIGN-DECISIONS.md), and extend regression coverage for the changed visitor journeys.

Validation: 388 browser checks passed across Chromium, WebKit, touch, keyboard and JavaScript-disabled projects; 22 Python security, source/data and structure checks passed. Manual responsive browser review covered the action buttons, homepage routes, submission page and FAQ. A fresh Xcode Simulator check was blocked by the locked Mac; responsive browser checks are not claimed as native iOS verification. GitHub Pages deployment remains gated on the repository checks.

## 22 September 2026

- Added the Understand page with sourced Richmond school comparisons, pupil-trend views, a matched capacity snapshot, year-group comparisons, accessible tables, CSV download and reproducible data checks. [e6ca3af](https://github.com/ystoneman/kew-riverside-website/commit/e6ca3af)
- Expanded mobile consent recovery coverage to touch interactions and native validation focus. [d711b41](https://github.com/ystoneman/kew-riverside-website/commit/d711b41)
- Updated outside-touch menu dismissal for Safari without depending on synthetic click events. [acefdc6](https://github.com/ystoneman/kew-riverside-website/commit/acefdc6)
- Fixed iOS menu-link interaction and added a browser regression suite as a deployment prerequisite, with testing and maintenance guidance. [8aed4ad](https://github.com/ystoneman/kew-riverside-website/commit/8aed4ad)
- Corrected the family's intended school journey to seven years and clarified the teacher's attribution and extended-family account. [86ae455](https://github.com/ystoneman/kew-riverside-website/commit/86ae455)
- Added a sourced, exploratory enrolment-campaign option with suggested social channels and a school-visit route. This did not launch a campaign. [5e9ea33](https://github.com/ystoneman/kew-riverside-website/commit/5e9ea33)

## 21 September 2026

- Moved shared participation styling to a fresh asset URL to avoid older cached styles. [06fef38](https://github.com/ystoneman/kew-riverside-website/commit/06fef38)
- Made participation more prominent in the shared navigation and refined the community-letter reading and writing journeys. [102c044](https://github.com/ystoneman/kew-riverside-website/commit/102c044)
- Added the council leaflet's pupil series, distinguishing reported years from forecasts, and practical consultation answers. [9e6f4e8](https://github.com/ystoneman/kew-riverside-website/commit/9e6f4e8)
- Excluded the legacy Pages marker from the validated deployment artifact. [0335ee7](https://github.com/ystoneman/kew-riverside-website/commit/0335ee7)
- Hardened forms, public-board data validation and the Pages publishing process, including explicit deployment allowlists and privacy/security checks. [07ebdb4](https://github.com/ystoneman/kew-riverside-website/commit/07ebdb4)
- Updated the maintenance record for verified private feedback delivery. [8d6ae14](https://github.com/ystoneman/kew-riverside-website/commit/8d6ae14)
- Added exploratory crowdfunding as an option and private funding feedback, without accepting donations or pledges. [0cbcf78](https://github.com/ystoneman/kew-riverside-website/commit/0cbcf78)
- Expanded the family story with Sofiya's account of choosing the school. [3e91cc5](https://github.com/ystoneman/kew-riverside-website/commit/3e91cc5)
- Carried supporter references into private removal requests. [a26271e](https://github.com/ystoneman/kew-riverside-website/commit/a26271e)
- Clarified the parent-led purpose and added confirmed supporter contributions. [0769218](https://github.com/ystoneman/kew-riverside-website/commit/0769218)
- Added the verified proposal timetable and guide to the public decision process. [5b036ff](https://github.com/ystoneman/kew-riverside-website/commit/5b036ff)
- Added reviewed community letters with separate public-publication and council-sharing permissions. [554e092](https://github.com/ystoneman/kew-riverside-website/commit/554e092)
- Added a printable PDF checklist and spreadsheet-friendly CSV source index. [aab36bc](https://github.com/ystoneman/kew-riverside-website/commit/aab36bc)
- Added private feedback intake and a reviewed suggestions board. [a40ce29](https://github.com/ystoneman/kew-riverside-website/commit/a40ce29)
- Created the initial Kew Riverside evidence hub. [f1fceab](https://github.com/ystoneman/kew-riverside-website/commit/f1fceab)

## How to add an entry

Start an Unreleased entry when a change affects a visitor journey, evidence or dates, privacy, security or publishing. State the problem and resulting behaviour briefly. Before moving it into a dated release, record the checks actually completed and the publication outcome; use a verified commit or deployment reference when available. If publication is unverified, say so. Link material design choices to [UX-DESIGN-DECISIONS.md](UX-DESIGN-DECISIONS.md). Do not include private correspondence, intake contents, secrets or invented verification claims.
