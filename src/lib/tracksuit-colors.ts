// Colorways of the SCORPIONX tracksuit (zip-up hoodie + track pants).
// Each color is its own product ID so stock, cart, orders and bundle pricing
// work per color without any schema change.

export type TracksuitColorKey = 'black' | 'brown' | 'grey' | 'burgundy';

export interface TracksuitColor {
  key: TracksuitColorKey;
  label: string;
  swatch: string;
  hoodieId: string;
  pantsId: string;
  hoodieImages: string[];
  pantsImages: string[];
  ensembleImages: string[];
}

// Full-body lookbook (ensemble page) and the same photos cropped to just the hoodie / just the pants
const lookbook = (key: TracksuitColorKey) => [1, 2, 3].map((n) => `/tracksuit/${key}-${n}.jpg`);
const hoodieCrops = (key: TracksuitColorKey) => [1, 2, 3].map((n) => `/tracksuit/${key}-hoodie-face-${n}.jpg`);
const pantsCrops = (key: TracksuitColorKey) => [1, 2, 3].map((n) => `/tracksuit/${key}-pants-${n}.jpg`);

export const TRACKSUIT_COLORS: TracksuitColor[] = [
  {
    key: 'black',
    label: 'Black',
    swatch: '#111111',
    hoodieId: 'zipup-hoodie-black',
    pantsId: 'track-pants-black',
    hoodieImages: ['/bk2.jpeg', '/bk3.jpeg', '/bk4.jpeg', '/bk1.jpeg', ...hoodieCrops('black')],
    pantsImages: ['/bkp.jpeg', '/bkp2.jpeg', '/bkp3.jpeg', '/bkp4.jpeg', ...pantsCrops('black')],
    ensembleImages: lookbook('black'),
  },
  {
    key: 'brown',
    label: 'Brown',
    swatch: '#3e2c26',
    hoodieId: 'zipup-hoodie-brown',
    pantsId: 'track-pants-brown',
    hoodieImages: hoodieCrops('brown'),
    pantsImages: pantsCrops('brown'),
    ensembleImages: lookbook('brown'),
  },
  {
    key: 'grey',
    label: 'Grey',
    swatch: '#c9cccb',
    hoodieId: 'zipup-hoodie-grey',
    pantsId: 'track-pants-grey',
    hoodieImages: hoodieCrops('grey'),
    pantsImages: pantsCrops('grey'),
    ensembleImages: lookbook('grey'),
  },
  {
    key: 'burgundy',
    label: 'Burgundy',
    swatch: '#7a1530',
    hoodieId: 'zipup-hoodie-burgundy',
    pantsId: 'track-pants-burgundy',
    hoodieImages: hoodieCrops('burgundy'),
    pantsImages: pantsCrops('burgundy'),
    ensembleImages: lookbook('burgundy'),
  },
];

export const getTracksuitColor = (key: string | null | undefined): TracksuitColor =>
  TRACKSUIT_COLORS.find((c) => c.key === key) ?? TRACKSUIT_COLORS[0];

export const TRACKSUIT_SIZES = ['M', 'L', 'XL'];

export const hoodieName = (c: TracksuitColor) => `SCORPIONX ZIPUP HOODIE ${c.label.toUpperCase()}`;
export const pantsName = (c: TracksuitColor) => `SCORPIONX TRACK PANTS ${c.label.toUpperCase()}`;

// Read ?color= from the URL on the client (keeps the pages statically renderable)
export const readColorFromUrl = (): TracksuitColor =>
  getTracksuitColor(typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('color'));

export const writeColorToUrl = (key: TracksuitColorKey) => {
  const url = new URL(window.location.href);
  if (key === 'black') url.searchParams.delete('color');
  else url.searchParams.set('color', key);
  window.history.replaceState(null, '', url.toString());
};
