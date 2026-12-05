/* =====================================================================
   DANCE SPAIN 2027 — SETTINGS (EDIT HERE)
   ---------------------------------------------------------------------
   This ONE file holds every photo, video, link and setting on the page.
   • Keep every quote mark ' ' and every comma , exactly as they are.
   • Leave a value as '' (empty) if you don't have it yet. The page will
     handle it safely (hide the item or use a clean colour block).
   • To swap a temporary photo for a real one: upload the real photo, then
     paste its file path or full web address between the quotes.
   • Only use photos and videos you have permission to use. Get written
     permission before showing students (minors) or other dance schools.
   ===================================================================== */
window.DANCE_SPAIN_2027_CONFIG = {

  /* ---------- 1) PHOTOS & VIDEOS (the temporary photos live here) ----------
     THE PHOTOS CURRENTLY LISTED ARE TEMPORARY, AI-GENERATED CONCEPT IMAGES.
     They are NOT real Tour Architex students, teachers or trips.
     Replace each one with a real, approved photo before launch.

     Every slot has:
       image : photo (JPG or WebP, about 1600 px wide, under 300 KB)
       alt   : one short sentence describing the photo (for screen readers)
       video : optional MP4 / WebM file, or a YouTube / Vimeo link
       poster: optional cover photo for the video
       pos   : optional focus point, like '50% 30%' (keeps faces in view)
     An empty slot shows a clean colour block. No broken images. */
  /*MEDIA-START*/
  media: {

    /* Logo: leave '' to use the supplied Tour Architex logo built into this page. */
    logo: '',

    /* HERO, the big opening. 'collage' is a pool of photos: four are shown at a
       time and they swap one by one. Add 4 to 10 photos for the best effect.
       video: optional short, silent, looping MP4 or WebM. It plays quietly inside
       the first photo frame on computers and fast connections. Phones get the
       photos instead, unless videoOnMobile is true. Sound never plays by itself. */
    hero: {
      video: '',
      poster: '',
      videoOnMobile: false,
      collage: [
        { image: 'assets/photos/flamenco-courtyard.jpg', alt: 'Teen dancer in a red flamenco dress turning in a sunny courtyard', pos: '50% 38%' },
        { image: 'assets/photos/hiphop-freeze.jpg', alt: 'Silhouettes of teen dancers freezing in hip hop poses in a studio', pos: '52% 40%' },
        { image: 'assets/photos/studio-jump.jpg', alt: 'Silhouettes of dancers jumping in front of bright studio windows', pos: '50% 45%' },
        { image: 'assets/photos/lyrical-leap.jpg', alt: 'Dancer in a flowing dress leaping in front of studio windows, seen from behind', pos: '50% 45%' },
        { image: 'assets/photos/latin-class.jpg', alt: 'Two students dancing a Latin partner dance, a skirt swirling', pos: '45% 40%' },
        { image: 'assets/photos/international-friends.jpg', alt: 'Many hands stacked together in a circle on a studio floor', pos: '55% 40%' },
        { image: 'assets/photos/friends-walking.jpg', alt: 'Four friends walking arm in arm down a whitewashed Spanish street, seen from behind', pos: '50% 40%' },
        { image: 'assets/photos/flamenco-rehearsal.jpg', alt: 'Flamenco skirts and shoes mid-turn during a studio rehearsal', pos: '50% 40%' }
      ]
    },

    /* FIND YOUR RHYTHM, one big photo and one smaller photo per style.
       Add a video to a style and a silent preview plays in its big photo, plus a
       "Watch preview" button appears. No video = no button. */
    styles: {
      flamenco: { image: 'assets/photos/flamenco-courtyard.jpg', alt: 'Teen dancer in a red flamenco dress turning in a sunny courtyard', video: '', poster: '', pos: '50% 40%',
                  second: { image: 'assets/photos/flamenco-rehearsal.jpg', alt: 'Flamenco skirts and shoes mid-turn during a studio rehearsal' } },
      hiphop:   { image: 'assets/photos/hiphop-freeze.jpg', alt: 'Silhouettes of teen dancers freezing in hip hop poses in a studio', video: '', poster: '', pos: '50% 40%',
                  second: { image: 'assets/photos/studio-jump.jpg', alt: 'Silhouettes of dancers jumping in front of bright studio windows' } },
      latin:    { image: 'assets/photos/latin-class.jpg', alt: 'Two students dancing a Latin partner dance, a skirt swirling', video: '', poster: '', pos: '45% 40%',
                  second: { image: 'assets/photos/international-friends.jpg', alt: 'Many hands stacked together in a circle on a studio floor' } },
      lyrical:  { image: 'assets/photos/lyrical-leap.jpg', alt: 'Dancer in a flowing dress leaping in front of studio windows, seen from behind', video: '', poster: '', pos: '50% 45%',
                  second: { image: 'assets/photos/mirror-class.jpg', alt: 'Dancers with arms raised at a ballet barre in front of studio mirrors, seen from behind' } }
    },

    /* INTRO, two small photos next to the numbers. */
    exp: {
      walk: { image: 'assets/photos/friends-walking.jpg', alt: 'Four friends walking arm in arm down a whitewashed Spanish street, seen from behind', pos: '50% 40%' },
      jump: { image: 'assets/photos/studio-jump.jpg', alt: 'Silhouettes of dancers jumping in front of bright studio windows', pos: '50% 45%' }
    },

    /* CULTURAL EXCHANGE, "Different cultures. Shared rhythm." (a big and a small photo). */
    exchange: {
      main:   { image: 'assets/photos/international-friends.jpg', alt: 'Many hands stacked together in a circle on a studio floor', pos: '50% 40%' },
      second: { image: 'assets/photos/latin-class.jpg', alt: 'Two students dancing a Latin partner dance, a skirt swirling', pos: '45% 40%' }
    },

    /* SPAIN MAP, one photo per city (also used for the Alhambra day below). */
    destinations: {
      madrid:    { image: 'assets/photos/madrid-plaza.jpg', alt: 'A small group of travelers looking across a grand plaza in Madrid', pos: '50% 50%' },
      granada:   { image: 'assets/photos/granada-view.jpg', alt: 'Three travelers with their arms around each other, looking over Granada and the hills beyond', pos: '50% 40%' },
      murcia:    { image: 'assets/photos/murcia-plaza.jpg', alt: 'Three students running across a plaza toward a baroque cathedral', pos: '50% 50%' },
      cartagena: { image: 'assets/photos/cartagena-theatre.jpg', alt: 'Two travelers sitting on Roman theatre steps, looking out over a harbor', pos: '50% 50%' }
    },

    /* ITINERARY, one photo per day (the same photo can be used more than once). */
    itinerary: {
      d19: { image: 'assets/photos/friends-walking.jpg', alt: 'Four friends walking arm in arm down a whitewashed Spanish street, seen from behind', pos: '50% 40%' },
      d20: { image: 'assets/photos/flamenco-rehearsal.jpg', alt: 'Flamenco skirts and shoes mid-turn during a studio rehearsal', pos: '50% 40%' },
      d21: { image: 'assets/photos/cartagena-theatre.jpg', alt: 'Two travelers sitting on Roman theatre steps, looking out over a harbor', pos: '50% 50%' },
      d22: { image: 'assets/photos/international-friends.jpg', alt: 'Many hands stacked together in a circle on a studio floor', pos: '50% 40%' },
      d23: { image: 'assets/photos/lyrical-leap.jpg', alt: 'Dancer in a flowing dress leaping in front of studio windows, seen from behind', pos: '50% 45%' },
      d24: { image: 'assets/photos/alhambra-courtyard.jpg', alt: 'A group of students walking beside a reflecting pool in a Moorish palace courtyard in Granada', pos: '50% 50%' },
      d25: { image: 'assets/photos/granada-view.jpg', alt: 'Three travelers with their arms around each other, looking over Granada and the hills beyond', pos: '50% 40%' },
      d26: { image: 'assets/photos/showcase-stage.jpg', alt: 'Dancers in red performing on a theatre stage in front of an audience', pos: '50% 45%' },
      d27: { image: 'assets/photos/madrid-plaza.jpg', alt: 'A small group of travelers looking across a grand plaza in Madrid', pos: '50% 50%' }
    },

    /* FINAL SHOWCASE, wide stage photo. Add video for a silent, looping stage clip
       (computers and fast connections) and a "Watch the showcase" button. */
    showcase: {
      stage: { image: 'assets/photos/showcase-stage.jpg', alt: 'Dancers in red performing on a theatre stage in front of an audience', video: '', poster: '', pos: '50% 45%' },
      video: { video: '', poster: '' }
    },

    /* BETTER WITH FRIENDS, the photo stack. Add 6 to 10 photos. */
    wall: [
      { image: 'assets/photos/friends-walking.jpg', alt: 'Four friends walking arm in arm down a whitewashed Spanish street, seen from behind', pos: '50% 40%' },
      { image: 'assets/photos/tapas-plaza.jpg', alt: 'Friends reaching for tapas at a table in a Spanish plaza', pos: '50% 40%' },
      { image: 'assets/photos/international-friends.jpg', alt: 'Many hands stacked together in a circle on a studio floor', pos: '50% 40%' },
      { image: 'assets/photos/studio-jump.jpg', alt: 'Silhouettes of dancers jumping in front of bright studio windows', pos: '50% 45%' },
      { image: 'assets/photos/mirror-class.jpg', alt: 'Dancers with arms raised at a ballet barre in front of studio mirrors, seen from behind', pos: '60% 40%' },
      { image: 'assets/photos/hiphop-freeze.jpg', alt: 'Silhouettes of teen dancers freezing in hip hop poses in a studio', pos: '52% 40%' },
      { image: 'assets/photos/madrid-plaza.jpg', alt: 'A small group of travelers looking across a grand plaza in Madrid', pos: '50% 50%' },
      { image: 'assets/photos/murcia-plaza.jpg', alt: 'Three students running across a plaza toward a baroque cathedral', pos: '50% 50%' }
    ],

    /* TOUR DESIGNER, approved photo of Dr. José Luis Rodríguez + optional intro video. */
    designer: { image: 'https://tourarchitex.com/wp-content/uploads/2026/09/Jose-.png', alt: 'Dr. José Luis Rodríguez, Tour Designer at Tour Architex', video: '', poster: '', pos: '50% 28%' },

    /* OPTIONAL MUSIC, only if you have a licensed track. A "Sound off / Sound on"
       button appears in the menu bar. Sound NEVER starts by itself: visitors must
       tap the button. Example: audio: { src: 'assets/music/theme.mp3' } */
    audio: { src: '' },

    /* ARTIST / DANCE SCHOOL VIDEOS, add ONLY approved, confirmed videos.
       Until you add one, the whole "artists" section stays hidden. No names or profiles show.
       Example:
       { title: 'Welcome from our dance partner', video: 'https://youtu.be/XXXXXXXXXXX', poster: 'https://…/cover.jpg' } */
    artists: []
  },
  /*MEDIA-END*/

  /* ---------- 2) CONTACT (confirmed details) ---------- */
  contact: {
    name: 'Dr. José Luis Rodríguez',
    role: 'Tour Designer',
    email: 'JL@tourarchitex.com',
    phoneDisplay: '(646) 932-5834',
    phoneDial: '+16469325834'
  },

  /* ---------- 3) LINKS ----------
     Leave '' until you have the real link.
     itineraryPdf       : link to the itinerary PDF. While empty, the button
                          reads "Ask About the Itinerary" (email to Jose).
     applicationUrl     : your existing application page or an approved form
                          provider. While empty, no application button shows.
     parentInfoUrl      : page for parent info / info session. While empty,
                          "Request Parent Information" opens an email to Jose.
     privacyUrl/termsUrl: only fill in links you have checked. Empty = hidden. */
  links: {
    website: 'https://tourarchitex.com/',
    itineraryPdf: '',
    applicationUrl: '',
    parentInfoUrl: '',
    privacyUrl: '',
    termsUrl: ''
  },

  /* ---------- 4) SHARE BUTTON ("Better with friends") ----------
     On phones the button opens the phone's own share sheet. On computers it copies
     the link. url: leave '' to share the page address the visitor is on. */
  share: {
    url: '',
    title: 'Dance Spain 2027',
    text: 'Dance Spain 2027: March 19–27, 2027. Madrid, Granada and Murcia. Flamenco, hip hop, Latin and lyrical. Who wants to dance with me?'
  },

  /* ---------- 5) INTEREST FORM ----------
     mode 'email' (default): the Send button opens the visitor's email app
                  with a ready-to-send message to Jose. Nothing is sent by the
                  website itself, and the page never says "submitted".
     mode 'post' : sends the form to YOUR approved form handler (a WordPress
                  form plugin URL, or a form provider URL). Put that URL in
                  action. The page only shows "thank you" if that URL answers OK.
     extraFields : extra hidden values your form handler needs, like
                  { action: 'my_handler', _wpnonce: '12345' } */
  form: {
    mode: 'email',
    action: '',
    method: 'POST',
    extraFields: {}
  },

  /* ---------- 6) COUNTDOWN ----------
     Counts down to March 19, 2027, 00:00 Spain time (UTC+01:00 on that date).
     It is NOT an application deadline. Set enabled to false to hide it. */
  countdown: {
    enabled: true,
    target: '2027-03-19T00:00:00+01:00'
  },

  /* ---------- 7) PAGE SETTINGS ----------
     fullWidth       : true = stretch edge to edge inside the WordPress page.
     stickyOffset    : pixels. If your theme has its own sticky header, enter
                       its height (for example 80) so the two don't overlap.
     loadGoogleFonts : true = load Anton + Inter from Google Fonts.
                       false = use the fonts already on your site.
     showSlotLabels  : true = show small "Photo slot" tags so you can see which
                       box is which. Turn off before publishing.
     tempMediaNotice : true = show a short note that the photos are temporary
                       concept images. Turn off once real photos are in.
     assetBase       : WORDPRESS ONLY. The web address of the folder where you
                       uploaded the photos, with NO file name and NO slash at the
                       end. Example:
                       'https://yoursite.com/wp-content/uploads/2026/12'
                       Every photo path that starts with assets/photos/ is then
                       loaded from that folder (only the file name is used).
                       Leave '' on Netlify. A photo with a full web address in
                       its image: line always uses that address instead. */
  layout: {
    fullWidth: true,
    stickyOffset: 0,
    loadGoogleFonts: true,
    showSlotLabels: false,
    tempMediaNotice: false,
    assetBase: ''
  },

  /* ---------- 8) OPTIONAL TEXT (hidden until you add VERIFIED content) ----------
     testimonials : real quotes from past students or parents, with their written OK.
                    Until you add one, the whole section stays hidden. Example:
                    testimonials: [ { quote: 'Exact words they approved.', name: 'First name or initials', role: 'Parent' } ]
     designerBio  : short, verified lines about Dr. Rodríguez (education, years in student
                    travel). Until you add one, only the short intro shows. Example:
                    designerBio: [ 'One verified sentence per line.', 'Another verified sentence.' ] */
  testimonials: [],
  designerBio: []
};
