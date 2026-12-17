/**
 * The 13 designed pages and their Doop frame ids (PRD section 6).
 * Render: https://doop.folkastudio.com/i/<frameId>.png?scale=1
 */
export interface RouteSpec {
  path: string;
  title: string;
  kind: 'page' | 'case-study' | 'project';
  frames: { desktop: string; tablet: string[]; mobile: string };
}

export const routes: readonly RouteSpec[] = [
  {
    path: '/',
    title: 'Home',
    kind: 'page',
    frames: { desktop: 'rfX5pCtYvX', tablet: ['5dLGCLW_Pl'], mobile: 'IK9Yctz83V' },
  },
  {
    path: '/works',
    title: 'Works',
    kind: 'page',
    frames: { desktop: 'uO9BDW-Rt5', tablet: ['QOyARZriuM'], mobile: 'gPYIbwk1yW' },
  },
  {
    path: '/about',
    title: 'About',
    kind: 'page',
    frames: { desktop: 'fmN-G3K6Qo', tablet: ['xrXZc4mvbT'], mobile: 'L3fFAtVb7B' },
  },
  {
    path: '/contact',
    title: 'Contact',
    kind: 'page',
    frames: { desktop: 'sga9Nfr7qd', tablet: ['qtzuHmi1g9'], mobile: '7giNEEO1Cp' },
  },
  {
    path: '/case-studies/af-consulting',
    title: 'AF Consulting',
    kind: 'case-study',
    frames: { desktop: 'qFdkJa5Afv', tablet: ['YcDGgjE9Vv'], mobile: 'fRi_SfN-di' },
  },
  {
    path: '/case-studies/kayra',
    title: 'Kayra',
    kind: 'case-study',
    frames: { desktop: 'CbfH_P-nIG', tablet: ['GAf1btJNHG'], mobile: 'bmDOBH2TGi' },
  },
  {
    path: '/case-studies/tripova',
    title: 'Tripova',
    kind: 'case-study',
    frames: { desktop: 'KIDK7qEyV6', tablet: ['6zildMEHbW'], mobile: 'nVnTIfUt_X' },
  },
  {
    path: '/case-studies/kopi-sorean',
    title: 'Kopi Sorean',
    kind: 'case-study',
    frames: { desktop: 'j6_4oslygX', tablet: ['fvdcNSNWT6'], mobile: 'ceqrmtHoe0' },
  },
  {
    path: '/projects/eye-sky',
    title: 'Eye-Sky',
    kind: 'project',
    frames: { desktop: 'fpMI8JrsAi', tablet: ['PDxSIz3R04'], mobile: '_IyUQbonXK' },
  },
  {
    path: '/projects/outsole-yk',
    title: 'Outsole.yk',
    kind: 'project',
    frames: { desktop: '5ULpkgNMIH', tablet: ['n__vEwWkUg'], mobile: 'RIFZo5ZzHV' },
  },
  {
    path: '/projects/arunika',
    title: 'Arunika',
    kind: 'project',
    frames: { desktop: 'foKDyL78oC', tablet: ['1sLibllvp-', 'AzOiydLSFp'], mobile: 'rcW9o1TCCQ' },
  },
  {
    path: '/projects/kosu',
    title: 'Kosu',
    kind: 'project',
    frames: { desktop: 'VzSgMcDIV1', tablet: ['pO75SuqHtX', '1vvbwq0N3k'], mobile: 'oPXLKVKdxC' },
  },
  {
    path: '/projects/stokpa',
    title: 'Stokpa',
    kind: 'project',
    frames: { desktop: 'CkFOvN6Y5W', tablet: ['zGK3lxok96'], mobile: 'jej0m_YvnG' },
  },
];

export const doopRenderUrl = (frameId: string, scale = 1): string =>
  `https://doop.folkastudio.com/i/${frameId}.png?scale=${scale}`;
