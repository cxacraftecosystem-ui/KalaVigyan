# Nizamabad Black Pottery: fix round 1, wheel lane

## The traced vase

Traced once from the high-resolution P1 original, `C:/dev/IIT/nbp-drive/files/Arindom/black_pottery/Decorative pot_Vikash Prajapati.jpg` (3072 × 4080; Drive id 1EdvNd3FgJS94gwli9eheVcp0I0HIsR9C, the same picture as `img/workshop-decorative-pot-inlaid-band-vikash-prajapati`).

**How it was traced.** The outline was measured row by row from the original (the vase's edge against the green sheet, every 50 px), made symmetric about the vase's axis (x = 1627 px in the original) and drawn as a smooth curve through about 25 points a side; the rolled lip, the neck, the mouth and the shoulder groove were read off gridded crops. The band was traced stroke by stroke on the centrelines of its silver lines: a top-hat filter of the original was used only to find where each line runs, and every stroke was then chosen, joined, cut or drawn by hand (the rosette seen edge-on at the pot's left, the leaf's hooked tip, the lower border's broken left and right ends and the rosette's centre ring were drawn by hand from 2.6× and 4× crops), simplified and smoothed, and checked laid over the photograph. No filled threshold outline is used anywhere. The faint ladder at the pot's far right edge (a motif on the far side, seen edge-on, under 2 units wide) is left out.

**The frame (unchanged from round 1, so every existing transform keeps working).** Origin at the top centre of the mouth, y downwards, 1 unit = 15.75 px of the original (scale 0.0635). The vase is 152.5 units tall; its widest half-width is 45.1 units at y = 66; the neck is 18.5 at y = 17.9. Every figure that drew the old vase with `translate(x y) scale(s)` replaces only the `d` attributes below and keeps its transform. The band runs from y ≈ 34 (top border at the sides) to y ≈ 85 (bottom border at the front).

**Classes.** `v-body` (closed outline), `v-lip` (the lip's underside), `v-mouth` (the opening), `v-band` (the top and bottom zigzag borders, two paths), `v-band v-motif` (every flower and leaf in one path, so a chapter's existing `.v-band` rule styles it), `v-groove` (the ring under the top border; optional, style it before using it: an unstyled open path fills black). Strokes are drawn by the chapter's CSS (`fill: none; stroke: var(--dye-nbp-silver)`, 1 px non-scaling as now, or about 0.6 units scaling in a large drawing).

**Where to use the motif.** Copy `v-motif` into every vase drawn 60 px tall or more on screen (it reads at 120 px; checked); below that, copy the two borders only. Never `<use>`.

**Dark mode (D8).** The paths carry no colour. A black vase on the dark panel still needs the D8 fix in its own figure: a card that stays light, or a fixed pale rim of 2 px or more on `v-body`.

**Where it is now.** Fig. 30 (`07-nakkashi.html`, `fig-fifty-designs`: the band at full width on a light card, `viewBox="-48 27 96 66"`) and Fig. 1's nine vase copies (`01-answer.html`: body, lip, mouth and both borders in all nine; the motif in the large black vase, `translate(272.0 18.7) scale(0.560)`, id `fig-close-the-lid-vase-motif`). Fig. 2 and Fig. 3 (wheel) take it in their rebuild.

`v-body`
```
M0 0 C3.2 0 6.7 0 9.7 0.4 C12.8 0.8 16.2 1.5 18.3 2.5 C20.4 3.6 21.7 5.2 22.4 6.8 C23.2 8.4 23.1 10.6 22.7 12.1 C22.4 13.6 21.1 14.9 20.4 15.9 C19.7 16.8 18.8 17.6 18.5 17.9 C18.9 18.4 19.8 19.5 21.1 20.8 C22.5 22 24.7 23.6 26.5 25.5 C28.4 27.5 30.3 30 32.1 32.5 C33.9 35 35.7 37.7 37.3 40.6 C39 43.6 40.6 47 41.8 50.2 C43 53.3 43.8 57 44.4 59.7 C44.9 62.3 45.1 63.4 45.1 66 C45.1 68.7 44.8 72.4 44.5 75.6 C44.2 78.7 43.9 81.9 43.3 85.1 C42.8 88.3 42 91.4 41.2 94.6 C40.4 97.8 39.7 101 38.7 104.1 C37.8 107.3 36.7 110.5 35.4 113.7 C34.2 116.8 32.7 120 31.2 123.2 C29.6 126.4 27.8 129.4 26.1 132.7 C24.4 136 22.8 140.3 21.1 143 C19.5 145.8 18.2 147.7 16.1 149.2 C13.9 150.7 11.1 151.5 8.4 152 C5.8 152.6 2.8 152.5 0 152.5 C-2.8 152.5 -5.8 152.6 -8.4 152 C-11.1 151.5 -13.9 150.7 -16.1 149.2 C-18.2 147.7 -19.5 145.8 -21.1 143 C-22.8 140.3 -24.4 136 -26.1 132.7 C-27.8 129.4 -29.6 126.4 -31.2 123.2 C-32.7 120 -34.2 116.8 -35.4 113.7 C-36.7 110.5 -37.8 107.3 -38.7 104.1 C-39.7 101 -40.4 97.8 -41.2 94.6 C-42 91.4 -42.8 88.3 -43.3 85.1 C-43.9 81.9 -44.2 78.7 -44.5 75.6 C-44.8 72.4 -45.1 68.7 -45.1 66 C-45.1 63.4 -44.9 62.3 -44.4 59.7 C-43.8 57 -43 53.3 -41.8 50.2 C-40.6 47 -39 43.6 -37.3 40.6 C-35.7 37.7 -33.9 35 -32.1 32.5 C-30.3 30 -28.4 27.5 -26.5 25.5 C-24.7 23.6 -22.5 22 -21.1 20.8 C-19.8 19.5 -18.9 18.4 -18.5 17.9 C-18.8 17.6 -19.7 16.8 -20.4 15.9 C-21.1 14.9 -22.4 13.6 -22.7 12.1 C-23.1 10.6 -23.2 8.4 -22.4 6.8 C-21.7 5.2 -20.4 3.6 -18.3 2.5 C-16.2 1.5 -12.8 0.8 -9.7 0.4 C-6.7 0 -3.2 0 0 0Z
```

`v-lip`
```
M-18.5 17.9Q0 20.6 18.5 17.9
```

`v-mouth`
```
M-11.4 2.5A11.4 1.9 0 1 0 11.4 2.5A11.4 1.9 0 1 0 -11.4 2.5Z
```

`v-groove` (optional)
```
M-33.5 36.4 C-31.6 37.2 -26 39.8 -22.2 40.9 C-18.5 42.1 -14.8 43 -11 43.6 C-7.3 44.1 -3.5 44.4 0.2 44.4 C3.9 44.3 7.7 43.9 11.4 43.3 C15.1 42.6 18.9 41.6 22.6 40.3 C26.4 39.1 32 36.4 33.8 35.6
```

`v-band`, the top border
```
M31.8 32.6 L31.8 32.9 M-29.2 31.6 L-29.9 34 M31.8 32.9 C31.7 33.2 31.5 34.4 31 34.9 C30.5 35.3 29.2 35.4 28.7 35.8 C28.2 36.2 29.1 37.3 28.1 37.4 C27.2 37.6 24.2 36.8 23.2 36.8 C22.2 36.8 22.5 37.1 22.2 37.4 C21.8 37.8 22.3 38.9 21.3 39.2 C20.3 39.5 17 39 15.9 39.2 C14.9 39.4 15.5 40.1 15.2 40.3 C14.9 40.6 14.3 40.7 14.1 40.8 M-29.9 34 C-29.6 34.1 -28.7 34.1 -28.2 34.7 C-27.7 35.2 -27.3 36.8 -27.1 37.3 M-27.1 37.3 C-26.5 37.2 -24.2 36.7 -23.5 36.9 C-22.7 37.1 -22.8 37.9 -22.3 38.2 C-21.9 38.6 -21.8 38.9 -21 39 C-20.2 39 -18.5 38.5 -17.5 38.7 C-16.5 38.8 -15.6 39.7 -15.2 40 M3.4 41.4 C3.7 41.3 4.9 41.2 5.4 40.8 C5.8 40.4 5.9 39.5 6.2 39.2 C6.4 38.9 5.5 38.7 6.9 38.9 C8.2 39.2 12.9 40.5 14.1 40.8 M3.4 41.4 C2.5 41.3 -1.1 40.5 -2.3 40.5 C-3.4 40.4 -3.1 41.2 -3.6 41.4 C-4.1 41.6 -4 41.9 -5.2 41.6 C-6.5 41.3 -9.6 39.6 -11 39.3 C-12.4 39.1 -12.7 39.9 -13.4 40 C-14.1 40.1 -14.9 40 -15.2 40
```

`v-band`, the bottom border
```
M-39.8 73.8 C-39.9 73.7 -40.3 73.6 -40.6 73.2 C-40.9 72.8 -41.6 71.7 -41.8 71.3 M41.4 72.9 C41.5 72.8 41.7 72.2 42 72 C42.4 71.8 43.1 71.8 43.3 71.8 M-39.8 73.8 L-38.8 73.3 M-36.9 75.4 L-38.8 73.3 M38.3 74.1 C38.7 74 39.9 73.7 40.3 73.9 C40.6 74.1 40.6 75.1 40.7 75.3 M38.3 74.1 L37.6 75.8 M34.7 75.6 L36.2 75.5 M36.2 75.5 L37.6 75.8 M30.1 78.2 C30.4 78.3 31.4 78.8 31.9 78.5 C32.5 78.2 33.1 76.7 33.5 76.2 C34 75.7 34.5 75.7 34.7 75.6 M-30.2 78.6 C-30.3 78.6 -30.6 78.7 -31 78.3 C-31.5 78 -32.3 76.9 -32.8 76.6 C-33.2 76.3 -33.5 76.5 -33.6 76.4 M30.1 78.2 C29.7 78.2 28.2 78.2 27.5 78.3 C26.8 78.4 26.7 78.2 26.1 78.8 C25.6 79.3 25.5 81.3 24.1 81.7 C22.7 82.2 19.2 81.2 17.8 81.5 C16.5 81.8 16.5 83 16.1 83.5 C15.6 83.9 16.1 84.3 14.9 84.2 C13.8 84.1 10.1 83.2 9.2 83 M-26.4 79.2 L-29.2 79.2 M-26.4 79.2 C-26.1 79.6 -25.1 80.7 -24.5 81.2 C-23.9 81.7 -23.3 82 -22.8 82.1 C-22.2 82.3 -22 82.3 -21.4 82.1 C-20.8 82 -19.5 81.3 -19.1 81.1 M-12.7 84 L-19.1 81.1 M-12.7 84 C-12.5 83.9 -12.2 83.5 -11.7 83.3 C-11.2 83.2 -10.1 83 -9.8 83 M9.2 83 C8.7 83.3 7.1 84.6 6.4 85.1 C5.8 85.5 6.2 85.8 5.2 85.5 C4.3 85.2 2.1 83.8 0.8 83.4 C-0.4 83 -1.7 83.1 -2.1 83.1 M-4.6 85.3 L-9.8 83 M-4.6 85.3 C-4.3 85.1 -3.3 84.8 -2.9 84.4 C-2.5 84 -2.3 83.3 -2.1 83.1 M-44.5 66.8 C-44.5 67.1 -44.4 67.9 -44.2 68.3 C-43.9 68.8 -43.2 69.2 -42.8 69.7 C-42.4 70.2 -42 71.1 -41.8 71.4 M-37 75.4 C-36.6 75.6 -35.3 76.3 -34.8 76.5 C-34.2 76.7 -33.8 76.5 -33.6 76.5 M-30.3 78.5 L-29 79.2 M40.3 73.9 L41.5 72.2 M43.4 71.8 L44.3 70.4
```

`v-band v-motif`, every flower and leaf (the leaves, the bud and its stem; the front rosette; its centre ring; the rosette edge-on at the left)
```
M27.5 45.5 C27.6 45.3 27.9 44.4 28.2 44 C28.5 43.7 28.8 43.5 29.3 43.6 C29.9 43.6 30.9 43.9 31.6 44.3 C32.2 44.7 33 45.7 33.3 46 M38.1 43.6 C38 43.7 37.5 43.9 37.3 44.6 C37.1 45.2 36.9 47 36.8 47.5 M-31.8 45.5 C-32.1 45.4 -33.1 45 -33.9 45.1 C-34.7 45.2 -36.1 45.7 -36.5 45.8 M-31.8 45.5 C-31.2 45.4 -29.8 45.1 -28.6 45.2 C-27.5 45.4 -25.5 46.1 -24.9 46.3 M-31.8 45.5 C-31.6 46.1 -31.1 48.2 -30.9 48.9 C-30.6 49.5 -30.2 49.3 -30.1 49.4 M27.5 45.5 C26.9 45.7 25 45.8 24.1 46.2 C23.1 46.6 22.5 47.6 22 48.2 C21.6 48.7 21.4 49.4 21.3 49.7 M27.5 45.5 L32.3 50 M-24.9 46.3 C-24.7 46.2 -24.4 46 -24 45.9 C-23.5 45.8 -22.9 45.8 -22.2 45.9 C-21.6 46.1 -20.7 46.6 -20.3 46.9 C-19.9 47.1 -19.9 47.5 -19.8 47.7 M33.3 46 C33.3 46.6 33.3 48.7 33.2 49.3 C33.1 50 32.9 49.9 32.8 50 M35.8 47.6 L33.3 46 M-24.6 48.8 L-24.9 46.3 M36.8 47.5 L35.8 47.6 M39.6 65 C39.9 65 40.9 65.2 41.4 64.9 C41.8 64.5 42.7 64.7 42.3 63 C41.9 61.2 39.8 56.9 39 54.4 C38.1 51.9 37.6 49.2 37.3 48 C36.9 46.9 36.9 47.6 36.8 47.5 M-19.8 47.7 C-20.1 48.1 -21 49.7 -21.5 50.3 C-21.9 50.8 -22.3 50.9 -22.5 51 M-17.2 51.2 C-17.4 50.8 -17.9 49.4 -18.4 48.8 C-18.8 48.2 -19.6 47.9 -19.8 47.7 M35 53.1 C35.1 52.8 35.7 52.1 35.9 51.2 C36 50.3 35.8 48.2 35.8 47.6 M-30.1 49.4 C-29.9 49.2 -29.3 48.2 -28.6 48.1 C-27.9 48 -26.3 48.9 -25.6 49 C-25 49.1 -24.7 48.8 -24.6 48.8 M-22.5 51 L-24.6 48.8 M-29.9 51.9 L-30.1 49.4 M13 53.1 C13.6 52.7 15 51.3 16.4 50.7 C17.8 50.2 20.5 49.8 21.3 49.7 M-17.2 51.2 C-16.6 50.9 -14.4 50 -13.7 49.8 C-13 49.6 -13.1 49.8 -12.8 49.9 C-12.5 50 -12.2 50.4 -12.1 50.5 M26.7 52.6 C26.3 52.4 25.3 52.1 24.4 51.7 C23.5 51.2 21.8 50 21.3 49.7 M32.3 50 L32.8 50 M32.3 50 C32.1 50.1 31.9 50.5 31.2 50.7 C30.6 50.9 29 51 28.3 51.3 C27.5 51.6 27 52.4 26.7 52.6 M32.8 50 L35 53.1 M-3.4 53 C-4.1 52.7 -5.9 51.8 -7.3 51.4 C-8.8 51 -11.3 50.7 -12.1 50.5 M-15.3 72.2 C-15.3 71.9 -15.2 71.3 -15.4 70.5 C-15.5 69.8 -16.1 69.3 -16.2 67.8 C-16.3 66.2 -16.1 63.3 -15.8 61.2 C-15.5 59.1 -14.9 57.1 -14.3 55.3 C-13.7 53.6 -12.4 51.3 -12.1 50.5 M-22.8 52.8 L-22.5 51 M-17.2 51.2 C-17.8 52.6 -20 58.5 -20.7 60 C-21.5 61.6 -21.2 60.5 -21.5 60.7 C-21.8 60.8 -22.4 60.8 -22.6 60.8 M-22.8 52.8 C-23.6 52.7 -26.3 52 -27.5 51.9 C-28.7 51.7 -29.5 51.9 -29.9 51.9 M-29.9 51.9 C-30 52.3 -30.7 53.6 -30.7 54.4 C-30.7 55.2 -30.2 56.3 -30.1 56.7 M29.8 57 C29.5 56.8 28.3 56.5 27.8 55.7 C27.3 55 26.9 53.1 26.7 52.6 M-23.1 56.6 L-22.8 52.8 M29.8 57 C30.1 56.9 30.5 57 31.3 56.4 C32.2 55.7 34.4 53.7 35 53.1 M35 53.1 C35.1 53.3 35.2 53 35.7 54.2 C36.2 55.4 37.4 58.7 37.9 60.2 C38.3 61.7 38.3 62.7 38.4 63.2 M-23.1 56.6 C-23.3 56.7 -23.6 56.9 -24.3 56.9 C-25 56.9 -26.3 56.5 -27.3 56.5 C-28.3 56.4 -29.6 56.6 -30.1 56.7 M-31.4 61.7 C-31.3 61.2 -31.2 59.1 -31 58.3 C-30.8 57.5 -30.2 56.9 -30.1 56.7 M-22.6 60.8 L-23.1 56.6 M30.9 62.2 C30.7 61.8 29.9 60.4 29.7 59.6 C29.5 58.7 29.8 57.5 29.8 57 M-22.1 67.5 L-22.6 60.8 M-35.6 62.4 C-35.4 62.2 -35.1 61.7 -34.4 61.6 C-33.7 61.4 -31.9 61.7 -31.4 61.7 M-23.4 67.9 C-23.9 67.3 -25.5 65.5 -26.8 64.4 C-28.2 63.4 -30.6 62.2 -31.4 61.7 M30.9 62.2 L38.4 63.2 M-38.9 64.4 C-38.7 64.1 -38.3 63.1 -37.7 62.7 C-37.2 62.4 -36 62.4 -35.6 62.4 M30.9 62.2 C30.4 62.6 28.2 64.2 27.6 64.8 C26.9 65.4 27.1 65.5 27 66 C26.9 66.5 27 67.3 26.9 67.6 M-35.6 62.4 C-34.5 63.9 -30.4 69.5 -28.9 71.4 C-27.4 73.3 -27.3 73.3 -26.5 73.6 C-25.8 73.9 -25.4 74 -24.5 73.3 C-23.5 72.7 -21.5 70.4 -20.9 69.8 M38.4 63.2 L39.6 65 M26.9 67.6 C27.4 67.6 28.7 67.6 30 68 C31.2 68.3 33.6 69.3 34.7 69.6 C35.8 69.9 36.3 69.9 36.8 69.8 C37.3 69.7 37.4 69.8 37.9 69 C38.4 68.2 39.4 65.7 39.6 65 M-4.2 67.2 C-4.7 67.6 -5.8 68.7 -7 69.5 C-8.2 70.3 -10.4 71.6 -11.5 72.1 C-12.7 72.7 -13.1 72.6 -13.7 72.6 C-14.4 72.6 -15.1 72.3 -15.3 72.2 M-22.1 67.5 L-23.4 67.9 M-20.9 69.8 L-22.1 67.5 M22.2 74.6 C22.2 74.3 22.2 73.2 22.4 72.5 C22.5 71.9 22.8 71.2 23.2 70.6 C23.5 70.1 23.7 69.7 24.4 69.2 C25 68.7 26.5 67.8 26.9 67.6 M-20.9 69.8 C-20.2 70.1 -17.7 71.5 -16.8 71.9 C-15.8 72.3 -15.6 72.2 -15.3 72.2 M-39 64.3 C-39.1 64.6 -39.4 65.6 -39.5 66 C-39.5 66.5 -39.4 66.6 -39.2 66.9 C-38.9 67.1 -38.5 67.3 -37.9 67.4 C-37.3 67.5 -35.8 67.4 -35.4 67.4 M2.8 55.2 C3 54.9 3.7 53.7 4.2 53.2 C4.7 52.7 5.2 52.4 5.8 52.3 C6.4 52.2 7.3 52.4 7.7 52.9 C8.2 53.3 8.4 54.4 8.6 54.8 M8.6 54.8 C9.2 54.8 11.4 54.7 12.1 55 C12.8 55.2 12.7 55.6 12.8 56.2 C12.8 56.8 12.7 58.3 12.6 58.7 M2.8 55.2 C2.4 55.2 0.9 55.1 0.4 55.1 C-0.2 55.1 -0.2 55 -0.5 55.4 C-0.7 55.9 -1.1 57.4 -1.2 57.8 M8.6 54.8 L7.4 58.5 M2.8 55.2 L3.9 58.9 M-1.2 57.8 C-1.5 57.9 -2.5 58.1 -2.9 58.2 C-3.3 58.4 -3.3 58.5 -3.5 58.9 C-3.8 59.3 -4.1 60.2 -4.1 60.7 C-4.2 61.3 -3.9 62 -3.8 62.3 M-1.2 57.8 C-0.9 58.1 0.3 59.2 0.9 59.6 C1.5 60.1 2.2 60.2 2.4 60.3 M3.9 58.9 L7.4 58.5 M7.4 58.5 L10.6 59.8 M12.6 58.7 L10.6 59.8 M12.6 58.7 C12.9 58.8 14 59.1 14.4 59.3 C14.8 59.6 15.1 59.8 15.2 60.2 C15.3 60.5 15.2 61.1 15.1 61.5 C14.9 62 14.5 62.6 14.4 62.8 M3.9 58.9 L2.4 60.3 M11.9 62.9 C11.8 62.7 11.4 62.5 11.2 62 C11 61.5 10.7 60.2 10.6 59.8 M2.4 60.3 L1.6 62.9 M1.6 62.9 L-3.8 62.3 M-4.2 67.2 L-3.8 62.3 M11.9 62.9 L14.4 62.8 M13.9 69.4 C14.1 68.8 14.8 67 14.9 65.9 C15 64.8 14.5 63.3 14.4 62.8 M6.5 67.1 C7 66.9 8.2 66.7 9.1 66 C10 65.3 11.5 63.4 11.9 62.9 M1.9 66.4 L1.6 62.9 M1.9 66.4 L6.5 67.1 M1.9 66.4 L-0.3 67.7 M-4.2 67.2 L-0.3 67.7 M6.3 71.4 L6.5 67.1 M6.3 71.4 C5.7 71.5 3.7 72 2.7 72 C1.8 72.1 1 71.8 0.5 71.6 C0 71.4 0 71.3 -0.2 70.6 C-0.3 70 -0.3 68.2 -0.3 67.7 M13.9 69.4 L13 69.4 M13 69.4 C12.5 69.9 11 72 10.2 72.5 C9.4 73 8.8 72.7 8.2 72.5 C7.5 72.3 6.6 71.6 6.3 71.4 M4.4 62.9A1.5 1.5 0 1 0 7.3 62.9A1.5 1.5 0 1 0 4.4 62.9Z M-42.4 57.6 C-42.5 57.2 -42.8 56.4 -42.7 55.2 C-42.6 54 -42.1 52.1 -41.6 50.3 C-41 48.5 -40.1 45.9 -39.4 44.4 C-38.8 43 -38.1 42.2 -37.8 41.7 M-36.2 42 C-36.3 42.8 -36.1 44.4 -36.6 46.7 C-37.1 48.9 -38.4 53.7 -39.1 55.6 C-39.9 57.5 -40.6 57.6 -41.1 58 C-41.5 58.5 -41.6 58.3 -41.9 58.2 C-42.1 58.2 -42.4 57.9 -42.6 57.9 M-37.8 41.7 L-36.2 42 M-40.2 46.5 C-39.9 46.5 -38.8 46.7 -38.1 46.6 C-37.5 46.6 -36.7 46.3 -36.4 46.3 M-40.9 48.5 L-37 48.1 M-41.9 52.1 C-41.5 52.3 -40.3 53.1 -39.7 53.3 C-39.1 53.4 -38.4 53 -38.2 53 M-42.6 54.3 L-38.6 54.4 M-41.2 48.9 L-41 51.6 M-37.3 42.6 L-37.9 45.8 M-40.6 54.4 L-41.4 57.6
```

The same motif in its parts, for a figure that lights one part (Fig. 30 does):
- leaves, bud and stem: `M27.5 45.5 C27.6 45.3 27.9 44.4 28.2 44 C28.5 43.7 28.8 43.5…` (the first 4085 characters of `v-motif`)
- the front rosette's petals: begins `M2.8 55.2 C3 54.9 3.7 53.7 4.2 53.2 C4.7…`
- its centre ring: `M4.4 62.9A1.5 1.5 0 1 0 7.3 62.9A1.5 1.5 0 1 0 4.4 62.9Z`
- the rosette edge-on at the left: begins `M-42.4 57.6 C-42.5 57.2 -42.8 56.4 -42.7…`

Copy-ready example (a black vase at scale 0.56):
```
<g class="nbp-vase v-black" transform="translate(272.0 18.7) scale(0.560)"><path class="v-body" d="…v-body…"/><path class="v-lip" d="…v-lip…"/><path class="v-mouth" d="…v-mouth…"/><path class="v-band" d="…top border…"/><path class="v-band" d="…bottom border…"/><path class="v-band v-motif" d="…v-motif…"/></g>
```

## Each defect and what was done

Figure numbers are the round-1 review's; ids are given where the numbering moved.

| Defect | What was done |
|---|---|
| D9 | The vase and its band traced once from the 3072 × 4080 P1 original (above); in Fig. 30 (the band on the pot, on a light card), Fig. 1's nine vases, Fig. 2's inlaid pot and Fig. 3's shelf. Pushed first (900b3d8f) and messaged to the lead. |
| D18 | Fig. 2: all thirteen pieces traced again from the Drive originals at 1200 px: vessels as symmetric profiles measured row by row, figures as smoothed outlines (GrabCut on the original, the green sheet and maroon cloth seeded as background), each with its features drawn by hand from gridded crops: mouths, lips, ribs, feet, the Shivling's rim and pillar rings, the elephant's cloth, bosses, ear, eye and leg rings, Ganesh's ears, eyes and trunk, the figures' turbans, eyes, earrings, collars, the pipe and the drum, the owl's ears, eyes, beak, painted belly and spiral, the bank's slot and painted face, the painted vase's arch and niche figure. Black bodies carry a fixed pale rim (D8). The makers' names are gone from the labels and the table (D4). |
| D19 | Fig. 3: four table wares traced (a small cup on its saucer, a footed cup and a tumbler from the Centre's photograph of unfired pieces; a fired black plate from the film's step 14 still), each under the GI's word for it; the vases are dropped; the GI's other wares, never photographed, are named in one line. The shelf takes the traced vase. The elephant bank's caption drops the name (D2). |
| D29 | Fig. 4 is the storyboard's fallback: the two records' words as two typographic plates, no drawn wall; the Wikipedia matka note is cut (D1). |
| D30 | Fig. 6: the drawn roofline is dropped; the elephant from two sides (the side view was held and unplaced); no horse photograph exists, and the figure says so; the note runs full width under the pictures. |
| D74 | Fig. 2's 7-inch price note is cut; Fig. 69 is linked. |
| D38 | Chapter 5: 23 → 33 cited sentences, 13 → 16 works (two new A works: Gandon et al. 2020, PLOS ONE; Gandon et al. 2021, JAS Reports). Centring, opening, pulling, wall thinning, the pressure the potter can apply, wheel speeds and the 120 rpm threshold, the turning stick, the sutohi and chelni. |
| D39 | Fig. 24: three photographs from the Centre's film, each cropped to the hands and the work (no face, no body): a small pot in an open palm (step 1, 31:52), a slipped pot rubbed inside a cloth (step 5, 2:40.6), a turned bottle held in two hands (step 2, 0:06.4), each with its note. Hand tracings were tried in the first render and read as blobs, so the frames themselves are shown. The strike and the bhatti, which no usable frame shows, are a note linking Figs. 36 and 33. The five pins and the vase are gone. |
| D81 (Fig. 24) | The ")))" mark is gone. |
| Checks | Render 48479153277 measured two labels under 12 px (`#fig-sheen-survives`'s state labels, now `.lab` at 12 px; `#fig-band-read`'s markers, now r 36 at 44 px) and six thin dark strokes (`#fig-eye-hand-ear`'s hand outlines, gone with the photographs; `#fig-before-or-after`'s cells and rule; `#fig-sheen-survives`'s rims), all fixed. Fig. 2's "metal goes only on display" rule no longer wraps letter by letter, and Fig. 3's shelf picture fills its column. |
| D40 | Fig. 22: the eight grid photographs cropped to their tools, each scaled by its own inch grid, laid on one 0–9 inch ruler (SVG `<image>` of the 500 px files); the silhouettes and the eight repeated cards are gone. Lengths measured again: blades 7.9 in, cutting strip 8.3 (thread to 15), triangular blade 6.7, hooked scraper 7.0, kalaam 5.0, whetstone 6.7 by 2.1, sutuha ring 2.1, soft stone 1.3 by 1.3 (the round-1 table had 7.8, 6.6, 6.5, 4.9, 6.0, 2.0 and 1.2 by 0.9). The credit is the Centre's field team (D2). |
| D79 | Fig. 20: under each still, the matching step of the Centre's ten-step written process (ruled, dashed where none matches); at 1200 px the strip is five stills a row, the active one ringed. |
| D80 | Fig. 22's grid lines stop above each label row; Fig. 23's "a day" is lifted clear of "4 days or more". |
| D28 | Figs. 21 (drawing and photo side by side from 768 px), 22 (full width), 24 (three panels), 30, 32 and chapter 7's opener (the carving still cropped landscape, at the column's width). |
| D3 | Fig. 21 takes a new frame of the electric wheel with no person (step 1 at 31:44.5). The film stills that showed the person in the white shirt and lanyard, or any face, are cropped to the hands and the work: steps 2, 4, 6, 9 and 12 in Fig. 20, chapter 7's opener; Fig. 28 (whose two stills showed him) is cut. The potter-at-electric-wheel, shaping-top-of-clay-cone and pot-held-in-cloth pictures are deleted with their credits entries. |
| D2 | Deepak Prajapati is named only in Fig. 26's caption among my files. |
| D4 | No maker's name in any sentence, caption or label of mine: Fig. 2's labels and table, Fig. 31's "a Nizamabad potter's account to Ceramics Technical (2014)", Fig. 32's caption. |
| D5 | Fig. 25 draws only the act the sources state: the stone (traced from its grid photograph) pressed over the firm clay, rough ahead, smooth and shining behind; no flakes. The platelet reading is a dispute linked to Fig. 8. Notes: Dobbs's ghont pressed on the turning vessel, the second turn on the wheel as a lathe, the cutter, stone and cloth, oil on the stone, the NBPW leather finish. |
| D6 | Fig. 27 rests on Bose (1942) and the Wealth of India (1944), both naming Nizamabad: the surface made smooth shines after firing with no glaze; Saraswati's graphite-and-burnish black of Andhra and Maharashtra and the Current Science BSW reading as Indian kin. The re-applied shine (oil and bake again, the lacquer shine, lacquer while hot) is drawn as its own hatched highlight on the third vase, apart from the surviving shine. 750 °C is a phrase linking Fig. 34. The drawing sits on a light card (D8). |
| D11 | Chapter 6: 14 → 20 cited sentences, 12 → 15 works. Short of 24 by 4; searched and named in `research-fix1-wheel.md`. |
| D12 | Fig. 28 is cut: no close crops at one scale exist in the film, and both its stills showed the person of D3. |
| D82 | Chapter 6 opens on a new frame of step 5: hands working oil into a slipped pot, no face. Fig. 27's labels are rebuilt on separate lines. |
| D21 | Fig. 32: the band cropped from the full-size original (new picture `workshop-decorative-pot-band-close`), the four parts outlined at rest from the D9 tracing with numbered markers, a numbered HTML key under the photograph, and a dek about flowing lines and floral patterns (0a189a35). |
| D41 | Chapter 7: 23 → 28 cited sentences, 15 → 17 works: Nizamabad and Patan famous for engraving, the engraver's hands, crisp patterns cut leather-hard, Dobbs's naqqashi chisel and pebble, the potter's wife incising. |
| D83 | `#fig-four-tools` draws only two points, each in a lens: the kalaam's own point (traced from its grid photograph) held upright and the film's metal point (drawn from the step 6 still) held low; the needle, twig and pebble are named in a note, not drawn; each label on one line. The kalaam's length is only on Fig. 22's ruler (the traced bar above the lenses read as a blob at 1440 and is gone). |
| D8 | Figs. 27, 30 and 31 sit on a fixed light card with fixed inks; Fig. 2 and 3's black bodies carry a fixed pale rim; `#fig-sheen-survives`'s lip and mouth rims are 2 px; `#fig-before-or-after`'s black and empty cells carry no stroke and its rule is 2 px. |
| D1 | The one Wikipedia sentence in my chapters (the matka, Fig. 4) is cut. |

## Quick renders

| Run | Commit | Gates | Checks on my chapters |
|---|---|---|---|
| 48479153277 | 9ec9871b | all pass (104 figures, 812/812 citations, 143 sources, console 0, overflow none, accessibility clean, first load 1,415,724 bytes) | blank columns 0, small labels 2, small targets 0, thin dark strokes 6, told twice 2 (the opening's) |
| 48481182789 | 031d903f (after merging the craft branch) | all pass (105 figures, 821/821, 136 sources) | blank columns 0, small labels 0, small targets 0, thin dark strokes 0, told twice 2 (the opening's) |
| **48482609013** | **3205439a** (after merging the craft branch at 846716a9) | **all pass** (110 figures, 817/817 citations, 141 sources, console 0, overflow none, accessibility clean, first load 1,498,211 bytes, 3,977,244 after scrolling) | **blank columns 0, small labels 0, small targets 0, thin dark strokes 0; told twice 2, both the opening masthead's sanctioned repeats (f12eb825, c3e06062)** |

The last render's screens of chapters 2, 5, 6 and 7 were read at 1440 light and 360 light and dark: no collisions, no blank column, every picture shows its caption.

## Chapter counts (stitched page, before → after)

| Chapter | Cited sentences | Works | Target |
|---|---|---|---|
| 2, the work | 30 → 30 | 17 → 18 | held (its fix round asked for no new research) |
| 5, wheel and kharad | 23 → 33 | 13 → 18 | 30 sentences: met |
| 6, ghont and oil | 14 → 20 | 12 → 15 | 24 sentences: short by 4, a named gap in `research-fix1-wheel.md` |
| 7, nakkashi | 23 → 28 | 15 → 18 | 28 sentences: met |

Works counts after the merge include works other lanes' facts brought into the same figures' sources.

## What remains, and why

- Chapter 6 is 4 cited sentences short of 24: the readable A or B sources on burnishing in Indian black ware were searched (`research-fix1-wheel.md`, "Searched and not found") and the reachable ones are cited; seven proposals were refused for NOVELTY and not re-sent.
- New works of the page's own from this lane: 2 (Gandon et al. 2020 and 2021), plus the fire lane's two (Bose 1942, Wealth of India 1944) cited in Fig. 27; short of 6 by 2.
- Fig. 24 shows no strike and no bhatti check: no usable frame shows either, so they are one note linking their homes.
- Fig. 22's measured lengths differ from round 1's table (listed under D40); the new ones are read from each photograph's own inch grid.
- Fig. 27's two-line state labels sit 16 units apart so they do not touch at 360; at 1440 the gap looks loose.

## Tokens and minutes

About 5 hours of wall time across two sessions (one context compaction); token use not metered by the lane, roughly 2 to 3 million including image reads.

## For other lanes

- **fire** (`01-answer.html`): Fig. 1 already carries the traced vase (D9); keep the `d` attributes if Fig. 1 is redrawn.
- **fire** (`08-fire.html`): Fig. 37's title and Fig. 24's link to it now read "a test no recording holds"; Fig. 55 was traced from `workshop-film-potter-at-electric-wheel`, now deleted (D3), so retrace from an adult's still or draw hands and stool only.
- **people** (`19-differ.html`): `d6c2bbc9` (lacquer while hot) is now cited in its home, Fig. 27; the differ board should name it and link Fig. 27 rather than cite it again. `6053e60d` and `d0f32d6e` live in Fig. 27.
- **people** (`credits.json`): the field grid photographs and the film stills I placed are credited to the Centre in their captions; author lines are yours.
- **all lanes**: the vase paths are in "The traced vase" above and in `traced-vase.json`.

## For the lead

- `pictures.md` still lists the three deleted pictures (D3) and the uncropped stills; update it. New pictures of this lane, each in `credits.json`: `workshop-film-electric-wheel-and-motor` (Fig. 21), `workshop-film-oil-rubbed-into-slipped-pot` (chapter 6's opener), `workshop-decorative-pot-band-close` (`#fig-band-read`), `workshop-film-clay-pot-in-palm`, `workshop-film-rubbing-pot-in-cloth` and `workshop-film-turned-bottle-in-hands` (Fig. 24), all cropped to hands and work.
- Kept `workshop-decorative-pot-inlaid-band-vikash-prajapati` (P1 whole) for the people and silver lanes' Figs. 66 and 86; my `#fig-band-read` now places the band crop instead.
- **Fig. 3's table wares, for Fig. 52 (chapter 11):** traced, not measured, are four: a small cup on its saucer, a footed cup and a tumbler (the Centre's photograph of unfired pieces), and a fired black plate (the film's step 14 still). They sit in `02-work.html`'s `<ul class="gw-wares">`, each an inline SVG in the original photograph's pixel frame (its `viewBox` crops the piece; classes `wp-body`, `wp-feat`, `wp-mouth`, `wp-lip`); copy the `<svg>` whole. No glass apart from the tumbler, and no cooking pot, is photographed, so none is traced.
- **Names (the lead's ruling, 2026-12-10):** my four chapters and their scripts name no maker except Deepak Prajapati in Fig. 26's caption. Cleared since round 1: Fig. 2's labels and table, Fig. 6's caption, the band's title and desc ("one small pot"), `#fig-before-or-after`'s dek and its script's words ("a Nizamabad potter's account"). Left, with reason: "the Prajapati potters" (380f20f7) and "Brahma created the Prajapatis" (423c5957) in chapter 5 name the community, as the opening does, not a maker; the piece photographs' file names (`workshop-ganesh-money-bank-vivek-prajapati-*.jpg` and six more) carry names only in their paths and `credits.json` keys, which the lead is editing now, so renaming them is left to the lead to avoid a conflict. The visible "piece by …" credit lines come from `credits.json`.
- New works of this lane: 2 (Gandon et al. 2020 and 2021), plus the fire lane's Bose 1942 and Wealth of India 1944 cited in Fig. 27. Short of 6 by 2 (the readable A/B sources on Indian burnished ware were not reachable; see the research file).

## Sources for the lead

`source-classes.json`
```json
{
  "https://amu.hal.science/hal-03475151v1/file/Gandon%20Rotation%20Speed.pdf": {"kind": "journal article", "grade": "A", "group": "Journals and theses", "reason": "Peer-reviewed journal article (DOI 10.1016/j.jasrep.2021.102987), read at its author copy", "apart": false, "byline": "Enora Gandon, Thelma Coyle, Frédéric Pous, Franck Buloup and Reinoud J. Bootsma, Journal of Archaeological Science: Reports", "year": 2021},
  "https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0239362&type=printable": {"kind": "journal article", "grade": "A", "group": "Journals and theses", "reason": "Peer-reviewed journal article, CC BY", "apart": false, "byline": "Enora Gandon, Tetsushi Nonaka, John A. Endler, Thelma Coyle and Reinoud J. Bootsma, PLOS ONE", "year": 2020},
  "https://archive.org/stream/dli.ernet.27857/27857-Modern%20Pottery%20Manufacture_djvu.txt": {"kind": "book", "grade": "B", "group": "Books and monographs", "reason": "Technical book by a named author and publisher", "apart": false, "byline": "H. N. Bose, Ceramic Publishing House, Bhagalpur", "year": 1942},
  "https://archive.org/stream/in.ernet.dli.2015.46095/2015.46095.Wealth-Of-India--Pt-2_djvu.txt": {"kind": "reference work", "grade": "B", "group": "Museums and references", "reason": "Government reference work (CSIR)", "apart": false, "byline": "Council of Scientific and Industrial Research (B. N. Sastri, ed.)", "year": 1944}
}
```

`source-titles.json`
```json
{
  "https://amu.hal.science/hal-03475151v1/file/Gandon%20Rotation%20Speed.pdf": {"title": "A preliminary study of rotation velocity regulation in pottery wheel-throwing: fieldwork with Indian potters using the low-inertia kick-wheel", "byline": "Gandon, Coyle, Pous, Buloup and Bootsma, Journal of Archaeological Science: Reports", "year": 2021, "href": "https://doi.org/10.1016/j.jasrep.2021.102987"},
  "https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0239362&type=printable": {"title": "Traditional craftspeople are not copycats: potter idiosyncrasies in vessel morphogenesis", "byline": "Gandon, Nonaka, Endler, Coyle and Bootsma, PLOS ONE", "year": 2020, "href": "https://doi.org/10.1371/journal.pone.0239362"},
  "https://archive.org/stream/dli.ernet.27857/27857-Modern%20Pottery%20Manufacture_djvu.txt": {"title": "Modern Pottery Manufacture", "byline": "H. N. Bose", "year": 1942},
  "https://archive.org/stream/in.ernet.dli.2015.46095/2015.46095.Wealth-Of-India--Pt-2_djvu.txt": {"title": "The Wealth of India: Industrial Products, Part II", "byline": "Council of Scientific and Industrial Research", "year": 1944}
}
```

Dobbs's monograph (1895) and Saraswati's Pottery Techniques in Peasant India (1966) are held works; my new facts cite them at the addresses already held (`archive.org/stream/in.ernet.dli.2015.107101/...` and `ia600105.us.archive.org/.../tribal.potterytechnique0000baid_djvu.txt`).
