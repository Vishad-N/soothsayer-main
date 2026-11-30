/* The three examples in the second paragraph of /predictive-analytics, each in a different shape:
   ranked customers, wear approaching a limit, and options with their ranges. Illustrative, with no words
   or figures in the drawing. Classes are styled in components/predictive/predictive.css. */

const delay = (s: number) => `style="--d:${s.toFixed(2)}s"`;

/* [value so far, predicted lifetime value], ranked by the prediction. The first has spent little yet. */
const CUSTOMERS = [[72, 280], [158, 244], [58, 198], [112, 158], [44, 118], [66, 90]];

function customers(): string {
  return CUSTOMERS.map(([soFar, total], i) => {
    const y = 22 + i * 36, top = i < 2 ? " top" : "";
    return `<g class="person${top}"><circle cx="24" cy="${y + 2}" r="5"/><path d="M14 ${y + 18} a10 9 0 0 1 20 0Z"/></g>`
      + `<rect class="ahead pa-grow${top}" ${delay(0.15 + i * 0.06)} x="52" y="${y + 1}" width="${total}" height="16" rx="8"/>`
      + `<rect class="so-far pa-grow" ${delay(i * 0.06)} x="52" y="${y + 1}" width="${soFar}" height="16" rx="8"/>`;
  }).join("");
}

function failure(): string {
  return '<rect class="window pa-in" style="--d:1s" x="260" y="26" width="58" height="190" rx="6"/>'
    + '<line class="floor" x1="20" x2="340" y1="216" y2="216"/>'
    + '<line class="limit" x1="20" x2="340" y1="62" y2="62"/>'
    + '<line class="now" x1="188" x2="188" y1="30" y2="216"/>'
    + '<path class="wear pa-draw" pathLength="1" d="M20 198 C36 190 46 202 62 194 S92 196 108 186 S136 186 150 174 S174 166 188 154"/>'
    + '<path class="next pa-in" style="--d:.7s" d="M188 154 C228 128 262 98 289 62 L306 36"/>'
    + '<path class="chance pa-in" style="--d:1.15s" d="M236 216 C266 216 270 176 289 176 S312 216 342 216Z"/>'
    + '<circle class="today" cx="188" cy="154" r="6"/><circle class="breach pa-in" style="--d:1.15s" cx="289" cy="62" r="7"/>';
}

/* [x, highest, lowest, expected] */
const OPTIONS = [[48, 124, 196, 160], [114, 82, 188, 126], [180, 36, 112, 72], [246, 44, 206, 110], [312, 140, 180, 160]];
const BEST = 2;

function investments(): string {
  return '<line class="floor" x1="20" x2="340" y1="216" y2="216"/>'
    + OPTIONS.map(([x, high, low, mid], i) => {
      const best = i === BEST ? " best" : "";
      return `<g class="option pa-in${best}" ${delay(i * 0.08)}><rect x="${x - 13}" y="${high}" width="26" height="${low - high}" rx="13"/>`
        + `<circle cx="${x}" cy="${mid}" r="7"/></g>`;
    }).join("")
    + `<circle class="pick pa-in" style="--d:.7s" cx="${OPTIONS[BEST][0]}" cy="${OPTIONS[BEST][3]}" r="16"/>`;
}

export interface PredictiveExample {
  /** New wording, taken from phrases in the paragraph; needs client approval. */
  title: string;
  art: string;
  /** What the drawing says, for people who cannot see it. */
  label: string;
  keys: [mark: string, text: string][];
}

const svg = (body: string) => `<svg viewBox="0 0 360 240">${body}</svg>`;

export const PREDICTIVE_EXAMPLES: PredictiveExample[] = [
  {
    title: "Customer lifetime value", art: svg(customers()),
    label: "Illustration: customers ranked by predicted value. The highest has spent little so far.",
    keys: [["k-past", "Value so far"], ["k-range", "Predicted value"]],
  },
  {
    title: "Asset failure", art: svg(failure()),
    label: "Illustration: wear rising towards a failure limit, with the period when it is likely to cross marked.",
    keys: [["k-past", "Wear so far"], ["k-limit", "Failure limit"], ["k-range", "Likely failure window"]],
  },
  {
    title: "Return on investment", art: svg(investments()),
    label: "Illustration: five investments, each with an expected return and a range of outcomes. The highest expected return is circled.",
    keys: [["k-dot", "Expected return"], ["k-range", "Range of outcomes"], ["k-ring", "Highest expected"]],
  },
];
