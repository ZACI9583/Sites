/*
 * Site settings for A's Contractor Services.
 * Everything a non-developer needs to change lives in this one file.
 */
window.SITE = {
  // Set to false once the real details below are filled in. While true,
  // a thin "preview" ribbon is shown at the top of the page.
  isPreview: true,

  name: "A's Contractor Services",

  // --- Contact details (PLACEHOLDERS — replace with the real ones) ---
  phoneDisplay: "(555) 555-0100",
  phoneDial: "+15555550100", // digits only, with country code
  email: "info@example.com", // quote requests are addressed here
  facebookUrl: "https://www.facebook.com/",
  serviceArea: "Your City & surrounding areas",
  hours: "Mon–Sat · 7am–6pm",

  // Optional. Leave empty ("") to hide the line entirely.
  licenseLine: "",

  // Optional project photos. Put image files in /images and list them here.
  // The "Recent work" section stays hidden while this list is empty.
  //   { src: "images/kitchen.jpg", caption: "Kitchen remodel" }
  gallery: [],

  // Optional customer reviews — only add real ones, word for word.
  // The "Reviews" section stays hidden while this list is empty.
  //   { quote: "…", name: "First name L.", job: "Deck build" }
  reviews: [],
};
