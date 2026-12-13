export type PageRoute = '/' | '/services' | '/residential-commercial' | '/work-contact';

export interface ServiceAreaInfo {
  slug: string;
  name: string;
  regionLabel: string;
  summary: string;
  focus: string;
}

export interface EditorialMediaItem {
  id: string;
  src: string;
  title: string;
  category: string;
  alt: string;
  caption: string;
  aspect: '16/9' | '4/3' | '1/1';
}

export const BRAND = {
  legalName: 'TIMBERWOLF PLUMBING LTD.',
  shortName: 'TIMBERWOLF PLUMBING',
  instagramHandle: '@timberwolfplumbing',
  instagramUrl: 'https://www.instagram.com/timberwolfplumbing/',
  designation: 'RSE 306A',
  designationFull: 'Red Seal Endorsed (RSE) · Ontario Plumber 306A',
  designationNote:
    'In Ontario, 306A is the compulsory certified provincial trade code for Plumbers regulated by Skilled Trades Ontario. RSE signifies the interprovincial Red Seal Endorsement.',
  wolfLogoSrc: '/src/assets/images/timberwolf_wolf_logo_1797150232991.jpg',
  heroImageSrc: '/src/assets/images/hero_plumbing_precision_1797150234164.jpg',
  residentialImageSrc: '/src/assets/images/residential_luxury_bath_1797150234320.jpg',
  commercialImageSrc: '/src/assets/images/commercial_hydronic_plant_1797150235523.jpg',
  toolsImageSrc: '/src/assets/images/plumbing_tools_craft_1797150235231.jpg',
  roughInImageSrc: '/src/assets/images/kitchen_copper_roughin_1797150235384.jpg',
} as const;

export const SERVICE_AREAS: ServiceAreaInfo[] = [
  {
    slug: 'halton-region',
    name: 'Halton Region',
    regionLabel: 'Regional Coverage',
    summary:
      'Full-scope residential and commercial plumbing service across Halton municipalities, built to Ontario Building Code standards.',
    focus: 'Residential renovations, custom rough-ins & mechanical systems',
  },
  {
    slug: 'burlington',
    name: 'Burlington',
    regionLabel: 'Lakeshore to Escarpment',
    summary:
      'Precision residential upgrades, water distribution piping, drainage work, and commercial mechanical plumbing throughout Burlington.',
    focus: 'Fixture retrofits, copper/PEX repipes & commercial service',
  },
  {
    slug: 'oakville',
    name: 'Oakville',
    regionLabel: 'Custom Homes & Estates',
    summary:
      'Architectural bathroom and kitchen rough-ins, hydronic mechanical rooms, and clean finish plumbing for Oakville homeowners and builders.',
    focus: 'Architectural wet-walls, custom baths & potable manifolds',
  },
  {
    slug: 'milton',
    name: 'Milton',
    regionLabel: 'Growing Residential & Commercial',
    summary:
      'Code-compliant plumbing installations, basement rough-ins, and dependable service repairs across Milton neighbourhoods and commercial sites.',
    focus: 'New installations, DWV drainage & pressure-tested systems',
  },
  {
    slug: 'hamilton',
    name: 'Hamilton',
    regionLabel: 'Greater Hamilton',
    summary:
      'Experienced diagnostics, drain and vent upgrades, and rugged commercial and residential pipework across Hamilton.',
    focus: 'System upgrades, diagnostics & commercial pipework',
  },
  {
    slug: 'ancaster',
    name: 'Ancaster',
    regionLabel: 'Ancaster & Escarpment',
    summary:
      'High-craft residential plumbing, water system improvements, and precision fixture installations tailored to Ancaster properties.',
    focus: 'Custom kitchens, spa bathrooms & main water distribution',
  },
];

export const CONCEPTUAL_MEDIA_GALLERY: EditorialMediaItem[] = [
  {
    id: 'manifold-wall',
    src: BRAND.heroImageSrc,
    title: 'Copper Header & Valving Architecture',
    category: 'Conceptual Trade Visual · Pipework',
    alt: 'Precision copper plumbing manifold wall with brass isolation valves and pressure gauges on dark concrete',
    caption:
      'Supporting trade visual illustrating parallel copper manifolds, brass ball valves, and pressure-tested mechanical layout.',
    aspect: '16/9',
  },
  {
    id: 'oakville-bath',
    src: BRAND.residentialImageSrc,
    title: 'Architectural Bathroom Finish',
    category: 'Conceptual Trade Visual · Residential',
    alt: 'Contemporary Canadian bathroom featuring freestanding stone tub and matte wall-mounted plumbing fixtures',
    caption:
      'Supporting visual showcasing clean architectural fixture placement, concealed wall valves, and balanced water delivery.',
    aspect: '16/9',
  },
  {
    id: 'commercial-plant',
    src: BRAND.commercialImageSrc,
    title: 'Commercial Hydronic & Pump Plant',
    category: 'Conceptual Trade Visual · Commercial',
    alt: 'Commercial mechanical room with insulated copper piping headers and circulation pumps',
    caption:
      'Supporting commercial mechanical visual depicting insulated distribution headers, pumps, and code-labelled piping.',
    aspect: '16/9',
  },
  {
    id: 'kitchen-roughin',
    src: BRAND.roughInImageSrc,
    title: 'Framing Rough-In & PEX-A Distribution',
    category: 'Conceptual Trade Visual · Rough-In',
    alt: 'Residential kitchen rough-in with copper stub-outs, brass shutoffs, and PEX-A piping in timber framing',
    caption:
      'Supporting rough-in visual highlighting plumb copper stub-outs, brass shutoff valving, and clean DWV trap geometry.',
    aspect: '4/3',
  },
  {
    id: 'tools-bench',
    src: BRAND.toolsImageSrc,
    title: 'Precision Press & Diagnostic Tooling',
    category: 'Conceptual Trade Visual · Equipment',
    alt: 'Plumbing trade tools including brass press fittings, manifold gauges, pipe wrench, and copper tubing cutter',
    caption:
      'Supporting trade equipment visual featuring calibrated pressure gauges, brass press fittings, and precision tubing cutters.',
    aspect: '4/3',
  },
];

export const SERVICE_ITEMS = [
  {
    index: '01',
    title: 'Residential Plumbing Installations & Custom Rough-Ins',
    scope: 'Custom homes, additions, basements & renovations',
    description:
      'Complete potable water supply, Drain-Waste-Vent (DWV) framing rough-ins, and finish fixture installation built to Ontario Building Code specifications.',
    highlights: [
      'Copper & PEX-A water distribution manifolds',
      'Basement bathroom and laundry rough-ins',
      'Pressure-tested supply lines before drywall',
    ],
  },
  {
    index: '02',
    title: 'Commercial Plumbing & Mechanical Pipework',
    scope: 'Commercial tenant fit-outs & mechanical rooms',
    description:
      'Disciplined commercial piping runs, isolation valving, domestic hot water distribution, and code-compliant mechanical room installations.',
    highlights: [
      'Copper, stainless & commercial DWV assemblies',
      'Isolation ball valves & service header layouts',
      'Clean, accessible mechanical labelling and routing',
    ],
  },
  {
    index: '03',
    title: 'Kitchen & Architectural Bathroom Plumbing',
    scope: 'Trim-out, concealed valves & luxury fixtures',
    description:
      'Precision rough-in placement and final trim installation for wall-mounted faucets, thermostatic shower valves, freestanding tubs, and kitchen islands.',
    highlights: [
      'Thermostatic & pressure-balanced shower systems',
      'Kitchen island venting, pot fillers & filtration lines',
      'Accurate stub-out alignment for stone and millwork',
    ],
  },
  {
    index: '04',
    title: 'Drainage, Waste & Vent (DWV) Infrastructure',
    scope: 'Sanitary stacks, venting & trap assemblies',
    description:
      'Correctly sloped drainage lines, stack replacements, and venting geometry engineered for quiet flow and long-term reliability.',
    highlights: [
      'ABS & cast-iron stack upgrades and replacements',
      'Proper grade verification & cleanout access',
      'Code-compliant wet venting and trap arm sizing',
    ],
  },
  {
    index: '05',
    title: 'Water Systems, Heaters & Hydronic Support',
    scope: 'Domestic hot water & circulation loops',
    description:
      'Installation and service of domestic water heaters, expansion tanks, recirculation loops, and clean water filtration infrastructure.',
    highlights: [
      'Tankless & storage water heater connections',
      'Thermal expansion & pressure regulation',
      'Main shut-off valve upgrades & backwater protection',
    ],
  },
  {
    index: '06',
    title: 'Targeted Plumbing Repairs & Diagnostics',
    scope: 'Leaks, valve failures & pipe remediation',
    description:
      'Methodical fault isolation and permanent mechanical repair—replacing worn compression stops, corroded copper sections, and leaking fixtures cleanly.',
    highlights: [
      'Quarter-turn brass shut-off valve replacements',
      'Copper pinhole & joint remediation',
      'Fixture cartridge, trap & seal restoration',
    ],
  },
];

export const ROUTE_META: Record<
  PageRoute,
  { title: string; description: string }
> = {
  '/': {
    title: 'Timberwolf Plumbing Ltd. | Halton Region Plumber (RSE 306A)',
    description:
      'Built on trust, powered by precision. Professional residential and commercial plumbing (RSE 306A) serving Halton Region, Burlington, Oakville, Milton, Hamilton, and Ancaster.',
  },
  '/services': {
    title: 'Plumbing Services | Timberwolf Plumbing Ltd. Halton Region',
    description:
      'Residential rough-ins, commercial pipework, DWV drainage, architectural bathrooms, and water systems in Burlington, Oakville, Milton, Hamilton & Ancaster.',
  },
  '/residential-commercial': {
    title: 'Residential & Commercial Plumbing | Timberwolf Plumbing Ltd.',
    description:
      'Dedicated residential plumbing for homeowners and mechanical piping solutions for commercial spaces across Halton Region and Greater Hamilton.',
  },
  '/work-contact': {
    title: 'Our Work, Credentials & Quote Request | Timberwolf Plumbing Ltd.',
    description:
      'Explore conceptual trade showcases, verify RSE 306A credentials, connect on @timberwolfplumbing, or submit your Halton Region plumbing enquiry.',
  },
};
