#!/usr/bin/env python3
"""
Dance Spain 2027 — build script.
Turns the pieces in this folder into these files:

    ../netlify-site/index.html                 the Netlify prototype page
    ../netlify-site/assets/media-config.js     ONE file with every photo, video, link and setting
    ../dance-spain-netlify-site.zip            the same site, zipped, ready to upload to Netlify
    ../dance-spain-preview.html                single-file preview with "Photo slot" labels (no photos)
    ../dance-spain-photos.zip                  the 16 temporary photos, ready for Media > Add New in WordPress
    ../dance-spain-wordpress.html              ONE snippet for a WordPress "Custom HTML" block (Fluent Forms spot)
    ../dance-spain-wordpress-minified.txt      the same snippet on a single line

The WordPress files get the Fluent Forms number and the photo folder address from wp-settings.json
(or from the environment variables DS_FORM_ID and DS_ASSET_BASE).

You do NOT need to run this to use the site. It is only for developers who want to change
the source (config.js, body.html, styles.css, app.js) and rebuild.

Usage:  python3 build.py [path/to/esbuild]
"""
import html, json, os, re, shutil, subprocess, sys, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, '..'))
ROOT = '#dance-spain-2027'
ESBUILD = sys.argv[1] if len(sys.argv) > 1 else 'esbuild'


def read(name):
    with open(os.path.join(HERE, name), encoding='utf-8') as f:
        return f.read()


def esc(s):
    return html.escape(s, quote=True)


PINS = json.loads(read('map/pins.json'))


# ----------------------------------------------------------------------------
# CONTENT (all facts come from the supplied flyer, itinerary and brief)
# ----------------------------------------------------------------------------
STYLES = [
    # key, name, hook, lead, itinerary items, alt (main), alt (second)
    ('flamenco', 'Flamenco', 'Feel the stomp.',
     'Discover Spanish traditions, rhythm, technique and expressive movement.',
     ['Flamenco class: technique and rhythm',
      'Flamenco masterclass with a flamenco artist, plus a talk on the history of flamenco',
      'Flamenco shows in the Sacromonte caves and at a traditional tablao'],
     'Teen dancer in a red flamenco dress turning in a sunny courtyard', 'Students rehearsing flamenco in a studio'),
    ('hiphop', 'Hip Hop', 'Find your groove.',
     'Explore choreography, creativity and contemporary dance culture.',
     ['Hip hop workshop'],
     'Teen dancers freezing a hip hop pose in a studio', 'Dancers jumping together in a studio'),
    ('latin', 'Latin', 'Move with the music.',
     'Discover rhythm, musicality, energy and connection through Latin dance.',
     ['Latin dance class'],
     'Students learning a Latin partner dance', 'Students from different countries laughing together'),
    ('lyrical', 'Lyrical', 'Tell it with movement.',
     'Explore storytelling and emotional expression through movement.',
     ['Lyrical dance class'],
     'Teen dancer in a graceful leap in a bright studio', 'Students following a teacher in front of a mirror'),
]
STYLE_ROT = {'flamenco': (-3, 4), 'hiphop': (3, -4), 'latin': (-2, 5), 'lyrical': (2, -3)}

DESTINATIONS = [
    ('madrid', 'Madrid', 'red', 'Flamenco school and tablao',
     'Spain’s capital. Dance in a flamenco school, see a flamenco show at a traditional tablao and get ready for the showcase.',
     ['Class at a flamenco school', 'Flamenco show at a traditional tablao', 'Showcase rehearsal and dancewear shopping', 'Dance showcase and farewell dinner'],
     'Teenage travelers laughing in a grand Madrid plaza'),
    ('granada', 'Granada', 'orange', 'Flamenco history and the Alhambra',
     'Learn the history of flamenco, walk through the Alhambra and see flamenco in the Sacromonte caves.',
     ['Flamenco masterclass with a flamenco artist', 'Talk on the history of flamenco', 'Guided tour of the Alhambra', 'Flamenco show in the Sacromonte caves', 'Albayzín walk, time to shop and a tapas experience'],
     'Teenage travelers above the rooftops of Granada'),
    ('murcia', 'Murcia', 'char', 'Dance, cathedral and Spanish students',
     'Dance classes in several styles, time with students from Spain and a walk through the historic center.',
     ['Flamenco technique and rhythm', 'Hip hop workshop, Latin and lyrical classes', 'Joint class, rehearsal and performance with Spanish students', 'Cathedral of Murcia and a historic walking tour'],
     'Teenage students walking through a plaza in front of a baroque cathedral'),
    ('cartagena', 'Cartagena', 'black', 'Coastal excursion',
     'A day trip to the coast, with a Roman theatre and a picnic by the sea.',
     ['Roman Theatre', 'Beach picnic at Cala Cortina'],
     'Teenagers on the stone steps of a Roman theatre above the harbor'),
]
DEST_BY_KEY = dict((d[0], d) for d in DESTINATIONS)

K_DANCE, K_SHOW, K_CULT, K_TRAVEL, K_FOOD, K_SHOP = 'dance', 'show', 'culture', 'travel', 'food', 'shop'
KIND_LABEL = {'dance': 'Dance', 'show': 'Show', 'culture': 'Culture', 'travel': 'Travel', 'food': 'Food', 'shop': 'Shopping'}
DOW = {'Fri': 'Friday', 'Sat': 'Saturday', 'Sun': 'Sunday', 'Mon': 'Monday', 'Tue': 'Tuesday', 'Wed': 'Wednesday', 'Thu': 'Thursday'}

ITINERARY = [
    (19, 'Fri', 'Murcia', 'Arrival and welcome dinner', [
        ('', 'Arrival and hotel check-in', K_TRAVEL), ('', 'Welcome dinner', K_FOOD)]),
    (20, 'Sat', 'Murcia', 'Flamenco, cathedral and Latin', [
        ('Morning', 'Flamenco class: technique and rhythm', K_DANCE),
        ('Afternoon', 'Cathedral of Murcia and historic walking tour', K_CULT),
        ('Evening', 'Latin dance class', K_DANCE)]),
    (21, 'Sun', 'Murcia · Cartagena', 'Hip hop and a coastal day trip', [
        ('Morning', 'Hip hop workshop', K_DANCE),
        ('Afternoon', 'Cartagena: Roman Theatre and beach picnic at Cala Cortina', K_CULT)]),
    (22, 'Mon', 'Murcia', 'Dance with Spanish students', [
        ('Morning', 'Joint dance class with Spanish students', K_DANCE),
        ('Afternoon', 'Rehearsal', K_DANCE),
        ('Evening', 'Shared performance with the Spanish students', K_SHOW)]),
    (23, 'Tue', 'Murcia → Granada', 'Lyrical, then Granada', [
        ('Morning', 'Lyrical dance class', K_DANCE),
        ('Then', 'Travel to Granada', K_TRAVEL),
        ('Evening', 'Tapas experience', K_FOOD)]),
    (24, 'Wed', 'Granada', 'Flamenco and the Alhambra', [
        ('Morning', 'Flamenco masterclass with a flamenco artist and a talk on the history of flamenco', K_DANCE),
        ('Afternoon', 'Guided tour of the Alhambra', K_CULT),
        ('Evening', 'Flamenco show in the Sacromonte caves', K_SHOW)]),
    (25, 'Thu', 'Granada → Madrid', 'Albayzín, then Madrid', [
        ('', 'Albayzín walk and time to shop', K_CULT),
        ('Then', 'Travel to Madrid', K_TRAVEL),
        ('Evening', 'Flamenco show at a traditional tablao', K_SHOW)]),
    (26, 'Fri', 'Madrid', 'Showcase day', [
        ('Morning', 'Class at a flamenco school', K_DANCE),
        ('Afternoon', 'Showcase rehearsal', K_DANCE),
        ('', 'Dancewear shopping', K_SHOP),
        ('Evening', 'Final showcase', K_SHOW),
        ('', 'Farewell dinner', K_FOOD)]),
    (27, 'Sat', 'Madrid', 'Departure', [('', 'Departure', K_TRAVEL)]),
]
DAY_COLORS = ['red', 'black', 'orange', 'char', 'red', 'black', 'orange', 'char', 'red']
DAY_ALT = {
    19: 'Friends walking together through a sunny Spanish old town', 20: 'Students rehearsing flamenco in a studio',
    21: 'Teenagers on the stone steps of a Roman theatre above the harbor', 22: 'Students from different countries rehearsing together',
    23: 'Teen dancer in a graceful leap in a bright studio', 24: 'Teenage travelers in a Moorish palace courtyard in Granada',
    25: 'Teenage travelers laughing in a grand Madrid plaza', 26: 'Teenage dancers performing on a theatre stage',
    27: 'Friends walking together through a sunny Spanish old town'}

STEPS = [
    ('Register your interest', 'Fill in the short interest form on this page. It is not an application.'),
    ('Complete the application', 'Tour Architex will share the application with you.'),
    ('Submit requested supporting documents', 'Send the documents Tour Architex asks for, such as a valid passport and a recommendation letter.'),
    ('Application review', 'Tour Architex reviews each application.'),
    ('Receive acceptance and payment instructions', 'Accepted students and families get the next steps.'),
    ('Prepare for departure', 'Get ready for Spain with your dance teacher and your group.'),
]
STEP_FROM = ['left', 'up', 'right', 'left', 'down', 'right']

MAIL = 'JL@tourarchitex.com'
FAQ = [
    ('Do I need dance experience?',
     '<p>No. Dance Spain is open to all levels and no previous dance experience is needed. Classes are grouped by level and style.</p>'),
    ('What styles will I learn?',
     '<p>Flamenco, hip hop, Latin and lyrical. The itinerary includes a class or workshop in each style, plus flamenco shows and a talk on the history of flamenco.</p>'),
    ('Can boys and girls participate?',
     '<p>Yes. Dance Spain is for teenage student dancers, and everyone is welcome. Please contact Tour Architex with any questions about rooming and group arrangements.</p>'),
    ('Will I dance with Spanish students?',
     '<p>Yes. The itinerary includes a joint dance class with Spanish students, a rehearsal and a performance together.</p>'),
    ('Will there be a final performance?',
     '<p>Yes. The itinerary includes a final dance showcase and a farewell dinner.</p>'),
    ('Who will accompany the students?',
     '<p>Students travel with their own dance teacher. Please contact Tour Architex with any questions about supervision.</p>'),
    ('How much does the trip cost?',
     '<p>Please contact Dr. José Luis Rodríguez at <a href="mailto:%s">%s</a> or <a href="tel:+16469325834">(646) 932-5834</a> for pricing and payment details.</p>' % (MAIL, MAIL)),
    ('How do I apply?',
     '<p>Start with the interest form on this page. Tour Architex will then send you the application steps and tell you which documents to share, such as a valid passport and a recommendation letter. No audition is needed. Please do not send passport or medical information through the interest form.</p>'),
    ('How can parents contact Jose?',
     '<p>Email <a href="mailto:%s">%s</a> or call or text <a href="tel:+16469325834">(646) 932-5834</a>. You can also use the Request Parent Information button on this page.</p>' % (MAIL, MAIL)),
]


# ----------------------------------------------------------------------------
# HTML generators
# ----------------------------------------------------------------------------
def gen_bands():
    def group(words):
        return '<ul class="ds-band__group">%s</ul>' % ''.join('<li>%s</li>' % esc(w) for w in words * 2)
    a = ['Flamenco', 'Hip Hop', 'Latin', 'Lyrical']
    b = ['Madrid', 'Granada', 'Murcia', 'Cartagena']
    out = []
    out.append('<div class="ds-band ds-band--black" data-ds-band="-1"><div class="ds-band__track" aria-hidden="true">%s%s</div></div>' % (group(a), group(a)))
    out.append('<div class="ds-band ds-band--red" data-ds-band="1"><div class="ds-band__track" aria-hidden="true">%s%s</div></div>' % (group(b), group(b)))
    return '\n'.join(out)


def gen_rhythm():
    out = ['<div class="ds-tabs ds-tabs--rhythm" role="tablist" aria-label="Dance styles">']
    for n, (key, name, hook, lead, items, alt, alt2) in enumerate(STYLES, 1):
        out.append('<button class="ds-tab ds-tab--%s" type="button" role="tab" id="ds-rt-%s" aria-selected="%s" aria-controls="ds-rp-%s" data-ds-tab="%s"><span class="ds-tab__n">0%d</span><span class="ds-tab__name">%s</span></button>' % (key, key, 'true' if n == 1 else 'false', key, key, n, esc(name)))
    out.append('</div>')
    out.append('<div class="ds-panels">')
    for n, (key, name, hook, lead, items, alt, alt2) in enumerate(STYLES, 1):
        r1, r2 = STYLE_ROT[key]
        out.append('<div class="ds-rp ds-rp--%s" role="tabpanel" id="ds-rp-%s" aria-labelledby="ds-rt-%s" data-ds-panel="%s" data-comp="%d">' % (key, key, key, key, n))
        out.append('<div class="ds-rp__media">')
        out.append('<div class="ds-frame ds-rp__f1 ds-pa" style="--rot:%ddeg;--k:1"><div class="ds-frame__box ds-slot ds-c-%s" data-ds-slot="styles.%s" data-ds-alt="%s"><span class="ds-stamp" aria-hidden="true">%s</span><div class="ds-frame__video" data-ds-inline-video="styles.%s" aria-hidden="true"></div></div></div>' % (r1, ['red', 'black', 'orange', 'char'][n - 1], key, esc(alt), esc(name), key))
        out.append('<div class="ds-frame ds-rp__f2 ds-pa" style="--rot:%ddeg;--k:2"><div class="ds-frame__box ds-slot ds-c-%s" data-ds-slot="styles.%s.second" data-ds-alt="%s"></div></div>' % (r2, ['char', 'red', 'char', 'orange'][n - 1], key, esc(alt2)))
        out.append('</div>')
        out.append('<div class="ds-rp__body">')
        out.append('<p class="ds-rp__n ds-pa" style="--k:0">0%d / 04</p>' % n)
        out.append('<h3 class="ds-rp__name" data-kin="letters" data-kin-dir="scatter">%s</h3>' % esc(name))
        out.append('<p class="ds-rp__hook ds-pa" style="--k:3">%s</p>' % esc(hook))
        out.append('<p class="ds-rp__lead ds-pa" style="--k:4">%s</p>' % esc(lead))
        out.append('<p class="ds-rp__label ds-pa" style="--k:5">In the itinerary</p>')
        out.append('<ul class="ds-rp__list ds-pa" style="--k:6">%s</ul>' % ''.join('<li>%s</li>' % esc(i) for i in items))
        out.append('<div class="ds-rp__actions ds-pa" style="--k:7"><button class="ds-btn ds-btn--ghost" type="button" data-ds-video="styles.%s" data-ds-vtitle="%s preview" hidden><span>Watch %s preview</span></button></div>' % (key, esc(name), esc(name)))
        out.append('</div></div>')
    out.append('</div>')
    return '\n'.join(out)


def pin_pct(key):
    pins = PINS['pins']
    vb = [float(v) for v in PINS['viewBox'].split()]
    x, y = pins[key]
    return ((x - vb[0]) / vb[2] * 100.0, (y - vb[1]) / vb[3] * 100.0)


def gen_cities():
    out = ['<div class="ds-tabs ds-tabs--cities" role="tablist" aria-label="Cities">']
    for n, (key, name, color, kicker, text, items, alt) in enumerate(DESTINATIONS, 1):
        out.append('<button class="ds-tab ds-tab--city" type="button" role="tab" id="ds-ct-%s" aria-selected="%s" aria-controls="ds-cp-%s" data-ds-tab="%s"><span class="ds-tab__name">%s</span></button>' % (key, 'true' if n == 1 else 'false', key, key, esc(name)))
    out.append('</div>')
    out.append('<div class="ds-spain__stage">')
    out.append('<div class="ds-spainmap" data-ds-map>')
    vb = PINS['viewBox']
    path = read('map/spain-path.txt').strip()
    out.append('<svg class="ds-spainmap__svg" viewBox="%s" role="img" aria-label="Map of southern Spain with Madrid, Granada, Murcia and Cartagena marked" focusable="false"><path d="%s"/></svg>' % (vb, path))
    for key, name, *_ in DESTINATIONS:
        px, py = pin_pct(key)
        side = 'l' if key == 'murcia' else 'r'
        out.append('<span class="ds-pin" data-pin="%s" data-side="%s" style="left:%.2f%%;top:%.2f%%" aria-hidden="true"><span class="ds-pin__dot"></span><span class="ds-pin__lbl">%s</span></span>' % (key, side, px, py, esc(name)))
    out.append('<p class="ds-spainmap__hint" aria-hidden="true">Tap a city</p>')
    out.append('</div>')
    out.append('<div class="ds-panels">')
    for n, (key, name, color, kicker, text, items, alt) in enumerate(DESTINATIONS, 1):
        out.append('<div class="ds-cp" role="tabpanel" id="ds-cp-%s" aria-labelledby="ds-ct-%s" data-ds-panel="%s">' % (key, key, key))
        out.append('<div class="ds-frame ds-cp__f ds-pa" style="--rot:%ddeg;--k:0"><div class="ds-frame__box ds-slot ds-c-%s" data-ds-slot="destinations.%s" data-ds-alt="%s"><span class="ds-stamp" aria-hidden="true">%s</span></div></div>' % ([-2, 2, -2, 2][n - 1], color, key, esc(alt), esc(name)))
        out.append('<div class="ds-cp__body">')
        out.append('<p class="ds-cp__kicker ds-pa" style="--k:1">%s</p>' % esc(kicker))
        out.append('<h3 class="ds-cp__name" data-kin="letters" data-kin-dir="scatter">%s</h3>' % esc(name))
        out.append('<p class="ds-cp__text ds-pa" style="--k:3">%s</p>' % esc(text))
        out.append('<ul class="ds-cp__list ds-pa" style="--k:4">%s</ul>' % ''.join('<li>%s</li>' % esc(i) for i in items))
        out.append('</div></div>')
    out.append('</div>')
    out.append('</div>')
    return '\n'.join(out)


def gen_days():
    total = len(ITINERARY)
    out = ['<div class="ds-daybar" role="tablist" aria-label="Itinerary days, March 19 to 27">']
    for n, (day, dow, city, title, items) in enumerate(ITINERARY, 1):
        out.append('<button class="ds-daytab" type="button" role="tab" id="ds-dt-%d" aria-selected="%s" aria-controls="ds-dp-%d" data-ds-tab="%d"><b>%d</b><i>%s<span class="ds-sr"> March</span></i></button>' % (day, 'true' if n == 1 else 'false', day, day, day, dow))
    out.append('</div>')
    out.append('<div class="ds-panels ds-panels--days" data-ds-swipe>')
    for n, (day, dow, city, title, items) in enumerate(ITINERARY, 1):
        lis = ''.join('<li><span class="ds-when">%s</span><span class="ds-what">%s <span class="ds-kind ds-kind--%s">%s</span></span></li>' % (esc(w), esc(t), k, KIND_LABEL[k]) for (w, t, k) in items)
        out.append('<div class="ds-dp" role="tabpanel" id="ds-dp-%d" aria-labelledby="ds-dt-%d" data-ds-panel="%d">' % (day, day, day))
        out.append('<div class="ds-frame ds-dp__f ds-pa" style="--rot:%ddeg;--k:0"><div class="ds-frame__box ds-slot ds-c-%s" data-ds-slot="itinerary.d%d" data-ds-alt="%s"><span class="ds-dp__num" aria-hidden="true">%d</span></div></div>' % ([-2, 2][n % 2], DAY_COLORS[n - 1], day, esc(DAY_ALT[day]), day))
        out.append('<div class="ds-dp__body">')
        out.append('<p class="ds-dp__meta ds-pa" style="--k:1"><span>Day %d of %d</span><span>%s, March %d</span></p>' % (n, total, DOW[dow], day))
        out.append('<p class="ds-dp__city ds-pa" style="--k:2">%s</p>' % esc(city))
        out.append('<h3 class="ds-dp__title ds-pa" style="--k:3">%s</h3>' % esc(title))
        out.append('<ul class="ds-dp__list ds-pa" style="--k:4">%s</ul>' % lis)
        out.append('</div></div>')
    out.append('</div>')
    out.append('<div class="ds-days__ctrl">')
    out.append('<button class="ds-round" type="button" data-ds-prev aria-label="Previous day"><span aria-hidden="true">&larr;</span></button>')
    out.append('<span class="ds-days__count" data-ds-count aria-live="polite">Day 1 of %d</span>' % total)
    out.append('<button class="ds-round" type="button" data-ds-next aria-label="Next day"><span aria-hidden="true">&rarr;</span></button>')
    out.append('<button class="ds-btn ds-btn--outline ds-days__play" type="button" data-ds-play aria-pressed="false"><span data-ds-play-text>Play the week</span></button>')
    out.append('</div>')
    out.append('<div class="ds-days__bar" aria-hidden="true"><span data-ds-days-bar></span></div>')
    return '\n'.join(out)


def gen_steps():
    out = []
    for n, (t, p) in enumerate(STEPS, 1):
        out.append('<li class="ds-step ds-st" data-from="%s"><div class="ds-step__n" aria-hidden="true">%d</div><h3 class="ds-step__t"><span class="ds-sr">Step %d: </span>%s</h3><p class="ds-step__p">%s</p></li>' % (STEP_FROM[n - 1], n, n, esc(t), esc(p)))
    return '\n'.join(out)


def gen_faq():
    out = []
    for n, (q, a) in enumerate(FAQ, 1):
        out.append('<div class="ds-faq__item" data-ds-acc-item>')
        out.append('<h3><button class="ds-faq__q" type="button" id="ds-fq-%d" aria-expanded="false" aria-controls="ds-fa-%d" data-ds-acc><span>%s</span><span class="ds-plus" aria-hidden="true"></span></button></h3>' % (n, n, esc(q)))
        out.append('<div class="ds-acc__panel" id="ds-fa-%d" role="region" aria-labelledby="ds-fq-%d"><div class="ds-acc__inner"><div class="ds-faq__a">%s</div></div></div>' % (n, n, a))
        out.append('</div>')
    return '\n'.join(out)


def wp_settings():
    """Values for the WordPress files: Fluent Forms number and the photo folder address.
    Read from wp-settings.json. Environment variables DS_FORM_ID and DS_ASSET_BASE override it."""
    try:
        with open(os.path.join(HERE, 'wp-settings.json'), encoding='utf-8') as f:
            cfg = json.load(f)
    except (OSError, ValueError):
        cfg = {}
    form_id = str(os.environ.get('DS_FORM_ID', cfg.get('formId', '')) or '').strip()
    base = str(os.environ.get('DS_ASSET_BASE', cfg.get('assetBase', '')) or '').strip().rstrip('/')
    if form_id and not re.fullmatch(r'\d+', form_id):
        raise SystemExit('formId must be a number, got: %r' % form_id)
    if base and not re.match(r'https?://[^\s\'"<>]+$', base):
        raise SystemExit('assetBase must be a web address starting with http:// or https://, got: %r' % base)
    photos = cfg.get('photoUrls') or {}
    for name, url in photos.items():
        if not re.fullmatch(r'[a-z0-9\-]+', name) or not re.match(r'https?://[^\s\'"<>]+$', str(url)):
            raise SystemExit('photoUrls: bad entry %r -> %r' % (name, url))
    notice = bool(cfg.get('conceptNotice', True))   # the small "Concept photos" notes
    return form_id or 'YOUR_FORM_ID', base, photos, notice


FLUENT_AUD = (
    '<p class="ds-join__aud ds-reveal" data-from="up">Students and parents can both fill this in. '
    'We contact the parent or guardian.</p>\n')

FLUENT_FORM = (
    '<div class="ds-form ds-form--fluent ds-reveal" data-from="right" id="ds-form" data-ds-fluent data-ds-form-id="{{FORM_ID}}">\n'
    '<p class="ds-form__title">Interest form</p>\n'
    '<div class="ds-fluent__slot" data-ds-fluent-slot>\n'
    '[fluentform id="{{FORM_ID}}"]\n'
    '</div>\n'
    '<div class="ds-fluent__fallback" data-ds-fluent-fallback hidden>\n'
    '<p>The form is not showing right now. Please email Jose and we will reply.</p>\n'
    '<a class="ds-btn ds-btn--black" href="mailto:JL@tourarchitex.com?subject=Dance%20Spain%202027%20interest" '
    'data-ds-mailto="Dance Spain 2027 interest"><span>Email Jose</span></a>\n'
    '</div>\n'
    '<p class="ds-fine ds-fine--light">Please do not include passport, ID or medical information here.</p>\n'
    '</div>')


def build_body(fluent=False, form_id='YOUR_FORM_ID'):
    b = read('body.html')
    for tag, new in (('AUD', FLUENT_AUD), ('FORM', FLUENT_FORM)):
        pat = re.compile(r'<!--NATIVE-%s-->\n(.*?)\n?<!--/NATIVE-%s-->' % (tag, tag), re.S)
        assert len(pat.findall(b)) == 1, tag
        b = pat.sub(lambda m: new.rstrip('\n').replace('{{FORM_ID}}', form_id) if fluent else m.group(1), b)
    assert 'NATIVE-' not in b
    for k, v in (('{{BANDS}}', gen_bands()), ('{{RHYTHM}}', gen_rhythm()), ('{{CITIES}}', gen_cities()),
                 ('{{DAYS}}', gen_days()), ('{{STEPS}}', gen_steps()), ('{{FAQ}}', gen_faq())):
        assert k in b, k
        b = b.replace(k, v)
    assert '{{' not in b
    return b


# ----------------------------------------------------------------------------
# CSS scoping: put #dance-spain-2027 in front of every selector
# ----------------------------------------------------------------------------
def split_top(text, sep):
    parts, depth, cur = [], 0, ''
    for ch in text:
        if ch in '([':
            depth += 1
        elif ch in ')]':
            depth -= 1
        if ch == sep and depth == 0:
            parts.append(cur); cur = ''
        else:
            cur += ch
    parts.append(cur)
    return parts


def prefix_selector(sel):
    s = sel.strip()
    if not s:
        return s
    if s.startswith('&'):
        return ROOT + s[1:]
    if s.startswith('.ds-js'):          # .ds-js lives on the root element itself
        return ROOT + s
    return ROOT + ' ' + s


def prefix_css(css):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j == -1:
            break
        prelude = css[i:j].strip()
        depth, k = 1, j + 1
        while k < n and depth:
            if css[k] == '{':
                depth += 1
            elif css[k] == '}':
                depth -= 1
            k += 1
        body = css[j + 1:k - 1]
        if prelude.startswith('@media') or prelude.startswith('@supports'):
            out.append('%s{%s}' % (prelude, prefix_css(body)))
        elif prelude.startswith('@'):
            out.append('%s{%s}' % (prelude, body.strip()))
        else:
            sels = ','.join(prefix_selector(s) for s in split_top(prelude, ','))
            out.append('%s{%s}' % (sels, body.strip()))
        i = k
    return '\n'.join(out)


def pretty_css(css):
    """Make the scoped CSS a little easier to read: one rule per line."""
    return css


# ----------------------------------------------------------------------------
# esbuild helpers (only used for the single-line version)
# ----------------------------------------------------------------------------
def esb(code, loader):
    r = subprocess.run([ESBUILD, '--minify', '--loader=' + loader, '--charset=utf8'], input=code, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit('esbuild failed:\n' + r.stderr)
    return r.stdout.strip()


def compact_lines(s):
    return '\n'.join(l.rstrip() for l in s.split('\n') if l.strip())


# ----------------------------------------------------------------------------
# Assemble
# ----------------------------------------------------------------------------
MEDIA_RE = re.compile(r'/\*MEDIA-START\*/.*?/\*MEDIA-END\*/', re.S)
TITLE = 'Dance Spain 2027 | The Southern Spain Dance Immersion | Tour Architex'
DESC = 'Dance Spain: The Southern Spain Dance Immersion. March 19–27, 2027. Madrid, Granada and Murcia. Flamenco, hip hop, Latin and lyrical. Open to all levels.'


def blank_media(cfg):
    """WordPress copy: same settings, but every temporary photo path and caption removed."""
    m = MEDIA_RE.search(cfg)
    block = m.group(0)
    block = re.sub(r"(image:\s*)'[^']*'", r"\1''", block)
    block = re.sub(r"(alt:\s*)'[^']*'", r"\1''", block)
    return cfg[:m.start()] + block + cfg[m.end():]


def main():
    cfg_full = read('config.js').strip()
    cfg_blank = blank_media(cfg_full)
    comment = lambda c: re.sub(r'\n[ \t]*\n', '\n  //\n', c)
    css = prefix_css(read('styles.css'))
    js = read('app.js').strip()
    body = compact_lines(build_body())
    form_id, asset_base, photo_urls, concept_notice = wp_settings()
    body_wp = compact_lines(build_body(fluent=True, form_id=form_id))
    # Search-engine data (JSON-LD) for the WordPress page. Only facts supplied by the owner; no prices.
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'Organization', '@id': 'https://tourarchitex.com/#organization', 'name': 'Tour Architex & Associates, Inc.',
         'url': 'https://tourarchitex.com/'},
        {'@type': 'Event', 'name': 'Dance Spain 2027: The Southern Spain Dance Immersion',
         'description': DESC, 'startDate': '2027-03-19', 'endDate': '2027-03-27',
         'eventStatus': 'https://schema.org/EventScheduled',
         'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode',
         'location': [{'@type': 'Place', 'name': c, 'address': {'@type': 'PostalAddress', 'addressLocality': c, 'addressCountry': 'ES'}}
                      for c in ('Murcia', 'Granada', 'Madrid')],
         'organizer': {'@id': 'https://tourarchitex.com/#organization'}}]}
    ld_tag = '<script type="application/ld+json" id="dance-spain-2027-ld">' + json.dumps(ld, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>\n'
    body_wp = ld_tag + body_wp
    logo_b64 = read('logo.b64').strip()
    logo_css = '%s{--ds-logo:url("data:image/jpeg;base64,%s")}' % (ROOT, logo_b64)

    steps = [] if photo_urls else ['Upload the 16 photos to Media > Add New (see WORDPRESS-SETUP.md).']
    steps.append('Paste this WHOLE file into ONE "Custom HTML" block.')
    if not asset_base and not photo_urls:
        steps.append('In the SETTINGS block just below, fill in layout.assetBase (the web address of the folder your photos are in).')
    if form_id == 'YOUR_FORM_ID':
        steps.append('Find YOUR_FORM_ID (in the Interest form part of the page) and replace it with your Fluent Forms number. Keep the quote marks and the square brackets.')
    else:
        steps.append('The Fluent Forms number (%s) is already filled in.' % form_id)
    if asset_base or photo_urls:
        steps.append('The photo web addresses are already filled in.')
    steps.append('Everything is scoped to #dance-spain-2027 and will not change your theme.')
    header = ('<!-- ============================================================\n'
              '  DANCE SPAIN 2027  |  Tour Architex  |  WordPress Custom HTML snippet\n'
              + ''.join('  %d. %s\n' % (i + 1, t) for i, t in enumerate(steps)) +
              '  If your editor strips the script, see HOW-TO-PUBLISH.md (fallback steps).\n'
              '============================================================ -->')

    def snippet(cfg, minify=False, external_cfg=False, body_html=None, with_header=True):
        bh = body_html if body_html is not None else body
        if not minify:
            parts = [header] if with_header else []
            if not external_cfg:
                parts += ['<script id="dance-spain-2027-settings">', cfg, '</script>']
            parts += ['<style id="dance-spain-2027-css">', compact_lines(css), '</style>', bh,
                      '<script id="dance-spain-2027-js">', compact_lines(js), '</script>',
                      '<style id="dance-spain-2027-logo">', logo_css, '</style>']
            return '\n'.join(parts) + '\n'

        def squash_html(h):
            parts = re.split(r'(<script>.*?</script>)', h, flags=re.S)
            res = []
            for p in parts:
                if p.startswith('<script>'):
                    res.append('<script>' + esb(p[len('<script>'):-len('</script>')], 'js') + '</script>')
                else:
                    res.append(re.sub(r'\s+', ' ', p))
            return ''.join(res).strip()
        one = ''.join([
            '<script id="dance-spain-2027-settings">', esb(cfg, 'js'), '</script>',
            '<style id="dance-spain-2027-css">', esb(css, 'css'), '</style>',
            squash_html(bh),
            '<script id="dance-spain-2027-js">', esb(js, 'js'), '</script>',
            '<style id="dance-spain-2027-logo">', logo_css, '</style>',
        ])
        return '<!-- Dance Spain 2027 | Tour Architex | paste into ONE WordPress Custom HTML block -->' + one.replace('\n', ' ')

    # ---- WordPress files: Fluent Forms spot instead of the built-in form; photos kept ----
    # The photo paths stay as assets/photos/<name>.jpg. layout.assetBase (set by the site owner)
    # tells the page which WordPress uploads folder holds those files.
    assert cfg_full.count('tempMediaNotice: false') == 1
    wp_cfg = comment(cfg_full).replace('tempMediaNotice: false', 'tempMediaNotice: ' + ('true' if concept_notice else 'false'))
    if asset_base:
        assert wp_cfg.count("assetBase: ''") == 1
        wp_cfg = wp_cfg.replace("assetBase: ''", "assetBase: '" + asset_base + "'")
    if photo_urls:
        # exact web address for each photo (WordPress may rename files, for example adding -scaled)
        used = set()
        def _swap(m):
            if m.group(2) in photo_urls:
                used.add(m.group(2))
                return m.group(1) + photo_urls[m.group(2)] + "'"
            return m.group(0)
        wp_cfg = re.sub(r"(image:\s*')assets/photos/([a-z0-9\-]+)\.jpg'", _swap, wp_cfg)
        assert used == set(photo_urls), 'photo not found in settings: %s' % sorted(set(photo_urls) - used)
    wp = snippet(wp_cfg, body_html=body_wp)
    mini = snippet(wp_cfg, minify=True, body_html=body_wp)

    def page(cfg_inline, extra_head='', before=''):
        return ('<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
                '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
                '<title>' + TITLE + '</title>\n'
                '<meta name="description" content="' + esc(DESC) + '">\n'
                '<meta name="theme-color" content="#BB0923">\n' + extra_head +
                '<style>html{-webkit-text-size-adjust:100%}body{margin:0;background:#FAF7F2}</style>\n'
                '</head>\n<body>\n' + before + snippet(cfg_inline, external_cfg=True, with_header=False) + '</body>\n</html>\n')

    # preview-only file with "Photo slot" tags (no photos)
    prev_cfg = comment(cfg_blank).replace('showSlotLabels: false', 'showSlotLabels: true')
    prev = ('<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
            '<title>' + TITLE + '</title>\n<meta name="theme-color" content="#BB0923">\n'
            '<style>html{-webkit-text-size-adjust:100%}body{margin:0;background:#FAF7F2}</style>\n</head>\n<body>\n'
            '<!-- PREVIEW FILE (no photos). Small "Photo slot" tags show where photos go. -->\n'
            + snippet(prev_cfg, with_header=False) + '</body>\n</html>\n')

    # ---- Netlify site ----
    net = os.path.join(OUT, 'netlify-site')
    os.makedirs(os.path.join(net, 'assets'), exist_ok=True)
    site = 'https://tourarchitex-dancespain.netlify.app/'
    og = ('<meta name="robots" content="noindex, nofollow">\n'
          '<meta property="og:type" content="website">\n'
          '<meta property="og:title" content="Dance Spain 2027: Ready to dance across Southern Spain?">\n'
          '<meta property="og:description" content="March 19–27, 2027. Madrid, Granada and Murcia. Flamenco, hip hop, Latin and lyrical. Open to all levels.">\n'
          '<meta property="og:url" content="' + site + '">\n'
          '<meta property="og:image" content="' + site + 'assets/photos/studio-jump.jpg">\n'
          '<meta name="twitter:card" content="summary_large_image">\n')
    net_page = page(None, extra_head=og, before='<script src="assets/media-config.js"></script>\n')
    with open(os.path.join(net, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(net_page)
    net_cfg = cfg_full.replace('tempMediaNotice: false', 'tempMediaNotice: true')
    with open(os.path.join(net, 'assets', 'media-config.js'), 'w', encoding='utf-8') as f:
        f.write(net_cfg + '\n')
    for name in ('_headers', 'robots.txt'):
        shutil.copyfile(os.path.join(HERE, 'netlify', name), os.path.join(net, name))

    # zip (index.html + assets without the un-optimized originals)
    zpath = os.path.join(OUT, 'dance-spain-netlify-site.zip')
    with zipfile.ZipFile(zpath, 'w', zipfile.ZIP_DEFLATED) as z:
        for base, dirs, files in os.walk(net):
            dirs[:] = [d for d in dirs if d != 'src']
            for fn in sorted(files):
                full = os.path.join(base, fn)
                z.write(full, os.path.relpath(full, net))

    # photos only, flat, ready to bulk-upload to Media > Add New in WordPress
    ppath = os.path.join(OUT, 'dance-spain-photos.zip')
    photo_dir = os.path.join(net, 'assets', 'photos')
    with zipfile.ZipFile(ppath, 'w', zipfile.ZIP_DEFLATED) as z:
        for fn in sorted(os.listdir(photo_dir)):
            if fn.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
                z.write(os.path.join(photo_dir, fn), fn)
        z.writestr('READ-ME.txt',
                   'Dance Spain 2027 - temporary photos\r\n\r\n'
                   'These 16 photos are TEMPORARY, AI-generated concept images.\r\n'
                   'They are not real Tour Architex students, teachers or trips.\r\n'
                   'Use them only to preview the design. Replace them before you launch.\r\n\r\n'
                   'To use them in WordPress: unzip, then Media > Add New and select the .jpg files.\r\n'
                   'Do not upload this READ-ME file. See WORDPRESS-SETUP.md for the next steps.\r\n')

    for name, data in (('dance-spain-wordpress.html', wp), ('dance-spain-wordpress-minified.txt', mini), ('dance-spain-preview.html', prev)):
        with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
            f.write(data)
        print('%-40s %8.1f KB' % (name, len(data.encode('utf-8')) / 1024))
    print('%-40s %8.1f KB' % ('netlify-site/index.html', len(net_page.encode('utf-8')) / 1024))
    print('%-40s %8.1f KB' % ('netlify-site/assets/media-config.js', len(net_cfg.encode('utf-8')) / 1024))
    print('%-40s %8.1f KB' % ('dance-spain-netlify-site.zip', os.path.getsize(zpath) / 1024))
    print('%-40s %8.1f KB' % ('dance-spain-photos.zip', os.path.getsize(ppath) / 1024))


if __name__ == '__main__':
    main()
