# Template Padrão da Aplicação

![Paleta de Cores](./img/PaletaDeCores.png "Paleta de Cores") 

![Logo fundo claro](./img/LogoClaro.png "Logo fundo claro") 
![Logo fundo escuro](./img/LogoEscuro.png "Logo fundo escuro") 

https://fonts.google.com/specimen/Orbitron

https://fonts.google.com/specimen/Bungee

https://fonts.google.com/specimen/Exo+2

## CSS Padrão da Aplicação

:root {
  /* Tipografia */
  --font-h1: 'Bungee', system-ui, sans-serif;
  --font-hx: 'Orbitron', system-ui, sans-serif;
  --font-body: 'Exo 2', system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;

  /* Cores base (dark) */
  --bg: #0b0e1a;
  --panel: #0f1326;
  --text: #eaeaea;
  --muted: #9aa0a6;

  /* Variações (semânticas) */
  --pos: #2DEE85; /* positivo */
  --neg: #F60A0C; /* negativo */

  /* Acentos */
  --accent: #00e0ff;       /* ciano */
  --accent-pink: #FF2BD1;  /* rosa neon */
}

/* Base */
html, body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.65;
}
h1 {
  font-family: var(--font-h1);
  text-transform: uppercase;
  letter-spacing: .03em;
  line-height: 1.15;
}
h2, h3 {
  font-family: var(--font-hx);
  letter-spacing: .015em;
  line-height: 1.2;
}

/* Cards/painéis */
.card {
  background: var(--panel);
  border-radius: 14px;
  padding: 16px 18px;
  box-shadow: 0 0 0 1px rgba(255,255,255,.03), 0 8px 24px rgba(0,0,0,.35);
}

/* Utilitários de variação */
.text-pos { color: var(--pos); }
.text-neg { color: var(--neg); }
.bg-pos   { background: color-mix(in oklab, var(--pos) 15%, transparent); }
.bg-neg   { background: color-mix(in oklab, var(--neg) 15%, transparent); }

/* Acentos (ciano e rosa) */
.text-accent      { color: var(--accent); }
.text-accent-pink { color: var(--accent-pink); }
.bg-accent-pink   { background: color-mix(in oklab, var(--accent-pink) 14%, transparent); }

/* Botão/CTA em pink (opcional) */
.btn-accent-pink {
  color: #fff;
  background: linear-gradient(180deg, var(--accent-pink), color-mix(in oklab, var(--accent-pink) 70%, #8a00ff));
  border: 1px solid color-mix(in oklab, var(--accent-pink) 60%, #ffffff);
  box-shadow: 0 8px 28px rgba(255, 43, 209, 0.25);
  border-radius: 10px;
  padding: 8px 12px;
  font-family: var(--font-hx);
  letter-spacing: .02em;
}

/* Chips/Badges */
.chip {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 10px; border-radius: 999px; font-weight: 600;
  font-family: var(--font-hx);
}
.chip.pos { color: var(--pos); background: color-mix(in oklab, var(--pos) 18%, transparent); }
.chip.neg { color: var(--neg); background: color-mix(in oklab, var(--neg) 18%, transparent); }
/* Chip/estado em rosa (terceiro estado: destaque/selecionado/alerta leve) */
.chip.pink { color: var(--accent-pink); background: color-mix(in oklab, var(--accent-pink) 18%, transparent); }

/* Setinhas (acessíveis + legíveis) */
.delta { font-variant-numeric: tabular-nums lining-nums; letter-spacing: .01em; }
.delta.pos::before { content: "▲ "; }
.delta.neg::before { content: "▼ "; }

/* Barrinhas/sparklines simples (ex.: com inline SVG) */
.sparkline path.pos   { stroke: var(--pos); }
.sparkline path.neg   { stroke: var(--neg); }
.sparkline path.alert { stroke: var(--accent-pink); } /* para “momento/alerta” não semântico de +/− */

/* Glow opcional p/ títulos ou números em destaque */
.neon { text-shadow: 0 0 8px currentColor, 0 0 18px currentColor, 0 0 36px currentColor; }
.glow-pink { text-shadow: 0 0 8px var(--accent-pink), 0 0 18px var(--accent-pink), 0 0 36px var(--accent-pink); }

/* Tabela alinhada */
.num { font-variant-numeric: tabular-nums lining-nums; }

/* Estados neutros */
.muted { color: var(--muted); }
