const encode = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

export function architecturalImage(label: string, accent = '#8B7D6B') {
  return encode(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1060" role="img"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#efe5d5"/><stop offset="0.55" stop-color="${accent}"/><stop offset="1" stop-color="#171512"/></linearGradient><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .12"/></feComponentTransfer></filter></defs><rect width="1600" height="1060" fill="url(#sky)"/><rect width="1600" height="1060" filter="url(#grain)" opacity=".38"/><path d="M0 780 C260 700 420 805 680 720 C960 630 1140 700 1600 570 L1600 1060 L0 1060 Z" fill="#171512" opacity=".42"/><rect x="210" y="270" width="820" height="390" fill="#F4EFE6" opacity=".88"/><rect x="280" y="360" width="230" height="250" fill="#171512" opacity=".82"/><rect x="560" y="360" width="380" height="92" fill="#171512" opacity=".58"/><rect x="560" y="490" width="185" height="120" fill="#171512" opacity=".38"/><line x1="210" y1="705" x2="1030" y2="705" stroke="#F4EFE6" stroke-width="12" opacity=".55"/><text x="210" y="885" fill="#F4EFE6" font-family="Georgia,serif" font-size="76" letter-spacing="-2">${label}</text></svg>`);
}

export function portraitImage(name: string) {
  const initials = name.split(' ').map((part) => part[0]).join('');
  return encode(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#171512"/><circle cx="200" cy="145" r="74" fill="#D7B56D"/><path d="M74 382 C92 280 128 238 200 238 C272 238 308 280 326 382 Z" fill="#F4EFE6"/><text x="200" y="352" text-anchor="middle" fill="#171512" font-family="Inter,Arial" font-size="34" font-weight="600">${initials}</text></svg>`);
}
