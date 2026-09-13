export const COMPANY = {
  name: "Castle Builders Custom Remodeling Inc.",
  shortName: "Castle Builders",
  tagline: "Custom Remodeling Inc.",
  location: "Warner Robins, GA",
  website: "https://castlebuildersga.com",
  phone: "478-328-7222",
  phoneHref: "tel:+14783287222",
  email: "castlebd@msn.com",
  emailHref: "mailto:castlebd@msn.com",
  // Update with your Facebook page URL before publishing
  facebookUrl: "https://www.facebook.com/",
  facebookMessengerUrl: "https://m.me/",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICES = [
  {
    title: "Kitchen Remodeling",
    description:
      "Custom cabinetry, countertops, layouts, and finishes designed around how your family actually lives.",
    icon: "kitchen",
  },
  {
    title: "Bathroom Renovation",
    description:
      "Spa-inspired showers, vanities, tile work, and lighting that elevate everyday comfort.",
    icon: "bath",
  },
  {
    title: "Whole-Home Remodeling",
    description:
      "Open floor plans, structural updates, and cohesive design from room to room.",
    icon: "home",
  },
  {
    title: "Room Additions",
    description:
      "Expand your living space with additions that blend seamlessly with your existing home.",
    icon: "addition",
  },
  {
    title: "Custom Built-Ins",
    description:
      "Shelving, entertainment centers, and storage solutions crafted to fit your space perfectly.",
    icon: "builtins",
  },
  {
    title: "Exterior & Curb Appeal",
    description:
      "Siding, porches, and exterior updates that make a strong first impression.",
    icon: "exterior",
  },
] as const;

export const WHY_US = [
  {
    title: "Craftsmanship You Can See",
    description:
      "Every detail matters. We take pride in clean lines, quality materials, and finishes built to last.",
  },
  {
    title: "Locally Trusted",
    description:
      "Serving Warner Robins and surrounding communities with honest communication and reliable timelines.",
  },
  {
    title: "Custom, Not Cookie-Cutter",
    description:
      "Your home is unique. We tailor every project to your vision, budget, and lifestyle.",
  },
  {
    title: "Clear Communication",
    description:
      "From the first conversation to the final walkthrough, you'll always know where things stand.",
  },
] as const;

export const PROCESS = [
  {
    step: "01",
    title: "Consultation",
    description:
      "Share your vision, goals, and budget. We'll listen, ask the right questions, and assess your space.",
  },
  {
    step: "02",
    title: "Design & Planning",
    description:
      "We develop a clear plan with materials, timeline, and scope so there are no surprises.",
  },
  {
    step: "03",
    title: "Expert Build",
    description:
      "Our skilled team brings your project to life with attention to detail at every stage.",
  },
  {
    step: "04",
    title: "Final Walkthrough",
    description:
      "We review the finished work together and make sure you're completely satisfied.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Castle builders has been my General Contractor for three projects and done a great job on each. Paul and his crew do a good job communicating and arriving as committed. 1) Basement kitchen remodel and basement facelift 2) kitchen and Laundry/mud-room remodel and 3) exterior house wood repairs, with new gutters, new lighting and fresh paint. I have some other projects that we'll be discussing soon!",
    author: "Lawrence Davis",
    location: "Google Review",
  },
  {
    quote:
      "Castle Builders is one of the best companies that we have experienced. They have a great crew who were so polite and respectful and we enjoyed them very much! The crew was prompt and worked together very well and kept messes cleaned up! This was a VA approved job and required a lot and they did an outstanding job and was quick to make anything & everything right! My husband is 100% VA and they met all requirements and did a beautiful job! They went beyond! They blessed us and it has made our life situation so much easier and we thank them so much!!! We highly recommend this company!!! Jack & Brenda",
    author: "Brenda Hutchens",
    location: "Google Review",
  },
  {
    quote:
      'I would highly recommend Castle Builders. We had a "manufactured" sunroom put in years ago and it was not useful..too hot in summer/too cold in winter, so we decided to tear it down and rebuild a "stick" room. It was the best decision we made to hire Castle Builders. They were prompt on getting back to us and Paul\'s crew. I cannot say enough good things about them, the demolition crew, the rebuilding crew, the concrete crew, the drywall crew, the painter, the electrician, the air conditioning crew that he hired to do the job were outstanding. I can\'t say enough about Noe and the crew (demolition/rebuilding/drywall/paint). They did such an amazing job on the room and they cleaned up after the job was completed. I was very impressed of the professionalism and care that they put into the job. One night after the original room was torn down, we had a storm and before it hit, Noe came out to check to see if the roof was covered properly so that it would not leak since we had kind of a vulnerable open area. That is the kind of thing that I am talking about! Hard working. Paul\'s wife came out and helped me pick out paint and ceiling fans as well. They were so reasonable as well in the quote they gave us. I will definitely recommend Castle Builders to anyone that has any type of remodel work going down.',
    author: "Alice Brymerski",
    location: "Google Review",
  },
  {
    quote:
      "We called in an emergency situation in dire need of a walk in shower due to an accident. Susan put us as priority to make sure we received the fastest possible service. I can not even begin to express the wonderful job Will, Josh and Paul did in amazing time! They chose the perfect shower unit for us! If you need anything done at your home or office I highly recommend this company!!!",
    author: "Denise Best",
    location: "Google Review",
  },
] as const;
