/** Update a seven segment display drawn by Lcd.astro. */
const MAP: Record<string, string> = {
  '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc',
  '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg',
};
export function showOnLcd(svg: SVGElement, wh: number) {
  const digits = String(wh).padStart(8, '0');
  svg.querySelectorAll<SVGGElement>('[data-digit]').forEach((g, i) => {
    const lit = MAP[digits[i]!] ?? '';
    for (const seg of g.children) (seg as SVGElement).style.opacity = lit.includes((seg as SVGElement).dataset.s!) ? '1' : '';
  });
}
