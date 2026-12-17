/**
 * Notes pinned to the Kopi Sorean designs (Doop frames j6_4oslygX / fvdcNSNWT6 / ceqrmtHoe0).
 * Positions are measured on the exported design at the desktop scale (624 px wide); the view turns
 * them into fractions of the slice they belong to, so a note stays level with the part it explains
 * whatever width the design is shown at.
 */

export interface Note {
  /** "1", "01" ... as the design prints it in the label. */
  n: string;
  /** Small mono label without the number ("Colour"). */
  label: string;
  title: string;
  text: string;
  side: 'left' | 'right';
  /** Top of the note on the design, in design px (desktop scale), counted from the top of its image. */
  y: number;
}

/** Fig. 1: the first screen, crop 624 x 412. `marker` is the badge centre as a fraction of the crop. */
export const firstScreen = {
  width: 624,
  height: 412,
  notes: [
    {
      n: '1',
      label: 'Colour',
      title: 'One colour per job',
      text: 'Red sells, blue informs, white gives the cup room. The buttons follow the same rule on every screen.',
      side: 'left',
      y: 111,
      marker: { x: 0.0449, y: 0.2864 },
    },
    {
      n: '2',
      label: 'Character',
      title: 'A mascot that works',
      text: 'The cup points at the next step and waves partners in.',
      side: 'left',
      y: 321,
      marker: { x: 0.4199, y: 0.796 },
    },
    {
      n: '3',
      label: 'Price',
      title: 'A price before any scroll',
      text: 'Today’s drink sits beside the headline.',
      side: 'right',
      y: 111,
      marker: { x: 0.947, y: 0.2864 },
    },
    {
      n: '4',
      label: 'Hours',
      title: 'Hours as a headline',
      text: 'For a stall with one daily shift, when to come matters as much as what to order.',
      side: 'right',
      y: 291,
      marker: { x: 0.9583, y: 0.7233 },
    },
  ] satisfies (Note & { marker: { x: number; y: number } })[],
};

/** Fig. 2: the full desktop page (624 x 3575 at desktop scale), cut in three slices. */
export const desktopPage = {
  width: 624,
  height: 3575,
  /** Slice heights at desktop scale; they add up to `height`. */
  parts: [1248, 1248, 1079],
  /** Tablet shows the same design 456 px wide. */
  tablet: { height: 2613, parts: [912, 912, 789] },
  partTitles: ['Part 1 / 3 · notes 01–04', 'Part 2 / 3 · notes 05–07', 'Part 3 / 3 · notes 08–10'],
  notes: [
    {
      n: '01',
      label: 'Hero',
      title: 'Today’s drink and hours',
      text: 'A passer-by gets the drink, its price and the opening hours on the first screen.',
      side: 'left',
      y: 90,
      yTablet: 89,
    },
    {
      n: '02',
      label: 'Brand',
      title: 'The brand in one sentence',
      text: '“Satu gelas. Satu merek. Sore yang santai.” The mascot stands beside it on its own red card.',
      side: 'right',
      y: 500,
      yTablet: 389,
    },
    {
      n: '03',
      label: 'Promise',
      title: 'Three reasons to join',
      text: 'A ready-made brand, a cup that travels and afternoon-only hours share one blue tray.',
      side: 'left',
      y: 790,
      yTablet: 601,
    },
    {
      n: '04',
      label: 'Menu',
      title: 'Favourites by category',
      text: 'Eight of about fifty items, each with its price and an order button.',
      side: 'right',
      y: 1030,
      yTablet: 776,
    },
    {
      n: '05',
      label: 'Partners',
      title: 'Two ways to join',
      text: 'Pink for partners who make food, navy for operators who have a spot. Three steps each.',
      side: 'left',
      y: 1590,
      yTablet: 1185,
    },
    {
      n: '06',
      label: 'Outlet kit',
      title: 'What you get to open',
      text: 'Tent, sign, apron, cap and table banner, shown as real objects.',
      side: 'right',
      y: 2020,
      yTablet: 1499,
    },
    {
      n: '07',
      label: 'Offer',
      title: 'An afternoon bundle',
      text: 'Two milk coffees and one toast for Rp39.000, drawn like a standing sign at the stall.',
      side: 'left',
      y: 2440,
      yTablet: 1806,
    },
    {
      n: '08',
      label: 'Branches',
      title: 'Find a tent nearby',
      text: 'Numbered pins match the list, and each branch has its hours and WhatsApp.',
      side: 'right',
      y: 2710,
      yTablet: 2004,
    },
    {
      n: '09',
      label: 'Questions',
      title: 'Doubts answered first',
      text: 'Four short answers, with a WhatsApp button for anything else.',
      side: 'left',
      y: 3060,
      yTablet: 2260,
    },
    {
      n: '10',
      label: 'Footer',
      title: 'A sign-off you remember',
      text: 'The mascots sit on the oversized name, under “Santai dulu, ngopi kemudian.”',
      side: 'right',
      y: 3340,
      yTablet: 2464,
    },
  ] satisfies (Note & { yTablet: number })[],
};

/** Fig. 3: the mobile page in two screens. `f` is the note's top as a fraction of the screen. */
export interface PhoneNote {
  n: string;
  label: string;
  title: string;
  text: string;
  f: number;
}

export const mobilePage = {
  /** Desktop phone height (image 3774 + 2 x 6 px border) the fractions were measured on. */
  height: 3786,
  left: [
    {
      n: '1',
      label: 'First screen',
      title: 'One column, same question',
      text: 'The links fold into one menu button. The headline, buttons and mascot stay.',
      f: 280 / 3786,
    },
    {
      n: '2',
      label: 'Drink and hours',
      title: 'Two full-width cards',
      text: 'The drink card and the hours drop under the hero, one after the other.',
      f: 710 / 3786,
    },
    {
      n: '3',
      label: 'Promise',
      title: 'Cards stack',
      text: 'The three reasons sit one under the other, so nothing has to shrink.',
      f: 1660 / 3786,
    },
    {
      n: '4',
      label: 'Menu',
      title: 'A grid becomes a list',
      text: 'Photo on the left, price and Pesan on the right: eight items in one thumb scroll.',
      f: 2600 / 3786,
    },
    {
      n: '5',
      label: 'Partners',
      title: 'One path at a time',
      text: 'Mitra comes first, Operator follows. Each keeps its own colour.',
      f: 3440 / 3786,
    },
  ] satisfies PhoneNote[],
  right: [
    {
      n: '6',
      label: 'Action',
      title: 'A button per path',
      text: 'Each path ends with its own large button, easy to tap with a thumb.',
      f: 522 / 3786,
    },
    {
      n: '7',
      label: 'Outlet kit',
      title: 'A tight grid',
      text: 'The tent leads. Sign, apron, cap and banner form a two by two.',
      f: 1095 / 3786,
    },
    {
      n: '8',
      label: 'Offer',
      title: 'The offer stands alone',
      text: 'Price first, then the standing sign below it on the same red.',
      f: 1560 / 3786,
    },
    {
      n: '9',
      label: 'Branches',
      title: 'Map, then list',
      text: 'The map stays on top and each card repeats its pin number.',
      f: 2160 / 3786,
    },
    {
      n: '10',
      label: 'Questions',
      title: 'Answers open in place',
      text: 'One tap opens an answer, with WhatsApp just above the list.',
      f: 2945 / 3786,
    },
  ] satisfies PhoneNote[],
};
