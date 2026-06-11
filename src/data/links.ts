/* ============================================================================
   Trive Dev — link data
   Single source of truth for the cards on the trivedev.uk landing page.
   Grouped by brand. To add a new site, drop a SiteLink into the matching
   group's `links` array (or start a new group/brand entirely).

   - Set `status: 'coming-soon'` and omit `url` for a brand/site that doesn't
     have anything live yet — it will render as a non-clickable placeholder
     card so it's easy to wire up later.
   ========================================================================== */

export type LinkStatus = 'live' | 'building' | 'coming-soon';

export interface SiteLink {
  slug: string;
  title: string;
  description: string;
  /** Omit (or leave undefined) for sites that aren't live yet. */
  url?: string;
  status: LinkStatus;
}

export interface LinkGroup {
  slug: string;
  name: string;
  description: string;
  links: SiteLink[];
}

export const LINK_GROUPS: LinkGroup[] = [
  {
    slug: 'trive-dev',
    name: 'Trive Dev',
    description: 'Apps and tools, designed and built end to end.',
    links: [
      {
        slug: 'portfolio',
        title: 'Portfolio',
        description: 'Projects, skills and the story behind Trive Dev.',
        url: 'https://portfolio.trivedev.uk',
        status: 'live',
      },
      {
        slug: 'zwift-tool',
        title: 'Zwift Tool',
        description: 'A modern workout editor for Zwift with reusable blocks and bulk-replace.',
        url: 'https://zwifttool.trivedev.uk',
        status: 'live',
      },
    ],
  },
  {
    slug: 'trive-services',
    name: 'Trive Services',
    description: 'A booking platform for mobile service operators.',
    links: [
      {
        slug: 'trive-services',
        title: 'Trive Services',
        description: 'Mobile aquarium care and bike servicing, booked online.',
        url: 'https://triveservices.uk',
        status: 'building',
      },
      {
        slug: 'trive-aqua',
        title: 'Trive Aqua',
        description: 'Mobile aquarium maintenance, booked online.',
        url: 'https://aqua.triveservices.uk',
        status: 'building',
      },
      {
        slug: 'trive-cycles',
        title: 'Trive Cycles',
        description: 'Mobile bike servicing, booked online.',
        url: 'https://cycles.triveservices.uk',
        status: 'building',
      },
    ],
  },

  // Future brands go here, e.g.:
  // {
  //   slug: 'trive-group',
  //   name: 'Trive Group',
  //   description: 'The group behind every Trive brand.',
  //   links: [
  //     { slug: 'trive-group', title: 'Trive Group', description: '...', status: 'coming-soon' },
  //   ],
  // },
  // {
  //   slug: 'trive-media',
  //   name: 'Trive Media',
  //   description: '...',
  //   links: [
  //     { slug: 'trive-media', title: 'Trive Media', description: '...', status: 'coming-soon' },
  //   ],
  // },
];

/** Profile / off-brand links, shown in a small "Elsewhere" section. */
export const ELSEWHERE_LINKS: SiteLink[] = [
  {
    slug: 'github',
    title: 'GitHub',
    description: 'Source code and open-source projects.',
    url: 'https://github.com/Ryan-Atkinson87',
    status: 'live',
  },
  {
    slug: 'linkedin',
    title: 'LinkedIn',
    description: 'LinkedIn profile.',
    url: 'https://www.linkedin.com/in/ryan-atkinson-804a5b1a8',
    status: 'live',
  },
];
