/*
 * Site settings for A's Contractor Services.
 * Everything a non-developer needs to change lives in this one file.
 */
window.SITE = {
  // While true, a thin "preview" ribbon is shown at the top of the page.
  // Set to false once the owner has reviewed and approved the content.
  isPreview: true,

  name: "A's Contractor Services, LLC",
  tagline: "Built Right. Built to Last.",

  // --- Contact details (from the public Facebook / BBB listings) ---
  phoneDisplay: "(816) 558-4670",
  phoneDial: "+18165584670", // digits only, with country code
  email: "ascontractorservicesllc@gmail.com", // quote requests go here
  facebookUrl: "https://www.facebook.com/p/As-Contractor-Services-LLC-61576342126700/",
  baseCity: "Manhattan, KS",
  // Confirm exact boundaries (e.g. Junction City) with the owner.
  serviceArea: "Manhattan, Topeka & Lawrence, KS",

  // Optional — each line stays hidden while empty (""). Fill in only once
  // the owner confirms them.
  hours: "",       // e.g. "Mon–Sat · 7am–6pm"
  licenseLine: "", // e.g. "Licensed & insured · License #12345"

  // Company logo. logoMarkSrc is the emblem without the tagline (used small
  // in the header); logoSrc is the full logo (used in the footer).
  logoMarkSrc: "images/logo-mark.jpg",
  logoSrc: "images/logo.jpg",

  // Optional project photos. Put image files in /images and list them here.
  // The "Recent work" section stays hidden while this list is empty.
  //   { src: "images/kitchen.jpg", caption: "Kitchen remodel" }
  gallery: [],

  // Optional customer reviews — only add real ones, word for word.
  // The "Reviews" section stays hidden while this list is empty.
  //   { quote: "…", name: "First name L.", job: "Deck build" }
  reviews: [],
};
