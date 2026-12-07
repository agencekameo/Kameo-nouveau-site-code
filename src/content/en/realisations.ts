/**
 * English version of the portfolio case studies (mirror of src/content/realisations.ts, same exports and types).
 * Non-text data (slugs, order, dates, images, URLs, technologies) comes from the French module, so the two
 * versions never drift apart; only the human-readable text below is translated. Client quotes are translated
 * from French and marked as such.
 */
import {
  REALISATIONS as REALISATIONS_FR,
  type Img,
  type Realisation,
  type Resultat,
  type Section,
  type Technologie,
} from '@/content/realisations';

export type { Img, Realisation, Resultat, Section, Technologie };

type SectionText = { title: string; body: string };
type EnText = {
  description: string;
  client: string;
  /** Services delivered, in English (parsed by `prestations()` and src/lib/en/realisation-seo.ts). */
  service: string;
  duree: string;
  suivi?: string;
  secteur?: string;
  refonte?: string;
  resultats?: Resultat[];
  periodeResultats?: string;
  sourceResultats?: string;
  preuveLegende?: string;
  sections: SectionText[];
  quote: string;
  quoteAuthor: string;
};

const TRANSLATED = ' (translated from French)';

const EN: Record<string, EnText> = {
  dronespec: {
    description:
      'High-precision aerial data. Drone-based topographic surveys, technical inspections and 3D modeling for local authorities and construction professionals.',
    client: 'DroneSpec',
    service: 'Art Direction, Website',
    duree: '14 days',
    secteur: 'Drone surveying for construction',
    refonte: 'Redesign of the existing WordPress website (former Avada theme replaced with a custom-coded theme)',
    sections: [
      {
        title: 'Positioning a data engineer, not a drone operator',
        body: "DroneSpec was founded by Nicolas Brière, an engineer and IT project manager with 20 years of experience. His positioning sets him clearly apart from generalist providers: DroneSpec does not see itself as an aerial photography agency, but as a spatial data engineering firm. Most of the work lies in processing raw data (RTK surveys, orthophotos, point clouds) to produce deliverables that land surveyors, project owners and local authority managers can use right away. Our challenge: get this positioning across on screen in a matter of seconds.",
      },
      {
        title: 'Four areas of expertise, a message tailored to each professional audience',
        body: "The website is built around four areas of work: photogrammetry & mapping (orthophotos, site plans, DXF / TIFF / SHP deliverables), technical inspection (roofs, facades, timber frames, civil engineering structures), 3D modeling, and cemetery management through the CIMETI-R solution. For each service, we wrote a pitch tailored to the target contact (local government officer, construction manager, engineering firm) with the essential trust signals: DJI Matrice Enterprise RTK drone, DGAC/EASA-certified remote pilot, centimeter-level accuracy, GDPR compliance, and drone-specific professional liability insurance for urban areas.",
      },
      {
        title: 'CIMETI-R: a dedicated page for an offer reserved for local authorities',
        body: "CIMETI-R is DroneSpec's proprietary solution for municipalities: high-definition georeferenced mapping of municipal cemeteries, compliance with French local government code (CGCT) obligations and digital indexing of burial plots. A niche market, but one with high regulatory stakes, where every municipality is a potential client. We designed a dedicated landing page that brings together the legal obligations, the concrete deliverables (HD orthophotos, 3D models, burial plot database) and answers to the specific objections of local government officers.",
      },
    ],
    quote:
      '“Kameo took ownership of our technical world with genuine rigor. The result is a website that speaks directly to our clients, local authorities and project owners, with the right level of precision and credibility.”',
    quoteAuthor: 'Nicolas Brière, Founder of DroneSpec' + TRANSLATED,
  },
  'les-cars-du-plateau': {
    description:
      '20 years of passenger transport expertise in Auvergne-Rhône-Alpes, with an online presence that lives up to their reliability on the road.',
    client: 'Les Cars du Plateau (CDP69)',
    service: 'Art Direction, Website',
    duree: '14 days',
    secteur: 'Passenger transport',
    sections: [
      {
        title: 'A digital showcase for 20 years of hands-on expertise',
        body: "CDP69, Les Cars du Plateau, is a family business that has specialized in passenger transport in the Auvergne-Rhône-Alpes region for more than 20 years. Up against large national groups, its strengths are its two strategic locations (Vaulx-en-Velin and the Plateau d'Hauteville), its renewed Euro 6 fleet and the direct relationship it builds with every client. Our challenge: build a website that reflects this closeness and reliability, while giving CDP69 credibility against competitors with marketing budgets on a completely different scale.",
      },
      {
        title: 'A structure designed for three distinct customer segments',
        body: "The website organizes CDP69's offers around three lines of business: school transport (official approval, drivers holding a D license and FIMO certification), event and corporate transport, and transfers to Lyon Saint-Exupéry airport. For each segment, we wrote a targeted pitch with the decisive trust signals (16- to 70-seat fleet, passenger transport license, rigorous preventive maintenance, Euro 6 compliance) to convert a school principal and a corporate logistics manager alike.",
      },
      {
        title: 'Two depots, maximum responsiveness across the region',
        body: "One of CDP69's key differentiators is its two locations: Vaulx-en-Velin, on the outskirts of Lyon, for access to the metropolitan area, the A6/A7/A40 highways and the airport, and the Plateau d'Hauteville in the Ain department to cover the east of the region. This unique setup cuts down on empty trips, allows more competitive prices and ensures a fast response anywhere in Auvergne-Rhône-Alpes. We made this strategic geography the central differentiator of the website's message: a concrete advantage that large national groups cannot match.",
      },
    ],
    quote:
      '“Kameo fully understood our local, close-to-the-client positioning. The website finally reflects how serious we are and the way we work, and our clients tell us so from the very first contact.”',
    quoteAuthor: 'CDP69 management, Les Cars du Plateau' + TRANSLATED,
  },
  defikart: {
    description:
      'The largest indoor karting track in Toulouse. A 400-meter track, paintball, birthday parties and team building, for individuals, families and businesses.',
    client: 'Défikart Toulouse',
    service: 'Art Direction, Website',
    duree: '14 days',
    secteur: 'Indoor karting in Toulouse',
    sections: [
      {
        title: 'Conveying the adrenaline from the very first second',
        body: "Défikart means more than 20 years in business, 4,000 m² of facilities and a 400-meter indoor track, the largest in Toulouse. The website had to convey that scale and energy on screen. We built an immersive homepage that pulls visitors into the world of karting from the very first pixels: a video hero, a punchy black, yellow and red palette, racing-style typography. The goal: make visitors want to book a session before they have even scrolled.",
      },
      {
        title: 'Three audiences, three distinct conversion paths',
        body: "Défikart serves three audiences with very different expectations: individuals looking for a fun activity (single sessions, special-offer packages), birthday party organizers (children from age 7, teens, adults) and businesses for team building and corporate events. Each audience gets its own page with its own pitch, tailored prices and a dedicated contact form. We designed every path to minimize friction and bring visitors to the booking click in 3 screens at most.",
      },
      {
        title: 'A contact page that converts, not just a form',
        body: "Most competitors send visitors to a bare form with 8 fields. We took the opposite approach: on Défikart's contact page, visitors first find the essentials (address, opening hours, Google Maps, a tap-to-call phone number) before they even reach the form. The idea: remove every obstacle so that a call or a visit happens, even when the customer is reluctant to type 8 lines on their phone. The result: a smooth mobile experience that drives action without a tedious form to fill in.",
      },
    ],
    quote:
      '“Kameo understood that a website for Défikart isn’t just about showing photos of karts. It’s about making people feel the speed and making booking as easy as possible. The new website clearly converts better than the old one.”',
    quoteAuthor: 'Défikart Toulouse management' + TRANSLATED,
  },
  'le-101': {
    description:
      'From concept to plate: we orchestrated the full launch of the Le 101 venue, from its visual identity to its website, along with a custom influencer and press relations strategy.',
    client: 'Le 101',
    service: 'Art Direction, Website, Social Media, Google My Business listing, Advertising, PR',
    duree: '14 days',
    secteur: 'Restaurant',
    sections: [
      {
        title: 'From plate to pixel: an identity that makes you hungry',
        body: "We designed the venue's complete visual identity, creating a consistent, memorable visual world that reflects the essence of its cuisine and atmosphere. This art direction was then carried over to an elegant, intuitive website designed to win over visitors and make booking easy, giving the restaurant a showcase that lives up to the dining experience it offers.",
      },
      {
        title: 'Scroll, like, book: when digital whets the appetite',
        body: "We structured and managed the restaurant's presence on social media, developing an engaging content strategy that showcases the dishes, the atmosphere and what goes on behind the scenes. At the same time, we optimized its Google My Business listing to maximize local visibility, encourage customer reviews and turn every search into a booking opportunity.",
      },
      {
        title: 'Word of mouth 2.0: influencers and media on the grill',
        body: "From the opening, we orchestrated a targeted press relations campaign to create buzz around the restaurant and secure media coverage. In parallel, we rolled out an influencer strategy, working with content creators and local tastemakers, which generated immediate awareness and authentic coverage among a qualified audience.",
      },
    ],
    quote: '“Congratulations on your professionalism”',
    quoteAuthor: 'Jean-François Fernandez, Founder & Manager' + TRANSLATED,
  },
  'medical-market': {
    description:
      'Medical Market: a complete e-commerce platform serving healthcare, with a product catalog, an optimized shopping experience and a multichannel digital strategy to maximize online visibility and sales.',
    client: 'Medical Market',
    service: 'Website, Social Media, Google My Business listing, Photo shoot, Advertising',
    duree: '1 month',
    suivi: '1 year',
    secteur: 'Medical equipment retail',
    resultats: [
      { valeur: '×10', libelle: 'clicks from Google Search', detail: '6 → 60' },
      { valeur: '×3.6', libelle: 'impressions in Google Search', detail: '700 → 2,500' },
      { valeur: '+20%', libelle: 'online orders' },
    ],
    periodeResultats: 'the 6 months following launch',
    sourceResultats: 'Google Search Console (clicks and impressions)',
    preuveLegende: 'Google Search Console screenshot for Medical Market: clicks and impressions',
    sections: [
      {
        title: 'A robust e-commerce website built around the user experience',
        body: "We built a high-performing, intuitive online store for Medical Market, able to handle a large catalog of medical products with smooth, intuitive navigation. We integrated advanced features (inventory management, product pages, ordering flow) while ensuring a reassuring shopping experience suited to the specific needs of healthcare professionals and individual customers.",
      },
      {
        title: 'A coordinated multichannel digital presence to maximize visibility',
        body: "We orchestrated all of the brand's digital channels: daily social media management, optimization of product pages and search performance, and targeted ad campaigns to attract a qualified audience. Thanks to this 360° toolkit, Medical Market gained consistent visibility and optimized customer acquisition across every channel.",
      },
      {
        title: 'Professional photo shoots to showcase every product',
        body: "We regularly run custom photo shoots that show the products in their real-life settings. Every visual is designed to strengthen the brand's credibility and make the buying decision easier, with a clear, professional view of each item.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  claimz: {
    description:
      'Claimz, a claims management specialist: art direction, WordPress website and social media by Kameo, for a straightforward, reassuring image.',
    client: 'Claimz',
    service: 'Art Direction, Website, Social Media, PR',
    duree: '14 days',
    suivi: 'Ongoing for 2 years',
    secteur: 'Claims management',
    sections: [
      {
        title: 'Professional art direction that inspires trust',
        body: "We designed Claimz's complete visual identity, developing a consistent visual world that reflects the brand's positioning and values to inspire trust among its target audience of insurance professionals and brokers. This art direction was then rolled out across all communication materials to ensure perfect visual consistency at every touchpoint.",
      },
      {
        title: 'A clear website that turns professionals into clients',
        body: "We built Claimz's website to highlight the clarity of its services and the brand's credibility with professionals. Every section was designed to guide visitors toward getting in touch, with intuitive navigation and strategically placed calls to action.",
      },
      {
        title: 'A complete digital strategy to build brand awareness in the market',
        body: "We support Claimz across all of its digital channels to maximize its visibility with the right claim profiles, through regular social media management, targeted press relations to build awareness, and precise ad campaigns to drive qualified lead generation.",
      },
    ],
    quote: '“A reliable, responsive team, I highly recommend them! Need a stunning visual? Thank you!”',
    quoteAuthor: 'Marcel Morris, Co-Founder & Manager' + TRANSLATED,
  },
  'be-cherry': {
    description: 'Be Cherry Cosmetics: a high-performing online store driven by a creative advertising strategy.',
    client: 'Be Cherry',
    service: 'Website, Advertising',
    duree: '1 month',
    suivi: 'Ongoing for 3 years',
    secteur: 'Cosmetics',
    sections: [
      {
        title: 'An e-commerce platform optimized for conversion',
        body: "We developed and launched an online store that optimizes the shopping experience and maximizes the conversion rate. With a polished interface and well-structured product pages, the website identifies high-demand products. Integrated catalog, simplified checkout, UX designed for loyalty: its aim is to give every visitor a unique, memorable experience.",
      },
      {
        title: 'A targeted Meta Ads strategy to drive sales',
        body: "We run the ad campaigns on Facebook and Instagram to attract qualified traffic and drive sales. By precisely targeting audiences interested in natural and organic cosmetics, and continuously optimizing performance, we have significantly reduced their acquisition cost while maximizing return on ad spend.",
      },
      {
        title: 'High-performing creatives that tell a story',
        body: "We regularly create ad visuals and videos that stop the scroll. A command of cosmetics product codes, appealing staging and influencer content: every creative is optimized for Be Cherry's audience while carrying a strong message that delivers the best results in terms of engagement and conversion.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  'mobile-house': {
    description: 'Mobile House: the website of a phone repair shop in Lille, with its art direction and social media.',
    client: 'Mobile House',
    service: 'Art Direction, Website, Social Media',
    duree: '14 days',
    secteur: 'Phone repair in Lille',
    sections: [
      {
        title: 'A clear website for a neighborhood repair shop',
        body: "Mobile House repairs smartphones, tablets and computers in its stores in Lille. We designed a website that gets straight to the point: the repairs on offer, the brands covered and quick access to contact details, so that a local search turns into a store visit.",
      },
      {
        title: 'Art direction that inspires trust',
        body: "We worked on Mobile House's visual identity: color palette, typography and visuals. The goal: project the image of a reliable, responsive repair shop, consistently from the website to social media.",
      },
      {
        title: 'Social media in the same style',
        body: "Kameo also took charge of Mobile House's social media, whose posts use its new visual identity.",
      },
    ],
    quote:
      '“Kameo perfectly captured the essence of our brand and turned it into a website that truly reflects who we are. The result exceeds our expectations.”',
    quoteAuthor: 'Management, Mobile House' + TRANSLATED,
  },
  'compagnie-des-autocars-lyonnais': {
    description: 'CAL: a complete online presence for a major player in coach transport.',
    client: 'Compagnie des Autocars Lyonnais',
    service: 'Website, Google My Business listing',
    duree: '14 days',
    suivi: 'Ongoing for a year and a half',
    secteur: 'Coach hire with driver',
    sections: [
      {
        title: 'A professional website that showcases the coach hire offer',
        body: "We developed a clear, well-structured website for the Compagnie des Autocars Lyonnais, highlighting all of its coach-with-driver hire services: school transport, business trips, transfers and excursions. The challenge was to give CAL a professional, reassuring image with a demanding clientele (school principals, corporate logistics managers, works councils) while making it as easy as possible to get in touch and request a quote.",
      },
      {
        title: 'An optimized Google My Business listing for local visibility',
        body: "Alongside the website, we manage the Compagnie des Autocars Lyonnais's Google My Business listing to maximize its visibility in local searches. Optimization of every section (description, categories, opening hours, photos), encouraging customer reviews, regular posts: the listing has become a direct acquisition channel, placing CAL at the top of the results for searches such as “transport autocar Lyon”, “location autocar Rhône” and “transfert scolaire Lyon”.",
      },
      {
        title: 'A coordinated digital strategy to generate quote requests',
        body: "By combining a conversion-focused website with an optimized Google My Business listing, we built a consistent digital ecosystem for CAL in which every touchpoint generates concrete business opportunities. Organic local search, strengthened by the length of the relationship and the regularity of posts, now positions the Compagnie des Autocars Lyonnais as a go-to player in passenger transport in the Lyon area.",
      },
    ],
    quote:
      '“Kameo turned our online presence into a real sales tool. We now receive quote requests directly from the website and through Google, which is a concrete, day-to-day gain.”',
    quoteAuthor: 'CAL management, Compagnie des Autocars Lyonnais' + TRANSLATED,
  },
  qunfil: {
    description: 'Qunfil: a visual identity and website for an exceptional textile art brand.',
    client: 'Qunfil',
    service: 'Art Direction, Website',
    duree: '14 days',
    secteur: 'Textile art',
    sections: [
      {
        title: 'A visual identity created from A to Z for an exceptional craft',
        body: "We designed the complete visual identity of Qunfil, a brand specializing in string art pieces made 100% in France. Logotype, color palette, typography, brand guidelines, print materials and signage: every element conveys the technical skill and unique character of these textile works, halfway between contemporary art and high-end interior decoration. A consistent, elegant and distinctive visual world, designed to appeal to art lovers and interior design specifiers alike.",
      },
      {
        title: 'A website that tells the story of local craftsmanship',
        body: "We structured the website to highlight Qunfil's craftsmanship and authenticity. Made 100% in France, threads stretched by hand on a frame: every piece is one of a kind, the result of precise technique and a gesture repeated hundreds of times. The site structure guides visitors from discovering the concept to the collections (portraits, landscapes, animals, architecture), by way of the brand's story, a journey designed to spark emotion and prompt them to get in touch.",
      },
      {
        title: 'A platform designed for conversion and customization',
        body: "Beyond its looks, the Qunfil website is a conversion tool: a clear presentation of the collections, a focus on custom pieces, an optimized photo gallery and calls to action designed for every step of the customer journey. Together, the visual identity and the website build an online presence able to turn a visitor's curiosity into an order for a one-of-a-kind piece. A project delivered on a tight schedule, with no compromise on quality.",
      },
    ],
    quote:
      '“Excellent work despite a very short imposed deadline! Constructive exchanges throughout the entire project. Very professional and recommended!”',
    quoteAuthor: 'Malcom Pereira, Founder & Manager' + TRANSLATED,
  },
  'villa-de-luxe-bonifacio': {
    description: 'Villa Luxe Bonifacio: a premium website for exceptional villas in Corsica.',
    client: 'Villa de Luxe Bonifacio',
    service: 'Website',
    duree: '14 days',
    secteur: 'Villa rentals in Corsica',
    sections: [
      {
        title: 'An elegant website that captures luxury and exclusivity',
        body: "We developed a high-end website for Villa Luxe Bonifacio, presenting its exceptional properties in the heart of the Gulf of Bonifacio, one of the most protected natural and archaeological sites in southern Corsica. The refined, minimalist design matches the villas' very premium positioning: carefully crafted photographic layouts, elegant typography and smooth navigation to immediately capture the attention of a demanding international clientele looking for an exceptional stay.",
      },
      {
        title: 'A detailed presentation of exclusive features',
        body: "The website organizes information around each villa's distinctive features: generous floor areas, unspoiled surroundings, architect design, infinity pools, panoramic views of the sea and the cliffs of Bonifacio. Each villa page details its amenities, photo gallery and availability, with particular attention to service guarantees (concierge, private transfers and a personalized welcome) so guests can book with complete confidence.",
      },
      {
        title: 'A platform designed for luxury rentals',
        body: "The Villa Luxe Bonifacio platform works as a true high-end booking tool: immersive property pages, a personalized inquiry form, a showcase of additional services (luxury vehicles, boat trips, local experiences) and a conversion path designed to reassure and convince an international premium clientele. Every detail, from the information architecture to the choice of typefaces, conveys a one-of-a-kind positioning for the Bonifacio destination.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  valeos: {
    description: 'Valeos: a custom website for the growth of affordable, eco-friendly energy solutions.',
    client: 'Valeos',
    service: 'Website, Logo',
    duree: '14 days',
    secteur: 'Energy solutions',
    sections: [
      {
        title: 'A design mockup created from scratch to stand out',
        body: "We developed a modern, clean website for Valeos, starting from a blank page. The design reflects the brand's positioning: reliability, clarity and innovation for homeowners and businesses looking to cut their energy bills with solar power. Every design choice (palette, typography, layout) reinforces the credibility and approachability Valeos wanted to project to its prospects.",
      },
      {
        title: 'A structured website that guides and reassures prospects',
        body: "The website organizes Valeos's complete offer: solar panels, heat pumps and EV charging stations, presenting each solar installation solution. Each category comes with its benefits in figures (savings achieved, available subsidies, return on investment) and the key information needed to convince an undecided prospect. A trust-building path based on technical, commercial and environmental reassurance, which naturally leads to a quote or information request.",
      },
      {
        title: 'A platform that conveys both economic and environmental commitment',
        body: "Beyond its design, the Valeos website is a tool for persuasion: it brings together the economic benefits (lower bills, government subsidies, reduced VAT) and the environmental benefits (smaller carbon footprint, energy independence) to position Valeos as a long-term partner, not just an installer. The long-term value of each installation is highlighted at every step to encourage visitors to get in touch.",
      },
    ],
    quote:
      '“A very professional team for building a quality website. The team is very well organized and attentive, I highly recommend their services.”',
    quoteAuthor: 'Benjamin, Founder & Manager' + TRANSLATED,
  },
  casajaia: {
    description: 'Casa Jaïa: a complete online store for home goods and the art of entertaining.',
    client: 'CasaJaia',
    service: 'Website',
    duree: '1 month',
    secteur: 'Home and lifestyle',
    sections: [
      {
        title: 'An elegant e-commerce platform for premium lifestyle products',
        body: "We developed a custom e-commerce website for Casa Jaïa, an online store offering a selection of home products: tableware, wooden cutlery, table linen and accessories. The clean, sophisticated design showcases the collections with clear, well-structured navigation. It includes the essential features of a modern online store: catalog management, product filters, cart and secure PayPal payment, plus a loyalty program to inspire trust.",
      },
      {
        title: 'Advanced features to optimize the customer experience',
        body: "The website includes all the tools online shoppers expect: customer reviews, secure online payment, account management, cart and delivery. The interface also offers a personalized gift-wrapping service and direct communication through the trends blog and the newsletter. Together, these features create a polished shopping experience and encourage orders from new customers.",
      },
      {
        title: 'A store that showcases a curated, on-trend selection',
        body: "Beyond the technical side, the website communicates Casa Jaïa's positioning: a French brand with its own carefully chosen artisanal collection, alongside the best tableware and decor collections. Detailed product pages, blog news and brand pages create a consistent world that helps customers elevate their homes and tables, offering quality, aesthetics and truly personalized service.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  'axistone-capital': {
    description:
      'Axistone Capital: a professional website for a real estate investment fund with an innovative, technology-driven approach.',
    client: 'Axistone Capital',
    service: 'Website',
    duree: '14 days',
    secteur: 'Real estate investment',
    sections: [
      {
        title: 'A sober, elegant website that inspires institutional trust',
        body: "We developed a professional, understated website for Axistone Capital, an investment fund specializing in real estate. The challenge was to build immediate visual credibility with financial partners and institutional investors. Every design decision (a dark, sober palette, rigorous typography, a structured layout) conveys seriousness, expertise and ambition, while setting the fund apart from institutional players in logistics and commercial buildings of up to 15,000.",
      },
      {
        title: 'A clear presentation of an innovative, technology-driven approach',
        body: "The website communicates Axistone Capital's distinctive positioning: combining real estate expertise with technological know-how to generate above-market returns. Online access to a proprietary management platform, live dashboards, dynamic reporting: Axistone's technology tools are presented as a decisive competitive advantage. Precise figures and information help build trust and speed up decision-making.",
      },
      {
        title: 'A platform aimed at two distinct audiences',
        body: "The website speaks to two different profiles at once: institutional investors looking for opportunities in commercial real estate, and high-net-worth individuals who want to diversify their assets. We designed a long-term strategic structure: the website conveys a clear ambition and a data- and algorithm-driven edge, positioning Axistone Capital as a leading partner for every kind of real estate client.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  'paris-production-services': {
    description:
      'Paris Production Services: a complete website for a company specializing in film and video production services in France.',
    client: 'Paris Production Services',
    service: 'Website',
    duree: '14 days',
    secteur: 'Film and video production',
    sections: [
      {
        title: 'Positioning a leading player in the French film and video industry',
        body: "We designed a professional, immersive website for Paris Production Services, a company specializing in supporting film shoots in France. The challenge was to reflect the team's expertise and versatility to an international clientele (directors, producers, TV channels) looking for a reliable local partner. Every design choice conveys reliability, responsiveness and on-the-ground know-how: bold typography, a dynamic layout, immersive visuals.",
      },
      {
        title: 'A clear service offering, structured to convert',
        body: "The services page details every service offered (fixer, equipment rental, logistics management, set coordination) with a structure designed so that every visitor quickly finds what they need. The projects section highlights the team's track record: well-known productions that lend credibility to the offer and reassure new productions before the first contact.",
      },
      {
        title: 'Carefully selected filming locations across France',
        body: "The filming locations section is a major differentiator for the website: it presents a visual catalog of locations available in Paris and across France, with technical sheets and availability. This catalog strengthens Paris Production Services' overall value proposition and positions the company as a partner able to cover all of a production's needs, from location scouting to the last day of shooting.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  ohvale: {
    description: 'Ohvale France: the official website of the official distributor of Italian racing mini-bikes in France.',
    client: 'Ohvale',
    service: 'Website',
    duree: '14 days',
    secteur: 'Racing mini-bikes',
    sections: [
      {
        title: 'A dynamic website that showcases the world of youth racing',
        body: "We developed a website for Ohvale France, the official distributor of Italian Ohvale mini-bikes in France. The website is as much an information platform about racing and the championship as it is a digital showcase for young riders aged 4 to 14. The design captures the energy and adrenaline of racing, while helping the parents and coaches of these riders understand this world so they can help them get started.",
      },
      {
        title: 'An information platform for the MiniGP World Series',
        body: "The website organizes information around the MiniGP France championship, under the banner of the MiniGP World Series organized and promoted by Ohvale. The platform covers the path into MiniGP for young French riders (rules, categories, race calendar) as well as the list of distributors, the latest championship news and detailed pages for the available models, to guide every family toward the right choice.",
      },
      {
        title: 'A sales tool connected to the dealer network',
        body: "The platform is designed to connect mini-bikes and racing with Ohvale's international network of official dealers. The website offers a dedicated section for distributors in France, contact points and available accessories, combining enjoyment, skills development and support in the sport. A digital tool designed to simplify the buying journey and build loyalty within a community of young riders and passionate families.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  wineguide: {
    description: "Wine Guide Provence: an elegant website for tailor-made wine experiences in Provence and on the French Riviera.",
    client: 'WineGuide',
    service: 'Website',
    duree: '14 days',
    secteur: 'Wine tourism in Provence',
    sections: [
      {
        title: 'A refined website that captures the art of Provençal wine',
        body: "We developed an elegant website for Wine Guide, a specialist in wine experiences in Provence and on the French Riviera. The clean, sophisticated design reflects the service's premium positioning, with carefully crafted photography of the vineyards, estates and tasting experiences. The editorial palette highlights the authenticity of the terroir, the family spirit of the estates and the Provençal art of living.",
      },
      {
        title: 'A clear presentation of services for different audiences',
        body: "The website organizes the offer into several formats suited to different expectations: van tours with visits to selected estates, public or private tastings, and custom events for businesses. A Wine & Spirit certified guide (WSET3), the founder positions Wine Guide as a flexible option for individuals, groups of friends, tourists and professionals, with clearly detailed prices and formats to make booking easy.",
      },
      {
        title: 'A personal approach built on the founder’s expertise',
        body: "The website puts a human face forward with Camille, the founder, and her personal commitment to wine, sharing her passion with every kind of visitor. Her introduction comes with detailed biographical information, a WSET3 certification highlighted as a mark of seriousness, and contextual content illustrating her expertise: food and wine pairings, a selection of little-known estates, pairings with sensory experiences and a strong commitment to responsible terroirs.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  'agence-marnat': {
    description: 'Marnat: a professional website for a full-service communications agency.',
    client: 'Agence Marnat',
    service: 'Website',
    duree: '14 days',
    secteur: 'Communications agency',
    sections: [
      {
        title: 'An elegant website that showcases 30 years of expertise',
        body: "We designed a clear, elegant platform for Marnat, a communications agency founded in 1994 and known for its cross-disciplinary expertise in strategic consulting, digital marketing, web development, video and content writing. The website captures the professionalism of its teams and conveys its custom approach, rooted in long-term client relationships, to reflect its ability to support print and digital projects alike.",
      },
      {
        title: 'A clear presentation of a complete range of services',
        body: "The website organizes Marnat's expertise around its five pillars: digital marketing, brand strategy, graphic design and visual identity, communication materials, content writing and media relations. This modular presentation highlights the agency's ability to handle an entire communication project, from print to digital, and to combine services according to each client's needs.",
      },
      {
        title: 'A platform that conveys professionalism and adaptability',
        body: "The website organizes all the information relevant to each type of client (small businesses, mid-sized companies, large accounts), from strategic consulting to operational execution. Key references, the agency's values and the team presentation reinforce credibility and trust. A platform designed to turn every visit into a concrete, lasting business opportunity.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  'imperatrice-developpement': {
    description: 'Impératrice Développement: a professional website for economic intelligence.',
    client: 'Impératrice développement',
    service: 'Website',
    duree: '14 days',
    secteur: 'Economic intelligence consulting and training',
    sections: [
      {
        title: 'A sober website that reflects expertise in economic intelligence',
        body: "We developed a sober, professional website for Impératrice Développement, an organization specializing in training in economic intelligence and business development. The website highlights the organization's expertise in a strategic context while making it easy for prospects (executives and SMEs) to get in touch directly. This sober, confident approach builds credibility with a demanding corporate clientele.",
      },
      {
        title: 'A platform focused on generating qualified B2B leads',
        body: "The website is structured to turn qualified visitors (executives, managers and decision-makers) into active prospects. The services page details all the training courses offered in economic intelligence, strategic monitoring and leadership. Simplified navigation and clear calls to action let companies quickly identify the courses suited to their challenges and start the conversation directly.",
      },
      {
        title: 'A digital showcase for a strategic training provider',
        body: "The platform positions Impératrice Développement as a trusted partner for companies looking to build their skills in economic intelligence: competitive monitoring, strategic analysis and decision-making. The discretion and seriousness specific to this field are at the heart of every editorial decision, in order to build a lasting relationship of trust with the executives and companies it supports.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  'sed-paris': {
    description: 'SED Manutention: a technical e-commerce platform serving professionals.',
    client: 'SED',
    service: 'Website',
    duree: '1 month',
    secteur: 'Material handling equipment',
    sections: [
      {
        title: 'A robust e-commerce website for a complex industrial catalog',
        body: "We developed a technical e-commerce platform able to present a vast catalog of specialized material handling and lifting products: pallets, clamps, trucks, storage and heavy handling equipment. The website intelligently organizes hundreds of product references with their technical specifications, detailed product pages and downloadable documentation, for a smooth buying experience suited to the needs of industrial and construction professionals.",
      },
      {
        title: 'A structure designed for product search and B2B conversion',
        body: "The website includes advanced features that help business customers quickly find the right equipment for their needs: technical filters by category and use, product pages with precise specifications and high-definition visuals, an online quote system and order management. This approach provides reassurance, reduces friction and optimizes the buying journey for a demanding industrial clientele.",
      },
      {
        title: 'A digital showcase for 70 years of material handling expertise',
        body: "Beyond the catalog, the website highlights the history and expertise of SED, a leading player in material handling for several decades. The presentation of the team, certifications and partner brands builds credibility with a professional clientele that expects reliable service, personalized support and high-quality products, from the first quote to after-sales service.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
  ecompetences: {
    description: 'E-Competences Formations: a professional website for a Qualiopi-certified training provider.',
    client: 'E-competences',
    service: 'Website',
    duree: '14 days',
    secteur: 'Professional training',
    sections: [
      {
        title: 'A clear website that inspires trust and credibility',
        body: "We designed a professional website for E-Competences, a training provider specializing in office software, graphic design and professional French. The clean, structured design reflects the organization's serious positioning and Qualiopi certification, while showcasing its flagship courses: Excel, Word, PowerPoint, Photoshop, Français actif. This visual approach reassures prospective learners and training managers and makes their decision easier.",
      },
      {
        title: 'A structure designed for lead generation',
        body: "The website is structured to turn visitors into qualified prospects: the value of the courses for the job market, an accessible, well-organized catalog, client testimonials. Information about Qualiopi certification and CPF (French personal training account) funding is highlighted to remove obstacles to enrollment. Every section naturally guides users toward getting in touch and converting.",
      },
      {
        title: 'A user journey optimized to showcase expertise',
        body: "We designed a smooth browsing experience that highlights the value of each course and lets visitors discover them naturally. The accessible presentation (prerequisites, duration, syllabus, funding options), combined with testimonials and the Qualiopi certification featured throughout the journey, builds trust and makes it easier to convert into an enrollment or a contact request.",
      },
    ],
    quote: '',
    quoteAuthor: '',
  },
};

function translate(r: Realisation): Realisation {
  const t = EN[r.slug];
  if (!t) throw new Error(`Missing English translation for portfolio project "${r.slug}"`);
  const out: Realisation = {
    ...r,
    description: t.description,
    client: t.client,
    service: t.service,
    duree: t.duree,
    sections: r.sections.map((s, i) => ({ ...s, title: t.sections[i]?.title ?? s.title, body: t.sections[i]?.body ?? s.body })),
    quote: t.quote,
    quoteAuthor: t.quoteAuthor,
  };
  if (r.suivi) out.suivi = t.suivi ?? r.suivi;
  if (r.secteur) out.secteur = t.secteur ?? r.secteur;
  if (r.refonte) out.refonte = t.refonte ?? r.refonte;
  if (r.resultats) out.resultats = t.resultats ?? r.resultats;
  if (r.periodeResultats) out.periodeResultats = t.periodeResultats ?? r.periodeResultats;
  if (r.sourceResultats) out.sourceResultats = t.sourceResultats ?? r.sourceResultats;
  if (r.preuveResultats) out.preuveResultats = { ...r.preuveResultats, legende: t.preuveLegende ?? r.preuveResultats.legende };
  return out;
}

export const REALISATIONS: Realisation[] = REALISATIONS_FR.map(translate);

export const getRealisation = (slug: string) => REALISATIONS.find((r) => r.slug === slug);

/* Display labels for the services listed in `service` (English values written above). */
const PRESTATIONS: Record<string, string> = {
  'art direction': 'art direction',
  website: 'website',
  'social media': 'social media',
  pr: 'press relations',
  'press relations': 'press relations',
  'google my business listing': 'Google My Business listing',
  'photo shoot': 'photo shoot',
  advertising: 'advertising',
  logo: 'logo',
};

/** Services delivered by Kameo, spelled out (“Art Direction, Website, PR” → Art direction, Website, Press relations). */
export function prestations(r: Realisation): string[] {
  return r.service
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const label = PRESTATIONS[s.toLowerCase()] ?? s;
      return label.charAt(0).toUpperCase() + label.slice(1);
    });
}

/** WordPress build: Elementor Pro or custom-coded theme (undefined outside WordPress). Same values as the French module;
    use `technologyLabel()` to display them. */
export function constructionWordPress(r: Realisation): 'Elementor Pro' | 'Thème codé sur mesure' | undefined {
  if (!r.technologies?.includes('WordPress')) return undefined;
  if (r.technologies.includes('Elementor Pro')) return 'Elementor Pro';
  if (r.technologies.includes('Thème codé sur mesure')) return 'Thème codé sur mesure';
  return undefined;
}

/** English label of a technology (the `Technologie` values are shared with the French module). */
export function technologyLabel(t: Technologie): string {
  return t === 'Thème codé sur mesure' ? 'Custom-coded theme' : t;
}

/** Projects built with WordPress (/en/portfolio/wordpress/). */
export const REALISATIONS_WORDPRESS = REALISATIONS.filter((r) => r.technologies?.includes('WordPress'));
export const NB_WOOCOMMERCE = REALISATIONS_WORDPRESS.filter((r) => r.technologies?.includes('WooCommerce')).length;
