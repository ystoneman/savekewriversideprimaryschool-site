"""Validate public files before committing or deploying. Python standard library only."""
import argparse
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import shutil
import subprocess
from urllib.parse import urlsplit
from public_data import validate_board

ROOT = Path(__file__).resolve().parents[2]
PUBLIC_FILES = frozenset('''
petition-progress.js petition-progress.css
sitemap.xml robots.txt home-stage.js home-actions.js home-landing.css footer-links.css
campaign-film.js campaign-film.css media/kew-petition-film-ram-20261014.mp4 images/campaign-film-20261014.jpg
media/kew-petition-film-ram-4x5-20261014.mp4 images/campaign-film-4x5-20261014.jpg
simplify.js simplify.css
images/school-discovery-480.jpg images/school-discovery-960.jpg images/school-project-480.jpg images/school-project-960.jpg images/york-house-rally-20261112-800.jpg images/york-house-rally-20261112-1600.jpg
images/york-house-rally-illustration-480.jpg images/york-house-rally-illustration-960.jpg
rally.html rally.css rally-6-october.ics
fundraising-trustees.html fundraising-admin.html fundraising-briefs.css
visit/index.html qr/kew-riverside-website-qr.png qr/kew-riverside-website-qr.svg qr/kew-riverside-visit-qr.png qr/kew-riverside-visit-qr.svg qr/savekewriverside-home-qr.png qr/savekewriverside-home-qr.svg qr/savekewriverside-visit-qr.png qr/savekewriverside-visit-qr.svg
theme.css theme.js
analytics.js analytics.css analytics-config.json
videos.html videos.css videos.js evidence.html options.html options.css options.js homepage.css homepage.js
lessons.html lessons-sources.html lessons-data.json lessons.css lessons.js lessons-report.pdf lessons-01-where-proposals-stopped.png lessons-01-where-proposals-stopped.svg lessons-02-recorded-reasons-matrix.png lessons-02-recorded-reasons-matrix.svg lessons-03-isle-of-wight-cohort.png lessons-03-isle-of-wight-cohort.svg lessons-04-fletching-funding-and-budget.png lessons-04-fletching-funding-and-budget.svg lessons-05-reprieve-versus-recovery.png lessons-05-reprieve-versus-recovery.svg lessons-06-where-to-focus-effort.png lessons-06-where-to-focus-effort.svg lessons-07-efforts-that-did-not-prevent-closure.png lessons-07-efforts-that-did-not-prevent-closure.svg lessons-08-petitions-and-outcomes.png lessons-08-petitions-and-outcomes.svg
meeting.css meeting.js faq.html discovery.css discovery.js research-discovery.css about.html app.js applications.csv community.css corrections.html
corrections.js favicon.svg feedback.css feedback.html feedback.js index.html insights.css orientation.css navigation.js participation.css parent-plan.css button-motion.css enrolment.css
letters.html letters.js letters.json privacy.html proposal.css proposal.html
kew-budget-summary-2026.pdf response-checklist.md response-checklist.pdf sources.csv sources.json styles.css
suggestions.json supporters.html supporters.js supporters.json
attainment-data.json attainment.csv case-evidence-data.json case-evidence.csv
understand.html understand.css understand.js understand-data.json richmond-schools.csv
voice.css voice.js contribute.css sent.html sent.js private-form.js respond-reminder.ics
og-home.png og-letters.png og-ideas.png og-videos.png
og-fundraising-trustees-v1.png og-fundraising-admin-v1.png
dates.html get-involved.html updates.html questions.html campaign.css campaign.js images/york-house-rally.jpg images/save-our-schools-20261207.jpg
design.css images/riverside-landscape.svg fonts/OFL-Archivo.txt fonts/OFL-Instrument-Sans.txt
fonts/archivo-latin.woff2 fonts/archivo-latin-ext.woff2 fonts/instrument-sans-latin.woff2 fonts/instrument-sans-latin-ext.woff2
'''.split())
MAINTENANCE_FILES = frozenset('''
tests/browser/mobile-header.spec.js tests/browser/mobile-feedback.spec.js tests/browser/mobile-letters.spec.js tests/browser/mobile-reading.spec.js tests/browser/mobile-contact-support.spec.js
.github/scripts/pr_browser_reuse.py .github/scripts/test_pr_browser_reuse.py
.github/scripts/test_browser_workflow.py
tests/browser/home-landing.spec.js tests/unit/home-landing.test.cjs
tests/browser/campaign-film.spec.js tests/browser/petition-progress.spec.js
tests/review-evidence/campaign-film-320.png tests/review-evidence/campaign-film-390.png tests/review-evidence/campaign-film-1440.png
tests/review-evidence/campaign-socials-mobile.png tests/review-evidence/campaign-socials-desktop.png
tests/review-evidence/riverside-home-1440.png tests/review-evidence/riverside-home-390.png tests/review-evidence/riverside-get-involved-1440.png tests/review-evidence/riverside-get-involved-390.png
tests/browser/simple-guides.spec.js tests/browser/simple-research.spec.js tests/browser/simple-participation.spec.js tests/browser/simplification.spec.js
SEO-OPERATIONS.md .github/scripts/build_seo.py .github/scripts/test_seo.py tests/browser/seo.spec.js
SEO-IMPLEMENTATION-PLAN.md
tests/browser/campaign.spec.js
.github/scripts/deployment_queue.py .github/scripts/test_deployment_queue.py
.github/scripts/compatibility-assets.json .github/scripts/compatibility_release.py .github/scripts/test_compatibility_release.py CONSOLIDATION.md
tests/review-evidence/research-update-mobile.png tests/review-evidence/research-update-desktop.png
tests/browser/research-update.spec.js
.github/scripts/build_old_site_redirect.py .github/scripts/old_site_redirect.js .github/scripts/old_site_redirect.css .github/scripts/test_old_site_redirect.py tests/browser/old-site-redirect.spec.js
tests/browser/fundraising-briefs.spec.js
.github/scripts/build_navigation.py tests/browser/orientation.spec.js
tests/browser/clarity.spec.js tests/browser/rally.spec.js tests/browser/campaign-site.spec.js
tests/browser/qr.spec.js
tests/browser/theme.spec.js
VIDEO-PERMISSIONS.md CONTRIBUTING.md .github/CODEOWNERS .github/pull_request_template.md .github/branch-protection.json
.agents/skills/kew-campaign-review/SKILL.md .agents/skills/kew-campaign-review/agents/openai.yaml
.agents/skills/kew-ux-review/SKILL.md .agents/skills/kew-ux-review/agents/openai.yaml
.agents/skills/kew-evidence-review/SKILL.md .agents/skills/kew-evidence-review/agents/openai.yaml
ANALYTICS.md tests/browser/analytics.spec.js analytics-backend/worker.mjs analytics-backend/worker.test.mjs analytics-backend/labels.json analytics-backend/schema.sql analytics-backend/wrangler.jsonc analytics-backend/README.md
ENROLMENT-OUTREACH-BRIEF.md .github/scripts/build_learning.py .github/scripts/test_learning.py .github/scripts/build_case_evidence.py .github/scripts/test_case_evidence.py .github/scripts/build_checklist.py .github/scripts/build_sources.py tests/browser/sofiya.spec.js
tests/browser/videos.spec.js tests/browser/top-journeys.spec.js tests/browser/homepage.spec.js tests/browser/harness.spec.js
.github/scripts/build_lessons.py .github/scripts/test_lessons.py tests/browser/lessons.spec.js
.nojekyll .gitignore .gitattributes README.md CODEX-HANDOFF.md .github/workflows/pages.yml
.github/scripts/check_site.py .github/scripts/public_data.py
.github/scripts/build_video_letters.py .github/scripts/test_video_letters.py tests/browser/video-letters.spec.js
.github/scripts/test_security.py .github/scripts/test_site_structure.py
AGENTS.md CLAUDE.md DESIGN.md TESTING.md CHANGELOG.md UX-DESIGN-DECISIONS.md package.json package-lock.json playwright.config.js
tests/browser/fixtures.js tests/browser/server.js tests/browser/mobile.spec.js
tests/browser/desktop.spec.js tests/browser/no-javascript.spec.js
tests/browser/contributions.spec.js tests/browser/evidence.spec.js tests/browser/boards.spec.js
tests/browser/visitor-journeys.spec.js tests/browser/understand.spec.js tests/browser/participation.spec.js .github/scripts/build_understand.py .github/scripts/test_understand.py
'''.split())
CSP = "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'self' https://gateway.umami.is/api/send https://kew-riverside-statistics.analytics-backend.workers.dev/count; base-uri 'none'; object-src 'none'; frame-src 'none'; form-action 'self' https://formspree.io; upgrade-insecure-requests"
LETTERS_CSP = CSP.replace("frame-src 'none'", 'frame-src https://www.youtube-nocookie.com')
HOME_CSP = CSP.replace("img-src 'self';", "img-src 'self'; media-src 'self';").replace("workers.dev/count;", "workers.dev/count https://kew-riverside-statistics.analytics-backend.workers.dev/petition;")
SECRET_PATTERNS = [
    r'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----',
    r'\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{50,})\b',
    r'\bAKIA[0-9A-Z]{16}\b',
    r'\b(?:sk_live_|sk-proj-|sk-ant-api)[A-Za-z0-9_-]{20,}',
]

# Redirect entry points have dedicated journey tests instead of shared navigation.
REDIRECT_PAGES = frozenset({'visit/index.html'})
# Archived in place (13 October 2026): still served for old links, never linked
# from a live page, and marked with a banner and noindex by build_navigation.py.
ARCHIVED_PAGES = frozenset('''
proposal.html faq.html rally.html supporters.html fundraising-trustees.html fundraising-admin.html
'''.split())
# The privacy notice must say where named public-role information is published.
ARCHIVED_LINK_EXEMPTIONS = frozenset({('privacy.html', 'proposal.html#who-decides'), ('lessons-sources.html', 'https://savekewriversideprimaryschool.org/proposal.html')})



def archived_links(name, data):
    """Links from a live page to an archived page. Hidden homepage legacy routes,
    which forward old shared fragments, are compatibility entries, not links."""
    if name == 'index.html':
        data = re.sub(r'<aside class="legacy-route\b.*?</aside>', '', data, flags=re.S)

    found = set()
    for href in re.findall(r'<a\b[^>]*\bhref="([^"]+)"', data):
        url = urlsplit(href)
        if not url.scheme and not url.netloc and url.path in ARCHIVED_PAGES and (name, href) not in ARCHIVED_LINK_EXEMPTIONS:
            found.add(href)
    return found


def checklist_archived_links(text):
    """Links from the response checklist Markdown (the source of the PDF linked
    from Get involved) to archived pages, relative or on the canonical domain."""
    found = set()
    for href in re.findall(r'\]\(([^)\s]+)\)', text):
        url = urlsplit(href)
        if url.netloc in ('', 'savekewriversideprimaryschool.org') and url.path.lstrip('/') in ARCHIVED_PAGES:
            found.add(href)
    return found


def require(ok, message):
    if not ok: raise ValueError(message)


class Page(HTMLParser):
    def __init__(self, text, expected_csp=None, *, home_media=False):
        super().__init__()
        self.home_media = home_media
        self.expected_csp = expected_csp if expected_csp is not None else HOME_CSP if home_media else CSP
        self.csp = False
        self.referrer = False
        self.inputs = {}
        self.named_inputs = {}
        self.feed(text)
        require(self.csp and self.referrer, 'Missing security or referrer policy.')

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        require(not any(k.startswith('on') or k == 'style' for k in a), 'Inline handler or style is forbidden.')
        require(tag not in {'base', 'iframe', 'object', 'embed', 'style'}, 'Unexpected active or embedded content.')
        if tag == 'meta' and a.get('http-equiv', '').lower() == 'content-security-policy':
            require(a.get('content') == self.expected_csp, 'Security policy has changed; review it explicitly.')
            self.csp = True
        if tag == 'meta' and a.get('name') == 'referrer':
            require(a.get('content') == 'strict-origin-when-cross-origin', 'Keep form domain validation compatible without leaking query strings.')
            self.referrer = True
        if tag in {'script', 'link', 'img', 'form', 'video', 'source', 'track'}:
            require(self.csp, 'Policy must precede all resources and forms.')
        if tag in {'video', 'source', 'track'}:
            require(self.home_media, 'Media is only reviewed for the homepage.')
            resource = a.get('src', '')
            if resource:
                require(resource in PUBLIC_FILES and resource.endswith(('.mp4', '.vtt')), 'Only reviewed local media is allowed.')
            if tag == 'video':
                require(a.get('poster') in PUBLIC_FILES and 'autoplay' not in a, 'Video needs a reviewed poster and deliberate playback.')
        if tag == 'script':
            script = urlsplit(a.get('src', ''))
            require(not script.scheme and not script.netloc and not script.fragment
                    and script.path in PUBLIC_FILES and script.path.endswith('.js')
                    and (not script.query or re.fullmatch(r'v=[0-9]+', script.query)),
                    'Only reviewed local scripts with optional numeric versions are allowed.')
        if tag in {'link', 'img'}:
            resource = a.get('href') if tag == 'link' else a.get('src')
            # Canonical/document metadata links are not loaded resources.
            if tag == 'img' or a.get('rel') in {'stylesheet', 'icon', 'preload'}:
                if tag == 'link' and a.get('rel') == 'stylesheet':
                    stylesheet = urlsplit(resource or '')
                    require(not stylesheet.scheme and not stylesheet.netloc and not stylesheet.fragment
                            and stylesheet.path in PUBLIC_FILES and stylesheet.path.endswith('.css')
                            and (not stylesheet.query or re.fullmatch(r'v=[0-9]+', stylesheet.query)),
                            'Only reviewed local stylesheets with optional numeric versions are allowed.')
                else:
                    require(resource in PUBLIC_FILES, 'Unexpected external or missing resource.')
        if tag == 'a':
            url = urlsplit(a.get('href', ''))
            require(url.scheme in {'', 'https', 'mailto'}, 'Unsafe link scheme.')
        if tag == 'form' and a.get('id') != 'record-filters':
            require(a.get('action') == 'https://formspree.io/f/xnpnenzy' and a.get('method', '').lower() == 'post', 'Unexpected form destination or method.')
        if tag == 'input':
            self.inputs[a.get('id', '')] = a
            if a.get('name'):
                self.named_inputs[a['name']] = a
            if a.get('type') == 'checkbox':
                require('checked' not in a, 'Consent must not be preselected.')


def validate_site(root=ROOT):
    root = Path(root)
    files = set(subprocess.check_output(['git', 'ls-files', '--cached', '--others', '--exclude-standard'], cwd=root, text=True).splitlines())
    require(files <= PUBLIC_FILES | MAINTENANCE_FILES, 'Unexpected repository files: ' + ', '.join(sorted(files - PUBLIC_FILES - MAINTENANCE_FILES)))
    require(PUBLIC_FILES <= files, 'Missing required public files.')
    for name in files:
        p = root / name
        require(not p.is_symlink() and p.resolve().is_relative_to(root.resolve()) and p.is_file(), 'Symlink or missing file: ' + name)
        data = p.read_bytes().decode('utf-8', errors='replace')
        require(not any(re.search(pattern, data) for pattern in SECRET_PATTERNS), 'Possible credential in ' + name + ' (value withheld).')
        if name.endswith('.html'):
            page = Page(data, LETTERS_CSP if name == 'letters.html' else None, home_media=name == 'index.html')
            if name in ARCHIVED_PAGES:
                require('<!-- archive:start -->' in data and re.search(r'<meta name="robots" content="[^"]*noindex', data), 'Archived page lacks its banner or noindex: ' + name)
            elif name in PUBLIC_FILES and name not in REDIRECT_PAGES:
                require('<!-- archive:start -->' not in data, 'Live page carries the archive banner: ' + name)
                links = archived_links(name, data)
                require(not links, 'Live page links to archived pages: ' + name + ' -> ' + ', '.join(sorted(links)))
            if name == 'letters.html':
                from build_video_letters import build
                build(root, check=True)
                require(all('disabled' in page.inputs.get(field, {}) for field in ('council-name', 'council-postcode')), 'Council identity must be disabled before consent is checked.')
                for field, value in {
                    'notice_version': '2026-09-22-letters-v3',
                    'letter_consent': 'yes-process-my-letter-v3',
                    'allow_public': 'yes-publish-with-display-name-v3',
                    'allow_council': 'yes-share-with-richmond-council-v2',
                    'allow_quotes': 'yes-quote-published-letter-v1',
                }.items():
                    require(page.named_inputs.get(field, {}).get('value') == value, 'Letter permission or notice version has changed; review its meaning explicitly.')
                require('required' in page.named_inputs['letter_consent'], 'Letter processing consent must be required.')
                require(all('required' not in page.named_inputs[field] for field in ('allow_public', 'allow_council', 'allow_quotes')), 'Letter sharing must remain optional.')
        if name.endswith('.js'):
            require(not re.search(r'\b(?:innerHTML|outerHTML|insertAdjacentHTML|eval)\b|document\.write\s*\(', data), 'Unsafe DOM/code execution sink in ' + name)
    stale = checklist_archived_links((root / 'response-checklist.md').read_text())
    require(not stale, 'Response checklist links to archived pages: ' + ', '.join(sorted(stale)))
    analytics = json.loads((root / 'analytics-config.json').read_text())
    require(set(analytics) == {'enabled', 'websiteId', 'counterEnabled'} and type(analytics['enabled']) is bool and type(analytics['counterEnabled']) is bool, 'Invalid analytics configuration.')
    require((analytics['enabled'] and isinstance(analytics['websiteId'], str) and re.fullmatch(r'[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}', analytics['websiteId'])) or (analytics['enabled'] is False and analytics['websiteId'] == ''), 'Analytics must have a valid public website ID or stay disabled.')
    for kind in ('suggestions', 'letters', 'supporters'):
        validate_board(json.loads((root / (kind + '.json')).read_text()), kind)
    return len(PUBLIC_FILES)


def stage_site(output, root=ROOT):
    validate_site(root)
    output = Path(output).resolve()
    require(not output.exists(), 'Use a fresh output directory.')
    require(not output.is_relative_to(Path(root).resolve()), 'Build output must be outside the repository.')
    output.mkdir(parents=True)
    for name in sorted(PUBLIC_FILES):
        (output / name).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(Path(root) / name, output / name)
    return len(PUBLIC_FILES)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--stage', type=Path)
    args = parser.parse_args()
    count = stage_site(args.stage) if args.stage else validate_site()
    print(f'Validated {count} public files; private metadata and unexpected fields rejected.')
