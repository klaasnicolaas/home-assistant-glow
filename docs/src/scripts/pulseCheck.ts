// Only the outcome survives a reload. A baseline is valid for one uninterrupted check.
export type Comparison =
  | { kind: 'skipped' | 'interrupted' | 'quiet' | 'short' }
  | { kind: 'pending' | 'match' | 'mismatch'; flashes: number; pulses: number };

export const messages = {
  skipped: ['Pulse check skipped', 'You can compare the counts later without reinstalling Glow.'],
  interrupted: ['Check interrupted', 'After a restart or lost connection, start again with a fresh counter reading.'],
  quiet: ['No flashes to compare', 'Try again when the meter light is flashing.'],
  short: ['Too few flashes to compare', 'Try again with at least 10 flashes.'],
  pending: ['Confirm the comparison', 'Does Glow count one pulse for every flash on your meter?'],
  match: ['The counts matched', 'Glow counted one pulse per flash during this check. This cannot verify the meter’s accuracy.'],
  mismatch: ['The counts differ', 'A flash near the start or end can shift the count by one. Check the sensor position and try again.'],
} as const;

export function validComparison(value?: Comparison): value is Comparison {
  if (!value || typeof value !== 'object' || !Object.hasOwn(messages, value.kind)) return false;
  if (!('pulses' in value)) return ['short', 'quiet', 'skipped', 'interrupted'].includes(value.kind);
  return Number.isSafeInteger(value.flashes) && value.flashes >= 10 &&
    Number.isSafeInteger(value.pulses) && value.pulses >= 0 &&
    (value.flashes === value.pulses ? ['match', 'pending'].includes(value.kind) : value.kind === 'mismatch');
}

export function tally(result: Comparison) {
  return 'pulses' in result ? `${result.flashes} meter flashes · ${result.pulses} accepted pulses` : '';
}

export function pulseCheck(root: HTMLElement, change: (result: Comparison) => void) {
  const find = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const start = root.querySelector<HTMLFormElement>('[data-start-count]')!;
  const compare = root.querySelector<HTMLFormElement>('[data-compare]')!;
  const feedback = find('[data-feedback]');
  const help = root.querySelector('details')!;
  let baseline: number | undefined;
  let result: Comparison | undefined;

  function reset() {
    baseline = undefined;
    start.reset();
    compare.reset();
    help.open = false;
  }

  function show(value?: Comparison) {
    result = value;
    const counting = baseline !== undefined;
    const finished = !!value && value.kind !== 'skipped' && !counting;
    find('[data-begin]').hidden = counting || finished;
    find('[data-counting]').hidden = !counting;
    feedback.hidden = !finished;
    find('[data-skip]').hidden = value?.kind === 'match';
    if (value && finished) {
      find('[data-tally]').textContent = tally(value);
      find('[data-verdict]').textContent = messages[value.kind][1];
      find('[data-agree]').hidden = value.kind !== 'pending';
      help.open = value.kind === 'mismatch';
    }
  }

  function finish(value: Comparison) {
    reset();
    change(value);
    feedback.focus();
  }

  start.onsubmit = (event) => {
    event.preventDefault();
    baseline = start.querySelector('input')!.valueAsNumber;
    // A reload or navigation during the check must never resume a stale baseline.
    change({ kind: 'interrupted' });
    find('[data-instruction]').focus();
  };
  compare.onsubmit = (event) => {
    event.preventDefault();
    const flashes = compare.querySelector<HTMLInputElement>('[name=flashes]')!.valueAsNumber;
    const end = compare.querySelector<HTMLInputElement>('[name=ending]')!.valueAsNumber;
    if (baseline === undefined || end < baseline) return finish({ kind: 'interrupted' });
    if (flashes < 10) return finish({ kind: flashes ? 'short' : 'quiet' });
    const pulses = end - baseline;
    finish({ kind: flashes === pulses ? 'pending' : 'mismatch', pulses, flashes });
  };
  find('[data-interrupted]').onclick = () => finish({ kind: 'interrupted' });
  find('[data-agree]').onclick = () => {
    if (result?.kind === 'pending') finish({ ...result, kind: 'match' });
  };
  find('[data-retry]').onclick = () => {
    reset();
    change({ kind: 'skipped' });
    start.querySelector('input')!.focus();
  };
  return { reset, show };
}
