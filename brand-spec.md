# RK Tablecloths — Brand Spec

Source: `1.png`–`4.png` (client-owned mockups, confirmed usable per requirements doc §5 Q1).

**One line:** A quiet, monochrome-sage house of fine table linens — a refined serif wordmark on generous negative space, letting imported craftsmanship (and, in lifestyle shots, warm metallic embroidery detail) carry the only color.

## Tokens

```css
:root {
  --bg: oklch(96% 0.025 135);      /* pale sage-cream page background */
  --surface: oklch(91% 0.045 135); /* soft sage card / panel surface */
  --fg: oklch(20% 0.03 155);       /* deep ink-green, near-black */
  --muted: oklch(46% 0.035 145);   /* muted sage-gray secondary text */
  --border: oklch(84% 0.03 130);   /* soft sage hairline border */
  --accent: oklch(64% 0.11 140);   /* mid leafy sage-green accent */
}
```

Semantic additions (used sparingly, never as a second brand accent):
`--success: oklch(58% 0.1 145)`, `--danger: oklch(55% 0.16 25)`.

## Fonts

- Display: `'Cormorant Garamond', 'Cormorant', Georgia, 'Times New Roman', serif`
- Body / UI: `'Jost', 'Century Gothic', Avenir, 'Segoe UI', sans-serif`
- Mono (spec labels, SKUs, dimensions): `'IBM Plex Mono', 'Courier New', monospace`

## Observed rules

1. The wordmark is a tall, high-contrast serif "RK" with an interlocking ligature, always paired underneath with a small-caps tagline ("HOUSE OF FINE TABLE LINENS") set at wide tracking (~0.15–0.2em) and a much smaller size — headline-to-tagline scale ratio is roughly 6:1.
2. The palette is almost monochrome: sage value shifts (pale bg → mid surface → deep ink fg) carry all contrast; no second hue is introduced anywhere in the mockups.
3. Compositions are matte, soft-shadowed, generously negative-spaced — product/wordmark occupies a small fraction of the frame; nothing crowds the edges.
4. Gold-thread embroidery (seen on the Pesach cloth) is a warm metallic that appears only *within* styled lifestyle photography, never as a UI color, button, or icon fill.
5. The garden-clothesline lifestyle shot establishes a secondary "occasion styling" palette — soft desaturated floral tones (dusty blue, lilac, blush) against greenery — reserved for lookbook/editorial photography, kept separate from the sage UI system.
