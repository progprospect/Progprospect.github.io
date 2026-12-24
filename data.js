/* Every template in the gallery. Add one: put its page in /t/<id>.html and a line here. */
/* Where custom-build briefs go. Fill these in and the send buttons appear. whatsapp: digits only, with country code. */
const CONTACT = { email: 'progprospectacademy@gmail.com', whatsapp: '' };
const CATS = [
  { id:'minimal', name:'Minimalist', line:'One idea per screen and nothing to distract from it. Suits studios, makers and photographers.' },
  { id:'pro', name:'Professional', line:'Calm, credible and quick to act on. Suits clinics, law firms, advisers and consultants.' },
  { id:'modern', name:'Modern', line:'Bold colour, big product, quick to use. Suits apps, studios and new consumer brands.' },
  { id:'premium', name:'Premium', line:'Slow, quiet and detailed. Suits hotels, restaurants, watches and anything made by hand.' },
  { id:'corporate', name:'Corporate', line:'Clear facts and working tools for buyers who compare. Suits industry, finance and B2B.' },
  { id:'creative', name:'Creative', line:'Pages with a personality first. Suits festivals, labels, shops and studios.' },
  { id:'interactive', name:'Interactive', line:'The visitor plays, builds or explores. Suits museums, schools, games and configurators.' }
];
const TEMPLATES = [
  ['plan','minimal','Halden Rao','Architecture studio','A floor plan you can walk through'],
  ['hush','minimal','Stillwater','Silent retreat','A circle that breathes with you'],
  ['sorts','minimal','Sorts','Type foundry','One letter, every weight, under your cursor'],
  ['longshore','minimal','Longshore','Photographer','A sideways roll of landscape frames'],
  ['tilt','minimal','Tilt','Ceramics shop','Pick a glaze and the shelf changes'],
  ['counsel','pro','Meridian Counsel','Law firm','One sentence replaces the whole menu'],
  ['smile','pro','Linden Dental','Dental clinic','Book a visit from the first screen'],
  ['tally','pro','Tally and Rowe','Accountants','The whole tax year on one wheel'],
  ['keys','pro','Alder Keys','Property agent','A street at dusk with homes to open'],
  ['ines','pro','Ines Okafor','Independent engineer','A career that builds a bridge as it goes'],
  ['pocket','modern','Pocketful','Money app','A working phone screen as the hero'],
  ['kilo','modern','Kilo','Gym','The weekly timetable, loaded like a bar'],
  ['rill','modern','Rill','Electric bikes','Wheels that turn as you scroll'],
  ['crack','modern','Second Crack','Coffee subscription','Slide the roast and the page darkens'],
  ['farther','modern','Farther','Small-group travel','A mountain range in six layers'],
  ['voss','premium','Aurel Voss','Watchmaker','A dial that keeps real time'],
  ['saltmarsh','premium','The Saltmarsh','Coastal hotel','Dawn turns to night down the page'],
  ['orrin','premium','Maison Orrin','Perfume house','A 3D bottle that turns with the scroll'],
  ['ninefold','premium','Ninefold','Tasting-menu restaurant','Nine courses, plated one by one'],
  ['vantor','premium','Vantor','Grand touring car','Your cursor is the studio light'],
  ['northgate','corporate','Northgate Freight','Shipping and logistics','Track a container without logging in'],
  ['castellan','corporate','Castellan','Consulting firm','Findings first, with the working shown'],
  ['tern','corporate','Tern Energy','Wind power','Set the wind, read the output'],
  ['brandt','corporate','Brandt Precision','Bearing manufacturer','A bearing that comes apart as you scroll'],
  ['harbour','corporate','Harbour Mutual','Business insurance','Build a policy and see it cover you'],
  ['cousin','creative','Loud Cousin','Design studio','Drag the stickers anywhere'],
  ['fever','creative','Fever Field','Music festival','A poster that will not sit still'],
  ['gloop','creative','Gloop','Ice cream shop','Stack your own scoops'],
  ['moonshop','creative','The Moon Shop','Picture-book maker','A paper theatre with real depth'],
  ['bside','creative','B-Side','Record label','Flip through the crate'],
  ['orrery','interactive','Orrery','Space museum','Fly to any planet'],
  ['octave','interactive','Octave','Music school','A keyboard you can play'],
  ['contour','interactive','Contour','Hiking club','A 3D trail map to turn and tilt'],
  ['hopper','interactive','Tiny Hopper','Game studio','Play the game on the homepage'],
  ['shelf','interactive','Fold and Fern','Modular furniture','Build a shelf in 3D and price it']
].map(([id,cat,name,kind,hook]) => ({ id, cat, name, kind, hook }));
