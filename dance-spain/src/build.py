#!/usr/bin/env python3
"""
Dance Spain 2027 — build script.
Turns the pieces in this folder into the four files you copy from the phone:

    ../dance-spain-preview.html               full page you can open in any browser
    ../dance-spain-wordpress.html             ONE snippet for a WordPress "Custom HTML" block
    ../dance-spain-wordpress-minified.txt     the same snippet on a single line

You do NOT need to run this to publish. It is only for developers who want to change
the source (config.js, body.html, styles.css, app.js) and rebuild.

Usage:  python3 build.py [path/to/esbuild]
"""
import html, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, '..'))
ROOT = '#dance-spain-2027'
ESBUILD = sys.argv[1] if len(sys.argv) > 1 else 'esbuild'


def read(name):
    with open(os.path.join(HERE, name), encoding='utf-8') as f:
        return f.read()


def esc(s):
    return html.escape(s, quote=True)


# ----------------------------------------------------------------------------
# CONTENT (all facts come from the supplied flyer, sample itinerary and brief)
# ----------------------------------------------------------------------------
STYLES = [
    ('flamenco', 'Flamenco', 'Discover Spanish traditions, rhythm, technique and expressive movement.',
     ['Flamenco class: technique and rhythm',
      'Flamenco masterclass with a flamenco artist, plus a talk on the history of flamenco',
      'Flamenco shows in the Sacromonte caves and at a traditional tablao'],
     'Flamenco dancer in a class'),
    ('hiphop', 'Hip Hop', 'Explore choreography, creativity and contemporary dance culture.',
     ['Hip hop workshop', 'Groups are matched by level, so beginners are welcome'],
     'Students in a hip hop workshop'),
    ('latin', 'Latin', 'Discover rhythm, musicality, energy and connection through Latin dance.',
     ['Latin dance class', 'Groups are matched by level, so beginners are welcome'],
     'Dancers in a Latin dance class'),
    ('lyrical', 'Lyrical', 'Explore storytelling and emotional expression through movement.',
     ['Lyrical dance class', 'Groups are matched by level, so beginners are welcome'],
     'Students in a lyrical dance class'),
]

EXPERIENCE = [
    # (slot or None, colour, title, text, alt)
    ('experience.classes', 'black', 'Train with professional dancers', 'Learn in real dance classes led by professional dancers.', 'Students training in a dance class'),
    (None, 'red', 'Learn new techniques', 'Try flamenco, hip hop, Latin and lyrical, in groups matched to your level.', ''),
    ('experience.rehearsals', 'orange', 'Dance alongside Spanish students', 'Share a joint class, a rehearsal and a performance with students from Spain.', 'Students rehearsing together'),
    ('destinations.alhambra', 'char', 'Discover the history behind the movement', 'Hear the story of flamenco and visit places like the Alhambra.', 'The Alhambra in Granada'),
    (None, 'sand', 'Rehearse and perform', 'Work toward a shared performance and a showcase rehearsal.', ''),
    ('experience.showcase', 'red', 'Participate in a final showcase', 'Finish on stage, then celebrate with a farewell dinner.', 'Students performing at a dance showcase'),
    (None, 'black', 'Build confidence and friendships', 'Try something new, support each other and head home with new friends.', ''),
]

DESTINATIONS = [
    ('madrid', 'Madrid', 'red', 'Flamenco school and tablao',
     'Spain’s capital. Dance in a flamenco school, see a flamenco show at a traditional tablao and get ready for the showcase.',
     ['Class at a flamenco school', 'Flamenco show at a traditional tablao', 'Showcase rehearsal and dancewear shopping', 'Dance showcase and farewell dinner'],
     'Madrid, Spain'),
    ('granada', 'Granada', 'orange', 'Flamenco history and the Alhambra',
     'Learn the history of flamenco, walk through the Alhambra and see flamenco in the Sacromonte caves.',
     ['Flamenco masterclass with a flamenco artist', 'Talk on the history of flamenco', 'Guided tour of the Alhambra', 'Flamenco show in the Sacromonte caves', 'Albayzín walk, time to shop and a tapas experience'],
     'Granada, Spain'),
    ('murcia', 'Murcia', 'char', 'Dance, cathedral and Spanish students',
     'Dance classes in several styles, time with students from Spain and a walk through the historic center.',
     ['Flamenco technique and rhythm', 'Hip hop workshop, Latin and lyrical classes', 'Joint class, rehearsal and performance with Spanish students', 'Cathedral of Murcia and a historic walking tour'],
     'Murcia, Spain'),
    ('cartagena', 'Cartagena', 'sand', 'Coastal excursion',
     'A day trip to the coast, with a Roman theatre and a picnic by the sea.',
     ['Roman Theatre', 'Beach picnic at Cala Cortina'],
     'Cartagena, Spain'),
]

K_DANCE, K_SHOW, K_CULT, K_TRAVEL, K_FOOD, K_SHOP = 'dance', 'show', 'culture', 'travel', 'food', 'shop'
KIND_LABEL = {'dance': 'Dance', 'show': 'Show', 'culture': 'Culture', 'travel': 'Travel', 'food': 'Food', 'shop': 'Shopping'}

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

BENEFITS = [
    ('Confidence', 'Dance in front of new people and discover what you can do.'),
    ('Creativity', 'Move, rehearse and create in four different dance styles.'),
    ('Resilience', 'Try something hard, keep going and be proud of your progress.'),
    ('Independence', 'Step out of your comfort zone in a new country.'),
    ('Teamwork', 'Rehearse and perform together as one group.'),
    ('Cultural understanding', 'See how dance, history and daily life connect in Spain.'),
    ('International friendships', 'Dance with students from Spain and meet people your age.'),
    ('Self-expression', 'Find new ways to tell your story through movement.'),
]

STEPS = [
    ('Register your interest', 'Fill in the short interest form on this page. It is not an application.', ''),
    ('Complete the application', 'Tour Architex will share the application with you.', 'Application requirements pending confirmation'),
    ('Submit requested supporting documents', 'Documents being discussed: a valid passport and a recommendation letter.', 'Pending confirmation'),
    ('Application review', 'Tour Architex reviews each application.', ''),
    ('Receive acceptance and payment instructions', 'Accepted students and families get the next steps.', ''),
    ('Prepare for departure', 'Get ready for Spain with your dance teacher and your group.', ''),
]

MAIL = 'JL@tourarchitex.com'
FAQ = [
    ('Do I need dance experience?',
     '<p>No. Dance Spain is open to all levels and no previous dance experience is needed. Classes are grouped by level and style.</p>'),
    ('What styles will I learn?',
     '<p>Flamenco, hip hop, Latin and lyrical. The sample itinerary includes a class or workshop in each style, plus flamenco shows and a talk on the history of flamenco.</p>'),
    ('Can boys and girls participate?',
     '<p>Yes. Dance Spain is for teenage student dancers, and everyone is welcome to register their interest. Rooming and group arrangements are still being confirmed, so please contact Tour Architex with any questions.</p>'),
    ('Will I dance with Spanish students?',
     '<p>Yes. The sample itinerary includes a joint dance class with Spanish students, a rehearsal and a performance together.</p>'),
    ('Will there be a final performance?',
     '<p>Yes. The sample itinerary includes a final dance showcase and a farewell dinner. Details may change, and Tour Architex will confirm them.</p>'),
    ('Who will accompany the students?',
     '<p>Students travel with their own dance teacher. Other supervision details are still being confirmed. Please contact Tour Architex for the latest information.</p>'),
    ('What cities will we visit?',
     '<p>Madrid, Granada and Murcia, with an excursion to Cartagena.</p>'),
    ('Is the itinerary final?',
     '<p>No. The itinerary is preliminary. Activities, order and arrangements may change and are subject to confirmation by Tour Architex.</p>'),
    ('How much does the trip cost?',
     '<p>Pricing has not been published yet. Please contact Dr. José Luis Rodríguez at <a href="mailto:%s">%s</a> or <a href="tel:+16469325834">(646) 932-5834</a> for the latest information.</p>' % (MAIL, MAIL)),
    ('How do I apply?',
     '<p>Start by registering your interest with the form on this page. Tour Architex will then share the application steps. The full application process is still being confirmed. Applications are reviewed, and accepted students receive payment instructions and next steps.</p>'),
    ('What documents will I need?',
     '<p>The full application requirements are still being confirmed. A valid passport and a recommendation letter are being considered. No audition is needed. Please do not send passport or medical information through the interest form. Contact Tour Architex for guidance.</p>'),
    ('How can parents contact Jose?',
     '<p>Email <a href="mailto:%s">%s</a> or call or text <a href="tel:+16469325834">(646) 932-5834</a>. You can also use the Request Parent Information button on this page.</p>' % (MAIL, MAIL)),
]


# ----------------------------------------------------------------------------
# HTML generators
# ----------------------------------------------------------------------------
def gen_styles():
    out = ['<div class="ds-stylelist" data-ds-styles>']
    for n, (key, name, lead, items, alt) in enumerate(STYLES, 1):
        op = n == 1
        out.append('<article class="ds-style ds-style--%s%s" data-ds-style>' % (key, ' is-open' if op else ''))
        out.append('<div class="ds-style__bg ds-slot" data-ds-slot="styles.%s" data-ds-alt="%s"></div>' % (key, esc(alt)))
        out.append('<h3 class="ds-style__h"><button class="ds-style__tab" type="button" id="ds-tab-%s" aria-expanded="%s" aria-controls="ds-panel-%s"><span class="ds-style__num">0%d</span><span class="ds-style__name">%s</span><span class="ds-style__plus" aria-hidden="true"></span></button></h3>' % (key, 'true' if op else 'false', key, n, esc(name)))
        out.append('<div class="ds-style__panel" id="ds-panel-%s" role="region" aria-labelledby="ds-tab-%s"><div class="ds-style__inner">' % (key, key))
        out.append('<p class="ds-style__lead">%s</p>' % esc(lead))
        out.append('<p class="ds-style__label">In the sample itinerary</p>')
        out.append('<ul class="ds-style__list">%s</ul>' % ''.join('<li>%s</li>' % esc(i) for i in items))
        out.append('<p class="ds-style__tag">Open to all levels</p>')
        out.append('<div class="ds-style__actions"><button class="ds-btn ds-style__video" type="button" data-ds-video="styles.%s" data-ds-vtitle="%s preview" hidden>Watch %s preview</button></div>' % (key, esc(name), esc(name)))
        out.append('</div></div></article>')
    out.append('</div>')
    return '\n'.join(out)


def gen_experience():
    out = []
    for n, (slot, color, title, text, alt) in enumerate(EXPERIENCE, 1):
        attrs = ' data-ds-slot="%s" data-ds-alt="%s"' % (slot, esc(alt)) if slot else ''
        out.append('<div class="ds-tile ds-tile--%d ds-slot ds-c-%s ds-reveal"%s><span class="ds-tile__n">0%d</span><div><h3 class="ds-tile__t">%s</h3><p class="ds-tile__p">%s</p></div></div>' % (n, color, attrs, n, esc(title), esc(text)))
    return '\n'.join(out)


def gen_destinations():
    out = []
    total = len(DESTINATIONS)
    for n, (key, name, color, kicker, text, items, alt) in enumerate(DESTINATIONS, 1):
        out.append('<li class="ds-slide" role="group" aria-roledescription="slide" aria-label="%s, %d of %d">' % (esc(name), n, total))
        out.append('<div class="ds-slide__media ds-slot ds-c-%s" data-ds-slot="destinations.%s" data-ds-alt="%s"><h3 class="ds-slide__city">%s</h3></div>' % (color, key, esc(alt), esc(name)))
        out.append('<div class="ds-slide__body"><p class="ds-slide__kicker">%s</p><p>%s</p><ul class="ds-slide__list">%s</ul></div>' % (esc(kicker), esc(text), ''.join('<li>%s</li>' % esc(i) for i in items)))
        out.append('</li>')
    return '\n'.join(out)


def gen_itinerary():
    out = []
    for n, (day, dow, city, title, items) in enumerate(ITINERARY):
        op = ' data-open' if n == 0 else ''
        out.append('<li class="ds-day" data-ds-acc-item%s>' % op)
        out.append('<h3><button class="ds-day__head" type="button" id="ds-dayb-%d" aria-expanded="false" aria-controls="ds-dayp-%d" data-ds-acc><span class="ds-day__date"><b>%d</b><i>%s<span class="ds-sr"> March</span></i></span><span class="ds-day__main"><span class="ds-day__city">%s</span><span class="ds-day__title">%s</span></span><span class="ds-day__plus" aria-hidden="true"></span></button></h3>' % (day, day, day, dow, esc(city), esc(title)))
        lis = ''.join('<li><span class="ds-when">%s</span><span>%s <span class="ds-kind ds-kind--%s">%s</span></span></li>' % (esc(w), esc(t), k, KIND_LABEL[k]) for (w, t, k) in items)
        out.append('<div class="ds-acc__panel" id="ds-dayp-%d" role="region" aria-labelledby="ds-dayb-%d"><div class="ds-acc__inner"><ul class="ds-day__list">%s</ul></div></div>' % (day, day, lis))
        out.append('</li>')
    return '\n'.join(out)


def gen_benefits():
    out = []
    for n, (w, t) in enumerate(BENEFITS, 1):
        out.append('<li class="ds-reveal" style="--d:%dms"><span class="ds-ben__n">0%d</span><h3 class="ds-ben__w">%s</h3><p class="ds-ben__p">%s</p></li>' % ((n % 2) * 80, n, esc(w), esc(t)))
    return '\n'.join(out)


def gen_steps():
    out = []
    for n, (t, p, pend) in enumerate(STEPS, 1):
        pe = '<span class="ds-step__pending">%s</span>' % esc(pend) if pend else ''
        out.append('<li class="ds-step ds-reveal" style="--d:%dms"><div class="ds-step__n" aria-hidden="true">%d</div><h3 class="ds-step__t"><span class="ds-sr">Step %d: </span>%s</h3><p class="ds-step__p">%s</p>%s</li>' % ((n % 3) * 70, n, n, esc(t), esc(p), pe))
    return '\n'.join(out)


def gen_faq():
    out = []
    for n, (q, a) in enumerate(FAQ, 1):
        out.append('<div class="ds-faq__item" data-ds-acc-item>')
        out.append('<h3><button class="ds-faq__q" type="button" id="ds-fq-%d" aria-expanded="false" aria-controls="ds-fa-%d" data-ds-acc><span>%s</span><span class="ds-plus" aria-hidden="true"></span></button></h3>' % (n, n, esc(q)))
        out.append('<div class="ds-acc__panel" id="ds-fa-%d" role="region" aria-labelledby="ds-fq-%d"><div class="ds-acc__inner"><div class="ds-faq__a">%s</div></div></div>' % (n, n, a))
        out.append('</div>')
    return '\n'.join(out)


def build_body():
    b = read('body.html')
    for k, v in (('{{STYLES}}', gen_styles()), ('{{EXPERIENCE}}', gen_experience()), ('{{DESTINATIONS}}', gen_destinations()),
                 ('{{ITINERARY}}', gen_itinerary()), ('{{BENEFITS}}', gen_benefits()), ('{{STEPS}}', gen_steps()), ('{{FAQ}}', gen_faq())):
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
def main():
    config = re.sub(r'\n[ \t]*\n', '\n  //\n', read('config.js').strip())
    css_src = read('styles.css')
    css = prefix_css(css_src)
    js = read('app.js').strip()
    body = compact_lines(build_body())
    logo_b64 = read('logo.b64').strip()
    logo_css = '%s{--ds-logo:url("data:image/jpeg;base64,%s")}' % (ROOT, logo_b64)

    header = (
        '<!-- ============================================================\n'
        '  DANCE SPAIN 2027  |  Tour Architex  |  WordPress Custom HTML snippet\n'
        '  1. Paste this WHOLE file into ONE "Custom HTML" block.\n'
        '  2. Edit only the SETTINGS block just below (links, photos, videos).\n'
        '  3. Everything is scoped to #dance-spain-2027 and will not change your theme.\n'
        '  If your editor strips the script, see HOW-TO-PUBLISH.md (fallback steps).\n'
        '============================================================ -->')

    def snippet(cfg, minify=False):
        if not minify:
            return '\n'.join([
                header,
                '<script id="dance-spain-2027-settings">',
                cfg,
                '</script>',
                '<style id="dance-spain-2027-css">',
                compact_lines(css),
                '</style>',
                body,
                '<script id="dance-spain-2027-js">',
                compact_lines(js),
                '</script>',
                '<style id="dance-spain-2027-logo">',
                logo_css,
                '</style>',
            ]) + '\n'
        # single line
        def squash_html(h):
            parts = re.split(r'(<script>.*?</script>)', h, flags=re.S)
            res = []
            for p in parts:
                if p.startswith('<script>'):
                    inner = p[len('<script>'):-len('</script>')]
                    res.append('<script>' + esb(inner, 'js') + '</script>')
                else:
                    res.append(re.sub(r'\s+', ' ', p))
            return ''.join(res).strip()
        one = ''.join([
            '<script id="dance-spain-2027-settings">', esb(cfg, 'js'), '</script>',
            '<style id="dance-spain-2027-css">', esb(css, 'css'), '</style>',
            squash_html(body),
            '<script id="dance-spain-2027-js">', esb(js, 'js'), '</script>',
            '<style id="dance-spain-2027-logo">', logo_css, '</style>',
        ])
        one = one.replace('\n', ' ')
        return '<!-- Dance Spain 2027 | Tour Architex | paste into ONE WordPress Custom HTML block -->' + one

    wp = snippet(config)
    mini = snippet(config, minify=True)

    # preview-only: show small "Photo slot" tags so each empty box is easy to identify
    preview_cfg = config.replace('showSlotLabels: false', 'showSlotLabels: true')
    page = (
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<title>Dance Spain 2027 | The Southern Spain Dance Immersion | Tour Architex</title>\n'
        '<meta name="description" content="Dance Spain: The Southern Spain Dance Immersion. March 19–27, 2027. Madrid, Granada and Murcia. Flamenco, hip hop, Latin and lyrical. Open to all levels.">\n'
        '<meta name="theme-color" content="#BB0923">\n'
        '<style>html{-webkit-text-size-adjust:100%}body{margin:0;background:#FAF7F2}</style>\n'
        '</head>\n<body>\n'
        '<!-- PREVIEW FILE. Small "Photo slot" tags show where photos go; they are off in the WordPress version. -->\n'
        + snippet(preview_cfg) +
        '</body>\n</html>\n')

    for name, data in (('dance-spain-wordpress.html', wp), ('dance-spain-wordpress-minified.txt', mini), ('dance-spain-preview.html', page)):
        with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
            f.write(data)
        print('%-40s %8.1f KB' % (name, len(data.encode('utf-8')) / 1024))


if __name__ == '__main__':
    main()
