const {test,expect}=require('./fixtures');
const media='/media/kew-petition-film-ram-20261014.mp4?v=2026101805';
const portrait='/media/kew-petition-film-ram-4x5-20261014.mp4?v=2026101805';
const mediaRoute='**/media/kew-petition-film-ram-*.mp4*';
const selectedMedia=page=>page.viewportSize().width<=700?portrait:media;
const parliament='https://petition.parliament.uk/petitions/787773';
const petition='https://www2.richmond.gov.uk/Account/ePetitionDetails.aspx?ID=249';
const rally='https://www.youtube.com/shorts/vkmH3aUkqsY';

test('Campaign video: the opening retains its background soundtrack before narration',async({page})=>{
 await page.goto('/index.html#campaign-film');
 const rms=await page.evaluate(async url=>{
  const context=new OfflineAudioContext(2,1,48000);
  const buffer=await context.decodeAudioData(await (await fetch(url)).arrayBuffer());
  const channel=buffer.getChannelData(0);
  const start=Math.round(.30*buffer.sampleRate),end=Math.round(1.25*buffer.sampleRate);
  let energy=0;for(let i=start;i<end;i++)energy+=channel[i]*channel[i];
  return Math.sqrt(energy/(end-start));
 },selectedMedia(page));
 expect(rms,'The music/effects opening must not become silent in a narration-only remux').toBeGreaterThan(.002);
});

test('Homepage features the rally and keeps the council petition and dated archive below it',{tag:'@home-smoke'},async({page,hasTouch})=>{
 const requests=[];
 page.on('request',r=>{const url=new URL(r.url());if(url.pathname.endsWith('.mp4')||url.hostname.endsWith('youtube.com'))requests.push(r.url());});
 await page.route(rally,route=>route.fulfill({contentType:'text/html',body:'<h1>Fictional rally watch page</h1>'}));
 await page.clock.setFixedTime(new Date('2026-12-01T12:00:00Z'));
 await page.goto('/index.html#rally-video');
 const feature=page.locator('#rally-video');
 const watch=feature.getByRole('link',{name:'Watch the rally video on YouTube'});
 expect(await feature.evaluate(el=>el.previousElementSibling.classList.contains('hero-grid'))).toBe(true);
 await expect(feature.getByRole('heading')).toHaveText('The rally at York House');
 await expect(feature.locator('time').first()).toHaveAttribute('datetime','2026-11-12');
 await expect(watch).toHaveAttribute('href',rally);
 await expect(page.locator('main a[href="'+petition+'"]')).toHaveCount(3);
 await expect(page.locator('#petition-action, #film-petition-action')).toHaveText(['View the council petition','View the council petition']);
 await expect(page.locator('#film-petition-note')).toHaveText('The council petition closed on 24 November 2026.');
 await expect(page.locator('.rally-video-watch + .film-petition #film-petition-action')).toHaveAttribute('href',petition);
 const archive=page.locator('#campaign-film');
 await expect(archive).not.toHaveAttribute('open');
 await expect(archive.locator('summary').first()).toHaveText('Campaign film · 14 October 2026');
 expect(requests).toEqual([]);
 if(hasTouch) await watch.tap();else{await watch.focus();await page.keyboard.press('Enter');}
 await expect(page).toHaveURL(rally);
 await page.goBack();
 await expect(watch).toBeInViewport();
 await archive.locator('summary').first().click();
 await expect(page.locator('#film-context')).toContainText('closed on 24 November 2026');
 await expect(page.locator('#film-play')).toBeVisible();
 await expect(page.locator('#campaign-film-video')).toHaveCount(0);
 await expect(page.locator('#film-transcript')).not.toHaveAttribute('open');
 await page.locator('#film-transcript > summary').click();
 await expect(page.locator('#film-transcript')).toContainText('No final decision has been made.');
 await expect(page.locator('#film-transcript')).toContainText('View or sign');
 expect(requests).toEqual([rally]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('Campaign film: user playback advances, pauses and seeks with same-origin media',async({page,hasTouch})=>{
 const errors=[];page.on('console',m=>{if(m.type()==='error' && /Content Security Policy|Refused to/i.test(m.text()))errors.push(m.text());});
 await page.goto('/index.html#campaign-film');
 if(hasTouch)await page.locator('#film-play').tap();else{await page.locator('#film-play').focus();await page.keyboard.press('Enter');}
 const video=page.locator('#campaign-film-video');
 await expect(video).toBeVisible();
 await expect.poll(()=>video.evaluate(v=>v.currentTime),{timeout:15000}).toBeGreaterThan(.2);
 expect(await video.evaluate(v=>({muted:v.muted,volume:v.volume,hasAudio:!!(v.webkitAudioDecodedByteCount || v.audioTracks?.length || v.mozHasAudio),controls:v.controls,inline:v.playsInline})) ).toMatchObject({muted:false,volume:1,controls:true,inline:true});
 expect(await video.evaluate(v=>v.duration)).toBeCloseTo(85.5,0);
 expect(await video.evaluate(v=>[v.videoWidth,v.videoHeight])).toEqual(page.viewportSize().width<=700?[1080,1350]:[1920,1080]);
 await video.evaluate(v=>v.pause());expect(await video.evaluate(v=>v.paused)).toBe(true);
 await video.evaluate(v=>{v.currentTime=60;});
 await expect.poll(()=>video.evaluate(v=>!v.seeking && v.readyState>=2)).toBe(true);
 expect(await video.evaluate(v=>v.currentTime)).toBeCloseTo(60,0);
 expect(await video.evaluate(v=>v.error)).toBeNull();
 expect(errors).toEqual([]);
});

test('Campaign film: a media error offers retry and direct-file recovery',async({page})=>{
 await page.route(mediaRoute,r=>r.fulfill({contentType:'video/mp4',body:'Invalid video bytes for recovery test'}));
 await page.goto('/index.html#campaign-film');await page.locator('#film-play').click();
 await expect(page.locator('#film-status')).toContainText('Playback could not start');
 await expect(page.locator('#film-play')).toBeFocused();
 await expect(page.locator('.film-download:visible')).toHaveAttribute('href',selectedMedia(page).slice(1));
});

test('Campaign film: a failed script preserves a dated fallback and transcript',async({page})=>{
 await page.route('**/campaign-film.js*',r=>r.fulfill({contentType:'text/javascript',body:'/* Film script unavailable in this test. */'}));
 await page.goto('/index.html#campaign-film');
 const summary=page.locator('#film-heading');
 await expect(summary).toBeInViewport();
 if(await page.locator('#campaign-film').getAttribute('open')===null) await summary.press('Enter');
 await expect(page.locator('.film-player .film-poster:visible')).toHaveAttribute('href',selectedMedia(page).slice(1));
 await expect(page.locator('#film-heading')).toContainText('14 October 2026');
 await page.locator('#film-transcript > summary').click();await expect(page.locator('#film-transcript')).toContainText('Please share this film.');
});

test('Campaign film: Retry recovers after the first media response fails',async({page})=>{
 let requests=0;
 await page.route(mediaRoute,r=>++requests===1?r.fulfill({contentType:'video/mp4',body:'Invalid first response'}):r.continue());
 await page.goto('/index.html#campaign-film');await page.locator('#film-play').click();
 await expect(page.locator('#film-status')).toContainText('Playback could not start');
 await page.locator('#film-play').click();
 await expect.poll(()=>page.locator('#campaign-film-video').evaluate(v=>v.currentTime),{timeout:15000}).toBeGreaterThan(.2);
 await expect(page.locator('#film-status')).toBeHidden();
 await expect(page.locator('.film-download:visible')).toHaveCount(0);
 expect(requests).toBeGreaterThan(1);
});

test.describe('Campaign film without JavaScript',()=>{
 test.use({javaScriptEnabled:false});
 test('Dated native-link fallback and transcript remain usable',async({page})=>{
  await page.goto('/index.html#campaign-film');
  await expect(page.locator('#film-heading')).toBeInViewport();
  await page.locator('#film-heading').click();
  await expect(page.locator('.film-player .film-poster:visible')).toHaveAttribute('href',selectedMedia(page).slice(1));
  await expect(page.locator('#film-heading')).toContainText('14 October 2026');
  await expect(page.locator('#petition-note')).toContainText('11 June 2027');
  await expect(page.locator('main a[href="'+petition+'"]')).toHaveCount(1);
 await expect(page.locator('#petition-action, #film-petition-action')).toHaveCount(2);
 await expect(page.locator('#petition-progress .petition-source a')).toHaveAttribute('href',petition);
  await expect(page.locator('#film-petition-action')).toHaveText('Sign the Parliament petition');
  await page.locator('#film-share-fallback > summary').click();
  await expect(page.locator('#film-share-url')).toHaveValue('https://savekewriversideprimaryschool.org/#campaign-film');
  await expect(page.locator('#film-share-fallback a[download]')).toHaveCount(2);
  await expect(page.locator('#film-youtube')).toHaveAttribute('href','https://youtu.be/1JIaigtPth0');
  await expect(page.locator('.film-download:visible')).toHaveCount(0);
  await page.locator('#film-transcript > summary').click();await expect(page.locator('#film-transcript')).toContainText('Please share this film.');
 });
});

for(const [at,closed,consultation] of [
 ['2026-10-16T22:59:59Z',false,true],['2026-10-16T23:00:00Z',false,false],
 ['2026-11-24T23:59:59Z',false,false],['2026-11-25T00:00:00Z',true,false],
])test(`Campaign film: London-date invitation at ${at}`,async({page})=>{
 await page.clock.setFixedTime(new Date(at));await page.goto('/index.html#campaign-film');
 await expect(page.locator('#petition-action')).toHaveText(closed?'View the council petition':'Sign the petition');
 await expect(page.locator('#film-petition-action')).toHaveText(closed?'View the council petition':'Sign the petition');
 expect(await page.locator('#film-petition-note').textContent()).toBe(await page.locator('#petition-note').textContent());
 await expect(page.locator('#film-play')).toBeVisible();
 if(consultation)await expect(page.locator('#petition-note')).toContainText('does not replace');
 else await expect(page.locator('#petition-note')).not.toContainText('consultation response');
});

test('Campaign film: playback and sharing remain available after the originally advertised deadline',async({page})=>{
 await page.clock.setFixedTime(new Date('2027-01-14T00:00:00Z'));
 await page.goto('/index.html#campaign-film');
 await expect(page.locator('#film-heading')).toBeInViewport();
 await expect(page.locator('#film-context')).toContainText('closed on 24 November 2026');
 await expect(page.locator('#film-share-trigger')).toBeVisible();
 await page.locator('#film-play').click();
 const video=page.locator('#campaign-film-video');
 await expect.poll(()=>video.evaluate(v=>v.currentTime),{timeout:15000}).toBeGreaterThan(.2);
 await page.locator('#film-heading').click();
 await expect(video).toBeHidden();
 await expect.poll(()=>video.evaluate(v=>v.paused)).toBe(true);
});

test('Campaign film: the original shared fragment still works after both featured handoffs',async({page,hasTouch})=>{
 await page.route(rally,r=>r.fulfill({contentType:'text/html',body:'<h1>Fictional rally watch page</h1>'}));
 await page.route(parliament,r=>r.fulfill({contentType:'text/html',body:'<h1>Fictional petition</h1>'}));
 await page.clock.setFixedTime(new Date('2026-12-11T12:00:00Z'));
 await page.goto('/index.html');await page.goto('/index.html#rally-video');
 const watch=page.getByRole('link',{name:'Watch the rally video on YouTube'});
 if(hasTouch) await watch.tap();else await watch.press('Enter');
 await expect(page).toHaveURL(rally);await page.goBack();
 await page.locator('#film-petition-action').press('Enter');await expect(page).toHaveURL(parliament);
 await page.goBack();await expect(page).toHaveURL(/#rally-video$/);
 await page.goto('/index.html#campaign-film');
 await expect(page.locator('#film-heading')).toBeInViewport();
 await expect(page.locator('#film-play')).toBeVisible();
});

for(const width of [320,390,700,701,1440])test(`Campaign film: ${width}px chooses a matching poster, frame and single MP4`,async({page})=>{
 const requested=[];page.on('request',r=>{if(new URL(r.url()).pathname.endsWith('.mp4'))requested.push(new URL(r.url()).pathname+new URL(r.url()).search);});
 await page.setViewportSize({width,height:844});await page.goto('/index.html#campaign-film');
 const expected=selectedMedia(page);const ratio=width<=700?4/5:16/9;
 await expect(page.locator('.film-download:visible')).toHaveCount(0);
 // WebKit rejects decode() when a lazy poster's deferred load starts after the call.
 const poster=page.locator('#film-play img');
 await expect.poll(()=>poster.evaluate(img=>img.complete&&img.naturalWidth>0),{message:'The lazy-loaded poster has loaded before decoding'}).toBe(true);
 await poster.evaluate(img=>img.decode());
 expect(await poster.evaluate(img=>img.naturalWidth/img.naturalHeight)).toBeCloseTo(ratio,2);
 expect(requested).toEqual([]);
 await page.locator('#film-play').click();const video=page.locator('#campaign-film-video');
 await expect.poll(()=>video.evaluate(v=>v.currentTime),{timeout:15000}).toBeGreaterThan(.1);
 await expect(video).toHaveAttribute('src',expected.slice(1));
 const bounds=await page.locator('.film-player').boundingBox();expect(bounds.width/bounds.height).toBeCloseTo(ratio,2);
 expect([...new Set(requested)]).toEqual([expected]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

for(const [start,end]of[[390,844],[1440,390]])test(`Campaign film: resizing ${start} to ${end}px preserves the selected cut and playback time`,async({page})=>{
 const requested=[];page.on('request',r=>{if(new URL(r.url()).pathname.endsWith('.mp4'))requested.push(new URL(r.url()).pathname+new URL(r.url()).search);});
 await page.setViewportSize({width:start,height:844});await page.goto('/index.html#campaign-film');const expected=selectedMedia(page);
 await page.locator('#film-play').click();const video=page.locator('#campaign-film-video');await expect.poll(()=>video.evaluate(v=>v.currentTime),{timeout:15000}).toBeGreaterThan(2);
 const before=await video.evaluate(v=>{window.rotationVideo=v;return v.currentTime;});
 await page.setViewportSize({width:end,height:390});
 expect(await video.evaluate(v=>v.currentTime)).toBeGreaterThanOrEqual(before);await expect(video).toHaveAttribute('src',expected.slice(1));
 expect(await video.evaluate(v=>v===window.rotationVideo)).toBe(true);
 const bounds=await page.locator('.film-player').boundingBox();expect(bounds.width/bounds.height).toBeCloseTo(start<=700?4/5:16/9,2);
 await expect.poll(()=>video.evaluate(v=>v.currentTime),{timeout:10000}).toBeGreaterThan(before+.2);
 expect([...new Set(requested)]).toEqual([expected]);
});

test('Campaign film: keyboard focus on Play stays visible inside the rounded player',async({page})=>{
 // The player clips its overflow; an outset ring would be cut off (riverside redesign UX review).
 for(const colorScheme of ['light','dark']){
  await page.emulateMedia({colorScheme});
  await page.goto('/index.html');
  await page.locator('#film-heading').press('Enter');
  const play=page.locator('#film-play');
  await play.scrollIntoViewIfNeeded();
  await play.focus();
  await expect(play).toBeFocused();
  await expect(play).toHaveCSS('outline-style','solid');
  expect(await play.evaluate(el=>parseFloat(getComputedStyle(el).outlineOffset))).toBeLessThan(0);
 }
});
test('Campaign film: Retry after resizing selects the current viewport cut',async({page})=>{
 let first=true;await page.route(mediaRoute,r=>{if(first){first=false;return r.fulfill({contentType:'video/mp4',body:'Invalid first response'});}return r.continue();});
 await page.setViewportSize({width:390,height:844});await page.goto('/index.html#campaign-film');await page.locator('#film-play').click();await expect(page.locator('#film-status')).toContainText('Playback could not start');
 await page.setViewportSize({width:1440,height:1000});await page.locator('#film-play').click();const video=page.locator('#campaign-film-video');await expect.poll(()=>video.evaluate(v=>v.currentTime),{timeout:15000}).toBeGreaterThan(.1);await expect(video).toHaveAttribute('src',media.slice(1));
});

for (const mode of ['native','cancelled','clipboard','manual']) test(`Campaign film sharing: ${mode} keeps the video link and recovery usable`,async({page})=>{
 await page.addInitScript(mode=>{
  window.videoShares=[];window.videoCopies=[];
  Object.defineProperty(navigator,'share',{configurable:true,value:mode==='native'||mode==='cancelled'?async data=>{window.videoShares.push(data);if(mode==='cancelled')throw new DOMException('Cancelled','AbortError');}:undefined});
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:mode==='manual'?undefined:{writeText:async text=>window.videoCopies.push(text)}});
 },mode);
 await page.clock.setFixedTime(new Date('2026-12-11T12:00:00Z'));
 await page.goto('/index.html?utm_source=fictional#campaign-film');
 await page.locator('#film-share-trigger').click();
 const canonical='https://savekewriversideprimaryschool.org/#campaign-film';
 if(mode==='native'||mode==='cancelled'){
  expect(await page.evaluate(()=>window.videoShares)).toEqual([{title:'Keep Kew Riverside open — narrated by Ram',url:canonical}]);
  expect(await page.evaluate(()=>window.videoCopies)).toEqual([]);
  await expect(page.locator('#film-share-fallback')).not.toHaveAttribute('open');
 }else if(mode==='clipboard'){
  expect(await page.evaluate(()=>window.videoCopies)).toEqual([canonical]);
  await expect(page.locator('#film-share-status')).toHaveText('Video link copied.');
 }else{
  await expect(page.locator('#film-share-url')).toBeFocused();
  await expect(page.locator('#film-share-url')).toHaveValue(canonical);
  expect(await page.locator('#film-share-url').evaluate(el=>el.selectionEnd-el.selectionStart)).toBe(canonical.length);
 }
 await expect(page.locator('#film-share-trigger')).toBeEnabled();
 await expect(page.locator('#film-petition-action')).toHaveAttribute('href',parliament);
});

test('Campaign film: an expired petition click keeps its target stable and updates both invitations',async({page})=>{
 await page.clock.setFixedTime(new Date('2026-11-24T23:59:59Z'));
 await page.goto('/index.html#campaign-film');
 const link=page.locator('#film-petition-action');await link.scrollIntoViewIfNeeded();
 const before=await link.boundingBox();
 await page.clock.setFixedTime(new Date('2026-11-25T00:00:00Z'));
 await link.dispatchEvent('pointerdown');
 expect(await link.boundingBox()).toEqual(before);
 await expect(link).toHaveText('Sign the petition');
 await page.route(petition,r=>r.fulfill({contentType:'text/html',body:'<h1>Fictional closed petition</h1>'}));
 await link.click();await expect(page).toHaveURL(petition);
 await page.goBack();await expect(link).toHaveText('View the council petition');
 await expect(page.locator('#film-petition-note')).toContainText('closed on 24 November 2026');
});
