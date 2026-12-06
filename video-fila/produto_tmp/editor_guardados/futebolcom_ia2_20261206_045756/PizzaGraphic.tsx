import React from 'react';

export const PizzaGraphic: React.FC<{size?: number; style?: React.CSSProperties}> = ({
  size = 280,
  style = {},
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{
        filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.45))',
        ...style,
      }}
    >
      <defs>
        {/* Gradiente da massa assada crocante */}
        <radialGradient id="crustGrad" cx="50%" cy="50%" r="50%">
          <stop offset="85%" stopColor="#D97706" />
          <stop offset="96%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#78350F" />
        </radialGradient>

        {/* Gradiente do molho de tomate artesanal */}
        <radialGradient id="sauceGrad" cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </radialGradient>

        {/* Gradiente do queijo derretido e gratinado */}
        <radialGradient id="cheeseGrad" cx="45%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="40%" stopColor="#FDE047" />
          <stop offset="80%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>

        {/* Gradiente do pepperoni / calabresa */}
        <radialGradient id="pepGrad" cx="40%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="65%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </radialGradient>
      </defs>

      {/* Borda da massa / Crosta */}
      <circle cx="100" cy="100" r="98" fill="url(#crustGrad)" />

      {/* Molho de tomate */}
      <circle cx="100" cy="100" r="86" fill="url(#sauceGrad)" />

      {/* Queijo derretido */}
      <circle cx="100" cy="100" r="82" fill="url(#cheeseGrad)" />

      {/* Manchas de queijo tostado no forno a lenha */}
      <ellipse cx="80" cy="70" rx="14" ry="9" fill="#D97706" opacity="0.45" />
      <ellipse cx="125" cy="115" rx="16" ry="10" fill="#B45309" opacity="0.4" />
      <ellipse cx="75" cy="125" rx="12" ry="8" fill="#D97706" opacity="0.4" />
      <ellipse cx="120" cy="65" rx="15" ry="9" fill="#B45309" opacity="0.35" />

      {/* Fatias de Calabresa / Pepperoni com relevo */}
      {/* 1. Centro-topo */}
      <g transform="translate(100, 62)">
        <circle cx="0" cy="0" r="16" fill="url(#pepGrad)" stroke="#7F1D1D" strokeWidth="1.5" />
        <circle cx="-5" cy="-3" r="2" fill="#FEF3C7" opacity="0.6" />
        <circle cx="4" cy="4" r="1.8" fill="#FEF3C7" opacity="0.6" />
        <circle cx="3" cy="-5" r="1.5" fill="#FEF3C7" opacity="0.6" />
      </g>

      {/* 2. Direita */}
      <g transform="translate(138, 92)">
        <circle cx="0" cy="0" r="17" fill="url(#pepGrad)" stroke="#7F1D1D" strokeWidth="1.5" />
        <circle cx="-4" cy="-4" r="2" fill="#FEF3C7" opacity="0.6" />
        <circle cx="5" cy="3" r="1.8" fill="#FEF3C7" opacity="0.6" />
        <circle cx="-2" cy="5" r="1.5" fill="#FEF3C7" opacity="0.6" />
      </g>

      {/* 3. Inferior-direita */}
      <g transform="translate(118, 138)">
        <circle cx="0" cy="0" r="16" fill="url(#pepGrad)" stroke="#7F1D1D" strokeWidth="1.5" />
        <circle cx="-3" cy="-5" r="1.8" fill="#FEF3C7" opacity="0.6" />
        <circle cx="4" cy="2" r="2" fill="#FEF3C7" opacity="0.6" />
      </g>

      {/* 4. Inferior-esquerda */}
      <g transform="translate(70, 134)">
        <circle cx="0" cy="0" r="17" fill="url(#pepGrad)" stroke="#7F1D1D" strokeWidth="1.5" />
        <circle cx="-5" cy="2" r="2" fill="#FEF3C7" opacity="0.6" />
        <circle cx="3" cy="-4" r="1.8" fill="#FEF3C7" opacity="0.6" />
      </g>

      {/* 5. Esquerda */}
      <g transform="translate(58, 88)">
        <circle cx="0" cy="0" r="16" fill="url(#pepGrad)" stroke="#7F1D1D" strokeWidth="1.5" />
        <circle cx="-2" cy="-4" r="1.8" fill="#FEF3C7" opacity="0.6" />
        <circle cx="4" cy="3" r="2" fill="#FEF3C7" opacity="0.6" />
      </g>

      {/* 6. Centro */}
      <g transform="translate(98, 104)">
        <circle cx="0" cy="0" r="15" fill="url(#pepGrad)" stroke="#7F1D1D" strokeWidth="1.5" />
        <circle cx="-3" cy="3" r="1.8" fill="#FEF3C7" opacity="0.6" />
        <circle cx="3" cy="-3" r="1.8" fill="#FEF3C7" opacity="0.6" />
      </g>

      {/* Azeitonas Pretas fatiadas */}
      <g transform="translate(82, 92)">
        <ellipse cx="0" cy="0" rx="6" ry="4.5" fill="#18181B" transform="rotate(-20)" />
        <ellipse cx="0" cy="0" rx="2.5" ry="1.8" fill="#F59E0B" transform="rotate(-20)" />
      </g>
      <g transform="translate(120, 84)">
        <ellipse cx="0" cy="0" rx="5.5" ry="4" fill="#18181B" transform="rotate(30)" />
        <ellipse cx="0" cy="0" rx="2.2" ry="1.6" fill="#F59E0B" transform="rotate(30)" />
      </g>
      <g transform="translate(95, 135)">
        <ellipse cx="0" cy="0" rx="6" ry="4.5" fill="#18181B" transform="rotate(10)" />
        <ellipse cx="0" cy="0" rx="2.5" ry="1.8" fill="#F59E0B" transform="rotate(10)" />
      </g>

      {/* Folhas de manjericão fresco */}
      <path
        d="M 68 62 C 65 52, 75 48, 82 54 C 85 64, 75 68, 68 62 Z"
        fill="#15803D"
        stroke="#166534"
        strokeWidth="1"
      />
      <path
        d="M 128 102 C 138 98, 142 108, 136 114 C 126 116, 122 106, 128 102 Z"
        fill="#16A34A"
        stroke="#15803D"
        strokeWidth="1"
      />
      <path
        d="M 85 115 C 92 120, 90 128, 82 126 C 76 122, 78 112, 85 115 Z"
        fill="#22C55E"
        stroke="#16A34A"
        strokeWidth="1"
      />

      {/* Orégano salpicado (pequenos pontinhos verdes) */}
      <circle cx="92" cy="78" r="1.2" fill="#15803D" />
      <circle cx="108" cy="88" r="1.2" fill="#15803D" />
      <circle cx="128" cy="74" r="1.2" fill="#15803D" />
      <circle cx="74" cy="105" r="1.2" fill="#15803D" />
      <circle cx="110" cy="122" r="1.2" fill="#15803D" />
      <circle cx="132" cy="128" r="1.2" fill="#15803D" />
    </svg>
  );
};
