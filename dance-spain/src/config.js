/* =====================================================================
   DANCE SPAIN 2027 — SETTINGS (EDIT HERE)
   ---------------------------------------------------------------------
   This is the ONLY part you need to edit. Everything is plain text.
   • Keep every quote mark ' ' and every comma , exactly as they are.
   • Leave a value as '' (empty) if you don't have it yet. The page will
     handle it safely (hide the item or use the email fallback).
   • Photos and videos: upload them to WordPress (Media > Add New), copy
     the "File URL", and paste it between the quotes.
   • Only use photos and videos you have permission to use. Get written
     permission before showing students (minors) or other dance schools.
   ===================================================================== */
window.DANCE_SPAIN_2027_CONFIG = {

  /* ---------- 1) CONTACT (confirmed details) ---------- */
  contact: {
    name: 'Dr. José Luis Rodríguez',
    role: 'Tour Designer',
    email: 'JL@tourarchitex.com',
    phoneDisplay: '(646) 932-5834',
    phoneDial: '+16469325834'
  },

  /* ---------- 2) LINKS ----------
     Leave '' until you have the real link.
     sampleItineraryPdf : link to the itinerary PDF. While empty, the button
                          becomes "Request the Sample Itinerary" (email to Jose).
     applicationUrl     : your existing application page or an approved form
                          provider. While empty, no application button shows.
     parentInfoUrl      : page for parent info / info session. While empty,
                          "Request Parent Information" opens an email to Jose.
     privacyUrl/termsUrl: only fill in links you have checked. Empty = hidden. */
  links: {
    website: 'https://tourarchitex.com/',
    sampleItineraryPdf: '',
    applicationUrl: '',
    parentInfoUrl: '',
    privacyUrl: '',
    termsUrl: ''
  },

  /* ---------- 3) INTEREST FORM ----------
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

  /* ---------- 4) COUNTDOWN ----------
     Counts down to March 19, 2027, 00:00 Spain time (UTC+01:00 on that date).
     It is NOT an application deadline. Set enabled to false to hide it. */
  countdown: {
    enabled: true,
    target: '2027-03-19T00:00:00+01:00'
  },

  /* ---------- 5) PAGE SETTINGS ----------
     fullWidth       : true = stretch edge to edge inside the WordPress page.
     stickyOffset    : pixels. If your theme has its own sticky header, enter
                       its height (for example 80) so the two don't overlap.
     loadGoogleFonts : true = load Anton + Inter from Google Fonts.
                       false = use the fonts already on your site.
     showSlotLabels  : true = show small "Photo slot" tags so you can see which
                       box is which. Turn off before publishing. */
  layout: {
    fullWidth: true,
    stickyOffset: 0,
    loadGoogleFonts: true,
    showSlotLabels: false
  },

  /* ---------- 6) PHOTOS & VIDEOS ----------
     Each slot has:
       image : photo URL (JPG or WebP, about 1600 px wide, under 300 KB)
       alt   : one short sentence describing the photo (for screen readers)
       video : optional MP4 / WebM file, a YouTube link or a Vimeo link
       poster: optional cover photo for the video
     An empty slot shows a clean colour block instead. No broken images. */
  media: {

    /* Logo: leave '' to use the supplied Tour Architex logo built into this page. */
    logo: '',

    /* HERO — big photo(s) or a short silent looping video at the top.
       images: add 2–4 photos and they fade one after another.
       Example: images: [ { image: 'https://yoursite.com/wp-content/uploads/hero1.jpg', alt: 'Students dancing flamenco' } ]
       video : MP4 or WebM only (plays muted and looped, never with sound). */
    hero: {
      video: '',
      poster: '',
      images: []
    },

    /* DANCE STYLES — one slot per style. */
    styles: {
      flamenco: { image: '', alt: '', video: '', poster: '' },
      hiphop:   { image: '', alt: '', video: '', poster: '' },
      latin:    { image: '', alt: '', video: '', poster: '' },
      lyrical:  { image: '', alt: '', video: '', poster: '' }
    },

    /* DANCE EXPERIENCE — three big photos.
       classes    : students in a dance class (small tile)
       rehearsals : BIG photo for "Dance with students from Spain" (cultural exchange)
       showcase   : BIG photo for "Finish on stage" (final showcase)
       Tip: use wide photos (landscape or square) where the dancers are near the middle. */
    experience: {
      classes:    { image: '', alt: '' },
      rehearsals: { image: '', alt: '' },
      showcase:   { image: '', alt: '' }
    },

    /* DESTINATIONS — also used for the Alhambra tile. */
    destinations: {
      madrid:    { image: '', alt: '' },
      granada:   { image: '', alt: '' },
      murcia:    { image: '', alt: '' },
      cartagena: { image: '', alt: '' },
      alhambra:  { image: '', alt: '' }
    },

    /* TOUR DESIGNER — approved photo of Dr. José Luis Rodríguez + optional intro video. */
    designer: { image: '', alt: 'Dr. José Luis Rodríguez, Tour Designer', video: '', poster: '' },

    /* ARTIST / DANCE SCHOOL VIDEOS — add ONLY approved, confirmed videos.
       Until you add one, the whole "artists" section stays hidden. No names or profiles show.
       Example:
       { title: 'Welcome from our dance partner', video: 'https://youtu.be/XXXXXXXXXXX', poster: 'https://…/cover.jpg' } */
    artists: []
  },

  /* ---------- 7) OPTIONAL TEXT (hidden until you add VERIFIED content) ----------
     testimonials : real quotes from past students or parents, with their written OK.
                    Until you add one, the whole section stays hidden. Example:
                    testimonials: [ { quote: 'Exact words they approved.', name: 'First name or initials', role: 'Parent' } ]
     designerBio  : short, verified lines about Dr. Rodríguez (education, years in student
                    travel). Until you add one, only the confirmed intro shows. Example:
                    designerBio: [ 'One verified sentence per line.', 'Another verified sentence.' ] */
  testimonials: [],
  designerBio: []
};
