/**
 * Single source of truth for SPACED apps and their dedicated detail pages.
 * Add one entry here to publish an app card on #/ and its page at #/{id}.
 */
export const SPACED_APPS = [
  {
    id: 'calculator',
    route: 'calculator',
    name: 'SPACED / CALCULATOR',
    shortName: 'CALCULATOR',
    description: 'Exact decimal calculator with history.',
    lead: 'An ultra-lightweight, offline-first scientific calculator built with pure vanilla HTML, CSS, and JavaScript — zero UI frameworks, zero Firebase SDK bloat, and zero telemetry.',
    url: 'https://thalaivar96.github.io/spaced-calculator/',
    sourceUrl: 'https://github.com/thalaivar96/spaced-calculator',
    meta: [
      { label: 'V1.0.0', mono: true },
      { label: '[ He ]', mono: true, bordered: true },
      { label: 'VANILLA JS', mono: true },
      { label: 'OFFLINE PWA', mono: true },
    ],
    pillarsTitle: 'WHY IT EXISTS',
    pillars: [
      {
        title: 'ZERO FRAMEWORK OVERHEAD',
        desc: 'Runs on standard DOM APIs and @spaced/core (v1.5.0) instead of heavy UI libraries or 10 MB+ binaries.',
      },
      {
        title: 'EXACT BIGINT MATH',
        desc: 'Scaled decimal arithmetic powered by native BigInt so 0.1 + 0.2 equals 0.3 exactly, with zero eval().',
      },
      {
        title: 'PRIVACY FIRST',
        desc: 'Zero analytics or tracking. Firestore REST accounts with optional history sync that stays off by default.',
      },
    ],
    sections: [
      {
        id: 'features',
        title: 'FEATURES',
        count: '8 CAPABILITIES',
        type: 'grid',
        items: [
          {
            title: 'REAL-TIME EXPRESSION ENGINE',
            desc: 'Evaluates live as you type with full operator precedence (+, −, ×, ÷, ^, !, %, ±) and live Undefined handling for invalid domains.',
          },
          {
            title: 'ANS RECALL TOKEN',
            desc: 'Tap ANS to insert the previous result (persists across AC). Saved history entries expand Ans concretely so recalls stay self-contained.',
          },
          {
            title: 'SMART CLIPBOARD PASTE',
            desc: 'Ctrl+V / Cmd+V strips commas, spaces, currency symbols, and =, normalizing operators, brackets, and function names like sqrt, asin, and pi.',
          },
          {
            title: 'COLLAPSIBLE SCIENTIFIC KEYPAD',
            desc: 'Clean basic pad by default; SCI + / SCI − reveals parentheses, implicit multiplication, 2ND inverse toggle, π, e, ^, !, and DEG / RAD.',
          },
          {
            title: 'TAP-TO-EDIT CURSOR',
            desc: 'Place the caret anywhere to edit digits in place, delete multi-character tokens like sin( in one backspace, and scroll long expressions freely.',
          },
          {
            title: 'HIGH PRECISION (HP) MODE',
            desc: 'Quick display badge toggle for up to 64 input digits, 40 exact fractional digits (+, −, ×, ÷, √, π, e), and exact factorials up to 500! (trig/log remain bounded float).',
          },
          {
            title: 'HISTORY & INSTANT UNDO',
            desc: 'Stores up to 50 entries with DD/MM/YYYY · h:mm AM/PM timestamps, full expression/mode recall, single-item delete, and CLEAR with UNDO.',
          },
          {
            title: 'MONOCHROME & INFINITY SPACE',
            desc: 'Dark-first with Light toggle and Space Mono tabular numerals. Uses InfinitySpace on sign-in with an optional Settings toggle (off by default inside the app).',
          },
        ],
      },
      {
        id: 'shortcuts',
        title: 'KEYBOARD SHORTCUTS',
        type: 'table',
        columns: ['KEY', 'ACTION'],
        rows: [
          ['0–9, .', 'Insert digit or decimal'],
          ['+, -, *, /, ^, !', 'Insert operator or factorial'],
          ['(, )', 'Insert parenthesis'],
          ['%', 'Percent'],
          ['Enter / =', 'Evaluate (repeat to reapply last operation)'],
          ['Ctrl+V / Cmd+V', 'Smart paste expression from clipboard'],
          ['Backspace', 'Delete atom before cursor'],
          ['ArrowLeft / ArrowRight', 'Move cursor through expression'],
          ['Escape', 'Clear (AC)'],
        ],
      },
      {
        id: 'roadmap',
        title: 'RELEASE STATUS ROADMAP',
        type: 'status',
        items: [
          {
            badge: '[ H ]',
            title: 'PROTOTYPE',
            desc: 'Initial build.',
            current: false,
          },
          {
            badge: '[ He ]',
            title: 'ALPHA · V1.0.0',
            desc: 'Current lightweight testable build with scientific keypad, cursor editing, history, and optional 40-digit HP mode.',
            current: true,
          },
          {
            badge: '[ C ]',
            title: 'CORE',
            desc: 'Planned after full native Android implementation.',
            current: false,
          },
        ],
      },
    ],
  },
  {
    id: 'tasks',
    route: 'tasks',
    name: 'SPACED / TASKS',
    shortName: 'TASKS',
    description: 'Goals, habits and to-dos with an activity heat-map.',
    lead: 'A calm, monochrome habit, goal, and to-do tracker built to turn long-term ambitions into realistic daily execution while keeping everyday errands out of the way.',
    url: 'https://thalaivar96.github.io/spaced-tasks/',
    sourceUrl: null,
    meta: [
      { label: '4-TAB WORKFLOW', mono: true },
      { label: '4:00 AM DAY', mono: true },
      { label: 'OFFLINE FIRST', mono: true },
      { label: 'LOCAL + CLOUD SYNC', mono: true },
    ],
    pillarsTitle: 'DESIGN PHILOSOPHY',
    pillars: [
      {
        title: 'PURE MONOCHROME SURFACES',
        desc: 'Dark-first (#0E0E0E) with an instant Light mode (#F4F4F4). Zero gradients, zero drop shadows, zero neon glow, and zero clutter.',
      },
      {
        title: 'HAIRLINE HIERARCHY',
        desc: 'Crisp 1px borders and intentional whitespace separate sections and rows instead of stacked wireframe cards.',
      },
      {
        title: 'TABULAR PRECISION',
        desc: 'Inter titles paired with Space Mono tabular numerals for counts, minute budgets, and DD/MM/YYYY dates.',
      },
    ],
    sections: [
      {
        id: 'strengths',
        title: 'CORE STRENGTHS',
        count: '5 PILLARS',
        type: 'grid',
        items: [
          {
            title: 'GOALS VS. EVERYDAY TO-DOS',
            desc: 'Goals drive milestones, budgets, and the Activity heat-map. Quick errands stay separate so they never skew habit analytics, and completed to-dos auto-clear after 24 hours.',
          },
          {
            title: '4:00 AM LOGICAL DAY',
            desc: 'Night owls aren’t penalized at midnight. Completions logged between 00:00 and 03:59 local time count toward the previous logical day.',
          },
          {
            title: 'SMART TASK CADENCES',
            desc: 'ONCE carries forward until checked off, DAILY avoids guilt piles by recording missed days honestly, and WEEKLY (1–6/wk) hides once the Monday–Sunday target is met.',
          },
          {
            title: 'AI PLANNING & REPLANNING',
            desc: 'Gemini asks 4–6 tailored questions to build realistic schedules or reshape remaining work without wiping history. Manual JSON import works without an API key.',
          },
          {
            title: 'INSTANT UNDO & IMMUTABLE HISTORY',
            desc: 'Every toggle, delete, or replan runs immediately against local storage with an UNDO toast. Activity logs preserve task titles, goal titles, and minutes as originally completed.',
          },
        ],
      },
      {
        id: 'workflow',
        title: '4-TAB WORKFLOW',
        type: 'table',
        columns: ['TAB', 'ROLE & CAPABILITIES'],
        rows: [
          [
            'TODAY',
            'Daily Cockpit — Shows today’s scheduled Goal tasks grouped by Goal with done/minute totals, plus a TO-DO section for pinned or due/overdue items.',
          ],
          [
            'TO-DO',
            'Quick Capture & Backlog — Inline quick-add with Pin to Today, OPEN/DONE filters, PINNED/DUE, UPCOMING, and INBOX groups, DD/MM/YYYY due dates, Move to Goal, and 24-hour auto-clear.',
          ],
          [
            'GOALS',
            'Long-Term Structure — Active/Archived filtering, inline goal editing, ordered milestones, numeric + bar progress to deadline, and Create Plan / Replan.',
          ],
          [
            'ACTIVITY',
            'Consistency & Audit — Rolling 52-week monochrome heat-map (3 four-month pages or single 12-month slide), day drill-down with DONE timestamps and MISSED / PENDING items, and per-log delete with UNDO.',
          ],
        ],
      },
      {
        id: 'settings-sync',
        title: 'SETTINGS & SYNC',
        type: 'grid',
        items: [
          {
            title: 'APPEARANCE & DISPLAY',
            desc: 'Toggle Dark/Light theme, optional InfinitySpace Canvas backdrop (off by default in the workspace; active on login), and 4-month paginated or 12-month heat-map view.',
          },
          {
            title: 'LOCAL-FIRST STORAGE',
            desc: 'Immediate reads and writes to localStorage per signed-in username so daily execution works smoothly offline as an installable PWA.',
          },
          {
            title: 'OPTIONAL CLOUD SYNC',
            desc: 'Last-Write-Wins (updatedAt) REST sync for Goals, Tasks, and Logs (/tasks/store) plus isolated To-Dos (/tasks/todos) and RTDB preferences. Toggle anytime or tap SYNC NOW.',
          },
        ],
      },
    ],
  },
];

export function getAppByRoute(route) {
  return SPACED_APPS.find((app) => app.route === route) || null;
}
