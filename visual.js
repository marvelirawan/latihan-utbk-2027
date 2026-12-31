// Identitas visual: logo, ikon, maskot kereta, pemandangan, dan konfeti. Semua gambar berupa SVG buatan sendiri.
(function (G) {
  'use strict';
  const V = G.VIS = {};
  V.tanda = '<svg class="tanda-j" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="12" fill="#ffc91f"/><path d="M25 11v11a7.500 7.500 0 0 1-15 1.500" fill="none" stroke="#2a174a" stroke-width="6" stroke-linecap="round"/><circle cx="25" cy="11" r="5.500" fill="#fff" stroke="#2a174a" stroke-width="3.500"/><circle cx="10.300" cy="24" r="3.200" fill="#0fb5ae"/></svg>';
  V.logo = V.tanda + '<span>Jalur <small>UTBK</small></span>';

  const garis = {
    beranda: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    belajar: '<circle cx="6" cy="5" r="2.500"/><circle cx="18" cy="19" r="2.500"/><path d="M8.500 5H15a3.500 3.500 0 0 1 0 7H9a3.500 3.500 0 0 0 0 7h6.500"/>',
    latihan: '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13.500 6.500l4 4"/>',
    buku: '<path d="M4 12a8 8 0 1 0 2.500-5.800"/><path d="M4 4v5h5"/><path d="M12 8v4.500l3 2"/>',
    analisis: '<path d="M5 20v-7M12 20V5M19 20v-10"/>',
    rencana: '<rect x="4" y="5" width="16" height="15" rx="2.500"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>',
    tema: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>',
    api: '<path d="M12 3c1 4 5.500 5.500 5.500 10.500a5.500 5.500 0 0 1-11 0c0-2 1-3.500 2.200-4.500.3 1.500 1 2.200 1.800 2.500C10 8.500 10.500 5.500 12 3z"/>',
    target: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4"/><path d="M12 12l7-7"/>',
    kompas: '<circle cx="12" cy="12" r="8.500"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
    PU: '<circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="6" r="2.500"/><circle cx="18" cy="18" r="2.500"/><path d="M8.300 11L15.700 7M8.300 13l7.400 4"/>',
    PPU: '<path d="M12 7c-2-2-5-2.500-8-2v13c3-.5 6 0 8 2 2-2 5-2.500 8-2V5c-3-.5-6 0-8 2zM12 7v13"/>',
    PBM: '<path d="M4 20l1-5L15 5l4 4L9 19zM13 20h7"/>',
    PK: '<path d="M4 4v16h16"/><path d="M7 8c2 11 8 11 10-3"/>',
    LIP: '<path d="M9 3h6M10 3v6l-5.500 9a1.700 1.700 0 0 0 1.500 2.500h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3M7.500 15h9"/>',
    LBE: '<path d="M4 5h16v11h-8l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
    PM: '<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8.500 7.500h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>'
  };
  V.ikon = n => `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true">${garis[n] || ''}</svg>`;

  // Maskot tampak depan. Suasana: senang, semangat, sedih
  const mata = { senang: '<circle cx="45" cy="47" r="6"/><circle cx="75" cy="47" r="6"/><g fill="#fff"><circle cx="47" cy="45" r="2"/><circle cx="77" cy="45" r="2"/></g>', semangat: '<path d="M38 50q7-11 14 0M68 50q7-11 14 0" fill="none" stroke="#2a174a" stroke-width="4.500" stroke-linecap="round"/>', sedih: '<circle cx="45" cy="50" r="5.500"/><circle cx="75" cy="50" r="5.500"/><path d="M37 41l11-4M83 41l-11-4" stroke="#2a174a" stroke-width="3.500" stroke-linecap="round"/>' };
  const mulut = { senang: '<path d="M50 78q10 9 20 0" fill="none"/>', semangat: '<path d="M47 75h26q-3 15-13 15T47 75z" fill="#8c1f4f"/>', sedih: '<path d="M52 82q8-6 16 0" fill="none"/>' };
  V.maskot = (s, k) => `<svg class="maskot ${k || ''}" viewBox="0 0 120 124" aria-hidden="true"><ellipse cx="60" cy="118" rx="42" ry="5" fill="#2a174a" opacity=".18"/><path d="M34 104l-7 12M86 104l7 12" stroke="var(--kaki)" stroke-width="6" stroke-linecap="round"/><path d="M60 12V4" stroke="var(--kaki)" stroke-width="5" stroke-linecap="round"/><rect x="14" y="11" width="92" height="97" rx="30" fill="#0fb5ae"/><path d="M78 11h-2q18 6 18 34v32q0 26-22 31h4q30 0 30-30V41q0-30-28-30z" fill="#0a8f8d"/><rect x="25" y="25" width="70" height="42" rx="17" fill="#e9fbff"/><path d="M25 48V42q0-17 17-17h14z" fill="#fff"/><g fill="#2a174a">${mata[s] || mata.senang}</g><rect x="14" y="91" width="92" height="7" fill="#ffc91f"/><circle cx="29" cy="79" r="6.500" fill="#ffe89a"/><circle cx="91" cy="79" r="6.500" fill="#ffe89a"/><g stroke="#2a174a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${mulut[s] || mulut.senang}</g></svg>`;

  // Kereta tampak samping; hidung menghadap kanan, rel pada y=0
  const roda = x => `<circle cx="${x}" cy="-9" r="10" fill="#2a174a"/><circle cx="${x}" cy="-9" r="4" fill="#b9a8d6"/>`;
  const orang = (x, w) => `<path d="M${x - 13} -56q0-17 13-17t13 17z" fill="${w}"/><circle cx="${x}" cy="-79" r="8.500" fill="#8a4b32"/><path d="M${x - 9} -80q0-10 9-10t9 10q-9-5-18 0z" fill="#2a174a"/>`;
  const jendela = (x, w) => `<rect x="${x}" y="-94" width="42" height="38" rx="8" fill="var(--kaca)"/>${w ? orang(x + 21, w) : ''}`;
  const gerbong = (x, a, b) => `<g transform="translate(${x} 0)"><rect x="-10" y="-34" width="24" height="12" fill="#2a174a"/><rect x="4" y="-114" width="192" height="100" rx="14" fill="#0fb5ae"/><path d="M4 -44h192v16a14 14 0 0 1-14 14H18a14 14 0 0 1-14-14z" fill="#0a8f8d"/><path d="M18 -114h164a14 14 0 0 1 13 9H5a14 14 0 0 1 13-9z" fill="#7be3dc"/><rect x="4" y="-46" width="192" height="8" fill="#ffc91f"/>${jendela(18, a)}<rect x="74" y="-96" width="52" height="82" rx="6" fill="#0a8f8d"/><rect x="79" y="-90" width="19" height="40" rx="4" fill="var(--kaca)"/><rect x="102" y="-90" width="19" height="40" rx="4" fill="var(--kaca)"/>${jendela(140, b)}${roda(36)}${roda(64)}${roda(136)}${roda(164)}</g>`;
  const kereta = `<g class="kereta">${gerbong(-410, '#ff7a59', '')}${gerbong(-205, '', '#ffc91f')}<path d="M4 -100a14 14 0 0 1 14-14h118q52 0 76 50 12 26 12 34 0 16-16 16H18A14 14 0 0 1 4 -28z" fill="#0fb5ae"/><path d="M4 -44h216q4 9 4 14 0 16-16 16H18A14 14 0 0 1 4 -28z" fill="#0a8f8d"/><path d="M18 -114h118q18 0 32 9H5a14 14 0 0 1 13-9z" fill="#7be3dc"/><path d="M4 -46h215l3 8H4z" fill="#ffc91f"/>${jendela(18, '#ff7a59')}${jendela(68, '#7be3dc')}<path d="M122 -94h16q36 0 58 38h-74z" fill="#fff"/><circle cx="150" cy="-70" r="6.500" fill="#2a174a"/><circle cx="173" cy="-66" r="6" fill="#2a174a"/><circle cx="152" cy="-72" r="2" fill="#fff"/><circle cx="175" cy="-68" r="2" fill="#fff"/><path d="M186 -30q10 6 18-2" fill="none" stroke="#2a174a" stroke-width="4" stroke-linecap="round"/><circle cx="212" cy="-47" r="6" fill="#ffe89a"/>${roda(36)}${roda(64)}${roda(130)}${roda(158)}</g>`;
  const awan = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 40a22 22 0 0 1 24-22 34 34 0 0 1 62-6 26 26 0 0 1 40 14 18 18 0 0 1 4 36H20A20 20 0 0 1 0 40z" fill="var(--awan)"/>`;
  const palem = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="var(--b4)" stroke-linecap="round"><path d="M0 0q10-60-4-128" stroke-width="11"/><path d="M-4-128q-34-28-62 4M-4-128q-20-44-54-34M-4-128q6-44 42-40M-4-128q38-22 62 12M-4-128q30-2 38 34M-4-128q-28 4-34 38" stroke-width="10"/></g>`;
  const kampus = '<g transform="translate(1085 398)"><path d="M0 0v-62h190V0z" fill="var(--k1)"/><path d="M130 0v-62h60V0z" fill="var(--k2)"/><path d="M50-62l45-38 45 38z" fill="var(--k3)"/><rect x="60" y="-62" width="70" height="62" fill="var(--k1)"/><g fill="var(--k2)"><rect x="66" y="-54" width="9" height="54"/><rect x="83" y="-54" width="9" height="54"/><rect x="100" y="-54" width="9" height="54"/><rect x="117" y="-54" width="9" height="54"/></g><g fill="var(--k4)"><rect x="12" y="-48" width="14" height="18"/><rect x="34" y="-48" width="14" height="18"/><rect x="142" y="-48" width="14" height="18"/><rect x="164" y="-48" width="14" height="18"/><rect x="12" y="-22" width="14" height="14"/><rect x="34" y="-22" width="14" height="14"/><rect x="142" y="-22" width="14" height="14"/><rect x="164" y="-22" width="14" height="14"/></g><path d="M95-100v-44" stroke="var(--k2)" stroke-width="4"/><path d="M97-143h34l-9 10 9 10H97z" fill="#ff5a4f"/></g>';
  let no = 0;
  V.adegan = k => { const id = 'lg' + ++no, tiang = Array.from({ length: 10 }, (_, i) => i * 160 - 20);
    return `<svg class="adegan ${k || ''}" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--l1)"/><stop offset=".7" stop-color="var(--l2)"/></linearGradient></defs><rect y="-1400" width="1440" height="1401" fill="var(--l1)"/><rect width="1440" height="640" fill="url(#${id})"/>
      <g class="bintang-langit" fill="#fff"><circle cx="120" cy="90" r="2"/><circle cx="330" cy="50" r="2.500"/><circle cx="560" cy="130" r="2"/><circle cx="700" cy="60" r="2"/><circle cx="890" cy="110" r="2.500"/><circle cx="1120" cy="70" r="2"/><circle cx="1300" cy="150" r="2.500"/><circle cx="1390" cy="50" r="2"/></g>
      <circle class="surya" cx="905" cy="235" r="112" fill="var(--sur)"/><g class="awanjalan">${awan(700, 130, 1)}${awan(1180, 90, 1.250)}${awan(1010, 215, .75)}</g>
      <path d="M560 440Q760 380 868 232q22-20 44 0Q1010 380 1250 440z" fill="var(--b1)"/><path d="M890 218q12 0 22 14Q1010 380 1250 440H960q-20-110-70-222z" fill="var(--b1b)"/>
      <path d="M0 420q180-90 400-30t470 10 330-20 240-10v270H0z" fill="var(--b2)"/>${kampus}
      <path d="M0 470q260-60 560-6t880-34v210H0z" fill="var(--b3)"/><path d="M0 560q340-50 720-8t720-14M0 590q380-44 740-6t700-12" fill="none" stroke="var(--b2)" stroke-width="3" opacity=".5"/>
      <g fill="var(--jb)">${tiang.map(x => `<rect x="${x}" y="510" width="20" height="130"/><path d="M${x + 20} 556V510h34q-32 6-34 46zM${x} 556V510h-34q32 6 34 46z"/>`).join('')}<rect y="502" width="1440" height="16"/></g><rect y="498" width="1440" height="5" fill="var(--rel)"/>
      <g class="letak">${kereta}</g><path d="M0 640v-46q90-34 190-10t210 14 260 22 300-4 260-26 220 14v36z" fill="var(--b4)"/>${palem(70, 612, 1.150)}${palem(1372, 616, 1.300)}${palem(1290, 622, .85)}</svg>`; };

  V.konfeti = () => { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const e = document.createElement('div'), w = ['#ffc91f', '#0fb5ae', '#ff5a4f', '#8b3fd1', '#2563eb', '#d6266b']; e.className = 'konfeti'; e.setAttribute('aria-hidden', 'true');
    e.innerHTML = Array.from({ length: 46 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${w[i % 6]};animation-delay:${Math.random() * .5}s;animation-duration:${1.6 + Math.random() * 1.3}s"></i>`).join(''); document.body.append(e); setTimeout(() => e.remove(), 3600); };
})(window);
