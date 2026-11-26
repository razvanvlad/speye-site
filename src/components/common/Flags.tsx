import React from 'react';

export const FlagEN = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" width="24" height="24" {...props}>
    <circle cx="32" cy="32" r="32" fill="#012169" />
    <path d="M0,0 L64,64 M64,0 L0,64" stroke="#FFF" strokeWidth="12" />
    <path d="M0,0 L64,64 M64,0 L0,64" stroke="#C8102E" strokeWidth="8" />
    <path d="M32,0 L32,64 M0,32 L64,32" stroke="#FFF" strokeWidth="20" />
    <path d="M32,0 L32,64 M0,32 L64,32" stroke="#C8102E" strokeWidth="12" />
  </svg>
);

export const FlagFR = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" width="24" height="24" {...props}>
    <clipPath id="circle-fr"><circle cx="32" cy="32" r="32" /></clipPath>
    <g clipPath="url(#circle-fr)">
      <rect x="0" y="0" width="21.33" height="64" fill="#002395" />
      <rect x="21.33" y="0" width="21.33" height="64" fill="#ED2939" />
      <rect x="21.33" y="0" width="21.33" height="64" fill="#FFF" />
      <rect x="42.66" y="0" width="21.33" height="64" fill="#ED2939" />
    </g>
  </svg>
);

export const FlagRO = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" width="24" height="24" {...props}>
    <clipPath id="circle-ro"><circle cx="32" cy="32" r="32" /></clipPath>
    <g clipPath="url(#circle-ro)">
      <rect x="0" y="0" width="21.33" height="64" fill="#002B7F" />
      <rect x="21.33" y="0" width="21.33" height="64" fill="#FCD116" />
      <rect x="42.66" y="0" width="21.33" height="64" fill="#CE1126" />
    </g>
  </svg>
);

export const FlagIT = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" width="24" height="24" {...props}>
    <clipPath id="circle-it"><circle cx="32" cy="32" r="32" /></clipPath>
    <g clipPath="url(#circle-it)">
      <rect x="0" y="0" width="21.33" height="64" fill="#009246" />
      <rect x="21.33" y="0" width="21.33" height="64" fill="#FFF" />
      <rect x="42.66" y="0" width="21.33" height="64" fill="#CE2B37" />
    </g>
  </svg>
);

export const FlagES = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" width="24" height="24" {...props}>
    <clipPath id="circle-es"><circle cx="32" cy="32" r="32" /></clipPath>
    <g clipPath="url(#circle-es)">
      <rect x="0" y="0" width="64" height="16" fill="#AA151B" />
      <rect x="0" y="16" width="64" height="32" fill="#F1BF00" />
      <rect x="0" y="48" width="64" height="16" fill="#AA151B" />
    </g>
  </svg>
);

export const FlagZH = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" width="24" height="24" {...props}>
    <clipPath id="circle-zh"><circle cx="32" cy="32" r="32" /></clipPath>
    <g clipPath="url(#circle-zh)">
      <rect x="0" y="0" width="64" height="64" fill="#EE1C25" />
      <polygon points="16,10 18,16 24,16 19,20 21,26 16,22 11,26 13,20 8,16 14,16" fill="#FFFF00" />
      <polygon points="28,6 29,8 31,8 29.5,9.5 30,11.5 28,10.5 26,11.5 26.5,9.5 25,8 27,8" fill="#FFFF00" />
      <polygon points="32,14 33,16 35,16 33.5,17.5 34,19.5 32,18.5 30,19.5 30.5,17.5 29,16 31,16" fill="#FFFF00" />
      <polygon points="32,24 33,26 35,26 33.5,27.5 34,29.5 32,28.5 30,29.5 30.5,27.5 29,26 31,26" fill="#FFFF00" />
      <polygon points="28,32 29,34 31,34 29.5,35.5 30,37.5 28,36.5 26,37.5 26.5,35.5 25,34 27,34" fill="#FFFF00" />
    </g>
  </svg>
);

export const FlagAR = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" width="24" height="24" {...props}>
    <clipPath id="circle-ar"><circle cx="32" cy="32" r="32" /></clipPath>
    <g clipPath="url(#circle-ar)">
      <rect x="0" y="0" width="64" height="21.33" fill="#007A3D" />
      <rect x="0" y="21.33" width="64" height="21.33" fill="#FFF" />
      <rect x="0" y="42.66" width="64" height="21.33" fill="#000" />
      <polygon points="0,0 24,32 0,64" fill="#CE1126" />
    </g>
  </svg>
);

export const FlagJA = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 64" width="24" height="24" {...props}>
    <clipPath id="circle-ja"><circle cx="32" cy="32" r="32" /></clipPath>
    <g clipPath="url(#circle-ja)">
      <rect x="0" y="0" width="64" height="64" fill="#FFF" />
      <circle cx="32" cy="32" r="16" fill="#BC002D" />
    </g>
  </svg>
);
