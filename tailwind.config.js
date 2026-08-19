/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Limited retro palette ── */
        ink:      '#08060f',   // outlines & hard shadows
        bg:       '#14102b',   // page background
        bg2:      '#1c1740',   // alternating band
        surface:  '#241d52',   // panels
        surface2: '#2f2668',   // raised panels
        line:     '#4a3f9e',   // borders & dividers
        cyan:     '#3de1ff',
        pink:     '#ff4d9d',
        yellow:   '#ffd53d',
        green:    '#4dff9e',
        orange:   '#ff8a3d',
        violet:   '#b06bff',
        paper:    '#f2eeff',   // primary text
        dim:      '#9c93d8',   // secondary text
        dimmer:   '#6f66aa',   // tertiary text
      },

      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        sans:  ['VT323', '"Courier New"', 'monospace'],
        body:  ['VT323', '"Courier New"', 'monospace'],
        mono:  ['VT323', '"Courier New"', 'monospace'],
      },

      /* Integer type scale — pixel fonts want whole pixels */
      fontSize: {
        p8:  ['8px',  { lineHeight: '16px' }],
        p10: ['10px', { lineHeight: '18px' }],
        p12: ['12px', { lineHeight: '22px' }],
        p14: ['14px', { lineHeight: '24px' }],
        p16: ['16px', { lineHeight: '28px' }],
        p20: ['20px', { lineHeight: '34px' }],
        p24: ['24px', { lineHeight: '38px' }],
        p32: ['32px', { lineHeight: '46px' }],
        p40: ['40px', { lineHeight: '56px' }],
        p48: ['48px', { lineHeight: '64px' }],
      },

      /* Pixel art has no curves — flatten every radius */
      borderRadius: {
        none: '0', sm: '0', DEFAULT: '0', md: '0',
        lg: '0', xl: '0', '2xl': '0', '3xl': '0', full: '0',
      },

      borderWidth: {
        3: '3px',
        5: '5px',
        6: '6px',
      },

      boxShadow: {
        pixel:      '4px 4px 0 0 #08060f',
        'pixel-sm': '2px 2px 0 0 #08060f',
        'pixel-lg': '8px 8px 0 0 #08060f',
        'pixel-xl': '12px 12px 0 0 #08060f',
      },

      animation: {
        'pixel-bob':     'pixelBob 1.6s steps(1, end) infinite',
        'pixel-blink':   'pixelBlink 1s steps(1, end) infinite',
        'pixel-blink-slow': 'pixelBlink 2s steps(1, end) infinite',
        'pixel-twinkle': 'pixelTwinkle 2.4s steps(1, end) infinite',
        'pixel-pulse':   'pixelPulse 1.2s steps(1, end) infinite',
        'coin-flip':     'coinFlip 1.2s steps(1, end) infinite',
        'pixel-hop':     'pixelHop 0.7s steps(1, end) infinite',
        'scan-sweep':    'scanSweep 7s linear infinite',
        'marquee':       'marquee 22s linear infinite',
      },

      keyframes: {
        /* Discrete frames — motion snaps instead of easing */
        pixelBob: {
          '0%, 24%':   { transform: 'translateY(0px)' },
          '25%, 49%':  { transform: 'translateY(-4px)' },
          '50%, 74%':  { transform: 'translateY(-8px)' },
          '75%, 100%': { transform: 'translateY(-4px)' },
        },
        pixelBlink: {
          '0%, 49%':   { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        pixelTwinkle: {
          '0%, 32%':   { opacity: '0.15' },
          '33%, 65%':  { opacity: '1' },
          '66%, 100%': { opacity: '0.5' },
        },
        pixelPulse: {
          '0%, 49%':   { transform: 'scale(1)' },
          '50%, 100%': { transform: 'scale(0.75)' },
        },
        pixelHop: {
          '0%, 49%':   { transform: 'translateY(0px)' },
          '50%, 100%': { transform: 'translateY(-3px)' },
        },
        coinFlip: {
          '0%, 24%':   { transform: 'scaleX(1)' },
          '25%, 49%':  { transform: 'scaleX(0.4)' },
          '50%, 74%':  { transform: 'scaleX(1)' },
          '75%, 100%': { transform: 'scaleX(0.4)' },
        },
        scanSweep: {
          '0%':   { transform: 'translateY(-8px)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
