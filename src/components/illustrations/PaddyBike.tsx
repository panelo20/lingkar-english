/**
 * Ilustrasi hero: sepeda di tepi sawah bertingkat, matahari sore.
 * Digambar sebagai SVG inline supaya warnanya ikut tema dari config,
 * tetap tajam di semua ukuran, dan tidak butuh berkas gambar.
 */
export function PaddyBike({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 560 700"
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <title>{title}</title>

      <defs>
        {/*
          Satu rumpun padi: lima helai daun meruncing dari satu pangkal.
          Dipakai ulang lewat tiga pola berbeda skala supaya petak jauh
          terlihat lebih rapat dan kecil, memberi kesan kedalaman.
        */}
        <g id="paddy-clump" fill="var(--primary)" stroke="none">
          <path d="M10 26c-1.6-4.6-1.4-8.6.2-12.4 1.4 3.9 1.6 8-.2 12.4Z" />
          <path d="M10 26c-3.2-3.4-4.6-6.9-4.8-10.9 3.1 2.6 4.7 6.2 4.8 10.9Z" />
          <path d="M10 26c3.2-3.4 4.6-6.9 4.8-10.9-3.1 2.6-4.7 6.2-4.8 10.9Z" />
          <path d="M10 26c-5-1.8-7.7-4.4-9-8.2 4.2 1 7.3 3.6 9 8.2Z" />
          <path d="M10 26c5-1.8 7.7-4.4 9-8.2-4.2 1-7.3 3.6-9 8.2Z" />
        </g>

        <pattern
          id="paddy-near"
          width="20"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <use href="#paddy-clump" opacity="0.4" />
        </pattern>

        <pattern
          id="paddy-mid"
          width="20"
          height="26"
          patternUnits="userSpaceOnUse"
          patternTransform="scale(0.72)"
        >
          <use href="#paddy-clump" opacity="0.3" />
        </pattern>

        <pattern
          id="paddy-far"
          width="20"
          height="26"
          patternUnits="userSpaceOnUse"
          patternTransform="scale(0.48)"
        >
          <use href="#paddy-clump" opacity="0.24" />
        </pattern>
      </defs>

      <rect width="560" height="700" fill="var(--paper)" />

      {/* Matahari sore: cakram aksen dengan cincin tipis seperti cap */}
      <circle
        cx="392"
        cy="196"
        r="96"
        fill="none"
        stroke="var(--foreground)"
        strokeWidth="1"
        opacity="0.14"
      />
      <circle cx="392" cy="196" r="78" fill="var(--accent)" opacity="0.9" />
      <circle cx="392" cy="196" r="78" fill="var(--accent)" opacity="0.14" />

      {/* Bukit jauh */}
      <path
        d="M0 300c72-32 132-18 188-2s116 28 188 6 126-30 184-12v82H0Z"
        fill="var(--primary)"
        opacity="0.1"
      />
      <path
        d="M0 338c92-30 172-8 248 8s152 18 222-8 70-18 90-10v84H0Z"
        fill="var(--primary)"
        opacity="0.16"
      />

      {/* Petak sawah bertingkat, dari jauh ke dekat */}
      <g>
        <path d="M0 392c98-18 170 10 260 2s160-22 300-8v314H0Z" fill="var(--primary)" opacity="0.08" />
        <path d="M0 442c86-16 192 10 288-2s160-22 272-6v266H0Z" fill="var(--primary)" opacity="0.14" />
        <path d="M0 494c112-18 198 10 302-2s150-22 258-8v216H0Z" fill="var(--primary)" opacity="0.2" />
        <path d="M0 550c94-18 210 8 314-4s146-22 246-8v162H0Z" fill="var(--primary)" opacity="0.28" />
        <path d="M0 608c122-16 222 6 332-4s138-18 228-6v102H0Z" fill="var(--primary)" opacity="0.38" />
      </g>

      {/* Rumpun padi: jauh di atas, rapat di bawah */}
      <g clipPath="none">
        <rect x="0" y="392" width="560" height="52" fill="url(#paddy-far)" />
        <rect x="0" y="442" width="560" height="54" fill="url(#paddy-mid)" />
        <rect x="0" y="494" width="560" height="58" fill="url(#paddy-mid)" opacity="0.9" />
        <rect x="0" y="550" width="560" height="60" fill="url(#paddy-near)" />
        <rect x="0" y="608" width="560" height="92" fill="url(#paddy-near)" />
      </g>

      {/* Pematang: garis terang di tepi tiap petak, seperti genangan air */}
      <g fill="none" stroke="var(--background)" strokeWidth="1.8" opacity="0.6">
        <path d="M0 442c86-16 192 10 288-2s160-22 272-6" />
        <path d="M0 494c112-18 198 10 302-2s150-22 258-8" />
        <path d="M0 550c94-18 210 8 314-4s146-22 246-8" />
        <path d="M0 608c122-16 222 6 332-4s138-18 228-6" />
      </g>

      {/* Jalan setapak di depan */}
      <path
        d="M-20 700c96-56 176-70 286-74s214-12 334-24v98Z"
        fill="var(--background)"
      />
      <path
        d="M-20 700c96-56 176-70 286-74s214-12 334-24"
        fill="none"
        stroke="var(--foreground)"
        strokeWidth="1.3"
        opacity="0.2"
      />

      {/*
        Sepeda, digambar pada geometri rangka diamond yang wajar:
        roda 36r, jarak poros 104, bottom bracket di antara keduanya.
      */}
      <g
        fill="none"
        stroke="var(--foreground)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Roda dan jari-jari */}
        <circle cx="152" cy="604" r="36" strokeWidth="3.6" />
        <circle cx="256" cy="604" r="36" strokeWidth="3.6" />
        <g strokeWidth="1.5" opacity="0.3">
          <path d="M152 568v72M116 604h72M127 579l50 50M177 579l-50 50" />
          <path d="M256 568v72M220 604h72M231 579l50 50M281 579l-50 50" />
        </g>

        {/* Rangka */}
        <path d="M200 598 176 538" />
        <path d="M176 538 244 534" />
        <path d="M244 534 200 598" />
        <path d="M200 598 152 604" />
        <path d="M176 538 152 604" />
        <path d="M244 534 240 566" />
        <path d="M240 566 256 604" />

        {/* Sadel */}
        <path d="M162 536c8-6 22-7 30-3" strokeWidth="6.5" />
        {/* Setang: batang pendek lalu bar melengkung */}
        <path d="M244 534 248 518" />
        <path d="M236 518c6-6 16-6 24-1" strokeWidth="4.6" />
        <path d="M236 518c-3 2-4 6-2 9" strokeWidth="3" />

        {/* Gir, crank, pedal */}
        <circle cx="200" cy="598" r="8.5" strokeWidth="2.4" />
        <path d="M200 598l11 15" strokeWidth="2.6" />
        <path d="M211 613h13" strokeWidth="5" />
        <path
          d="M200 606c-16 9-38 5-50-2"
          strokeWidth="1.6"
          opacity="0.45"
        />
      </g>

      {/* Burung: dua pasang, jauh di kiri atas matahari */}
      <g
        fill="none"
        stroke="var(--foreground)"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.4"
      >
        <path d="M96 150c5-5 9-5 14 0 5-5 9-5 14 0" />
        <path d="M132 126c4-4 7-4 11 0 4-4 7-4 11 0" />
      </g>
    </svg>
  );
}
