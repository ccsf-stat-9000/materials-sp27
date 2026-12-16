// flexible-exercise.mjs
//
// A MyST plugin that provides "prompt" and "expanded-response" directives which
// behave like MyST's built-in exercise/solution directives (numbered callout
// boxes, optional titles, dropdown/hidden answers, cross-referencing,
// "Expanded Response to Prompt N" linking) but let you choose the displayed
// word yourself instead of being stuck with "Exercise" / "Solution".
//
// ---------------------------------------------------------------------------
// Change these two words to relabel every box in your whole project at once:
const WORD = {
  prompt: 'Prompt',
  response: 'Expanded Response',
};

// Set the MYST_HIDE_SOLUTIONS environment variable to "1" (or "true") before
// running `myst build` to omit every expanded-response box entirely -- e.g.:
//
//   MYST_HIDE_SOLUTIONS=1 myst build disc02.md --typst -o exports/disc02_student.pdf
//
// Run the same build again without the variable set (or with it set to "0")
// to get the normal copy with expanded responses included. This makes it easy
// to produce a "student" (no expanded responses) PDF alongside the regular one.
const HIDE_SOLUTIONS = ['1', 'true'].includes(
  String(process.env.MYST_HIDE_SOLUTIONS ?? '').toLowerCase(),
);
// ---------------------------------------------------------------------------

// Automatic numbering, per file and per word.
//
// MyST calls a directive's run() once per parse, in top-to-bottom document
// order, and re-parses a file both (a) more than once within a single build
// (e.g. once while resolving cross-file references, again when exporting)
// and (b) fresh, every time the file changes during a live `myst start`
// session. We need the SAME numbers in case (a), but freshly recomputed
// numbers in case (b) -- otherwise adding/removing/reordering a prompt in a
// live session leaves stale numbers until the dev server is restarted.
//
// Both cases are handled by noticing that within one parse pass, directive
// source line numbers only increase. So: track the last line number seen
// per file, and whenever a new line number is NOT greater than the last one
// we saw, that means a fresh pass just started (either identical content
// re-parsed, or the file changed and moved back to the top) -- reset that
// file's counters and count up from zero again. Re-parsing unchanged
// content this way still reproduces the same numbers, since the same
// prompts appear in the same order; re-parsing changed content produces
// numbers that match what's actually in the file right now.
const lastLineSeen = new Map(); // filePath -> line number of the last directive seen
const fileCounts = new Map(); // filePath -> Map<word, count>

function notePosition(filePath, line) {
  const prevLine = lastLineSeen.get(filePath);
  if (prevLine === undefined || line <= prevLine) {
    fileCounts.set(filePath, new Map());
  }
  lastLineSeen.set(filePath, line);
}

function nextNumber(filePath, word) {
  const counts = fileCounts.get(filePath) ?? new Map();
  const n = (counts.get(word) ?? 0) + 1;
  counts.set(word, n);
  fileCounts.set(filePath, counts);
  return n;
}

// label -> { word, number } for "expanded-response" to look up what it answers.
const registry = new Map();

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function textNode(value) {
  return { type: 'text', value };
}

const commonOptions = {
  label: {
    type: String,
    doc: 'Label for cross-referencing, e.g. `[](#my-label)`.',
  },
  class: {
    type: String,
    doc: 'Extra CSS classes, e.g. `dropdown` to make the box collapsible.',
  },
  word: {
    type: String,
    doc: 'Override the display word for just this one instance.',
  },
  numbered: {
    type: Boolean,
    doc: 'Set to `false` to turn off automatic numbering for this instance.',
  },
  number: {
    type: String,
    doc: 'Explicitly set the number/enumerator shown, instead of auto-incrementing.',
  },
  icon: {
    type: Boolean,
    doc: 'Set to `true` to show an icon on the box (hidden by default).',
  },
  open: {
    type: Boolean,
    doc: 'Make the box collapsible (like adding `:class: dropdown`). `true` starts it open, `false` starts it collapsed.',
  },
};

function withDropdownOption(data, classes) {
  if (typeof data.options?.open === 'boolean' && !classes.includes('dropdown')) {
    classes.push('dropdown');
  }
  return classes;
}

const promptDirective = {
  name: 'prompt',
  alias: ['question', 'exercise-flex'],
  doc: `A numbered callout box, like MyST's built-in exercise directive, but the word "${WORD.prompt}" is configurable. Edit WORD.prompt at the top of flexible-exercise.mjs to relabel every instance, or pass :word: to override just one.`,
  arg: {
    type: 'myst',
    doc: 'Optional subtitle, shown in parentheses after the number.',
  },
  options: commonOptions,
  body: {
    type: 'myst',
    doc: 'The prompt content.',
  },
  run(data, vfile) {
    const word = data.options?.word ?? WORD.prompt;
    const label = data.options?.label;
    const identifier = label ? slugify(label) : undefined;

    const filePath = vfile?.path ?? '';
    const line = data.node?.position?.start?.line ?? 0;
    notePosition(filePath, line);

    const numbered = data.options?.numbered !== false;
    const number = data.options?.number ?? (numbered ? nextNumber(filePath, word) : undefined);

    if (identifier) registry.set(identifier, { word, number });

    const titleChildren = [textNode(word)];
    if (number != null) titleChildren.push(textNode(` ${number}`));
    if (data.arg) {
      titleChildren.push(textNode(' ('), ...data.arg, textNode(')'));
    }

    const classes = withDropdownOption(data, [
      'myst-flexible-box',
      'myst-prompt',
      data.options?.class,
    ]);
    const admonition = {
      type: 'admonition',
      // IMPORTANT: MyST's PDF/typst export silently drops the entire content
      // of an admonition whose `kind` isn't one of its recognized values
      // (note/tip/warning/etc.) -- it only logs "Unknown admonition kind",
      // no error, so the missing content is easy to miss until you actually
      // read the PDF. `kind` doesn't affect the displayed title text (that's
      // fully controlled by our own titleChildren above), only which
      // built-in color scheme non-website exports pick, so 'note' is a safe,
      // invisible default here.
      kind: 'note',
      class: classes.filter(Boolean).join(' '),
      label,
      identifier,
      children: [{ type: 'admonitionTitle', children: titleChildren }, ...(data.body ?? [])],
    };
    if (data.options?.icon !== true) admonition.icon = false;
    if (data.options?.open === true) admonition.open = true;
    return [admonition];
  },
};

const expandedResponseDirective = {
  name: 'expanded-response',
  alias: ['sample-response', 'answer', 'response', 'solution-flex'],
  doc: `A callout box for an expanded response, linked to the "prompt" it answers by label (like MyST's built-in solution directive). Add :class: dropdown to hide it until clicked.`,
  arg: {
    type: String,
    doc: 'The label of the prompt this answers, e.g. `prompt-triangle`.',
  },
  options: commonOptions,
  body: {
    type: 'myst',
    doc: 'The expanded response content.',
  },
  run(data, vfile) {
    if (HIDE_SOLUTIONS) return [];

    const word = data.options?.word ?? WORD.response;
    const label = data.options?.label;
    const identifier = label ? slugify(label) : undefined;

    const line = data.node?.position?.start?.line ?? 0;
    notePosition(vfile?.path ?? '', line);

    const targetKey = data.arg ? slugify(data.arg) : undefined;
    const target = targetKey ? registry.get(targetKey) : undefined;

    const titleChildren = [textNode(word)];
    if (target) {
      titleChildren.push(textNode(` to ${target.word}`));
      if (target.number != null) titleChildren.push(textNode(` ${target.number}`));
    } else if (data.arg) {
      // Referenced prompt not found (e.g. wrong label, or it appears later
      // in the document) -- fall back gracefully instead of crashing.
      titleChildren.push(textNode(` (${data.arg})`));
    }

    const classes = withDropdownOption(data, [
      'myst-flexible-box',
      'myst-expanded-response',
      data.options?.class,
    ]);
    const admonition = {
      type: 'admonition',
      // IMPORTANT: MyST's PDF/typst export silently drops the entire content
      // of an admonition whose `kind` isn't one of its recognized values
      // (note/tip/warning/etc.) -- it only logs "Unknown admonition kind",
      // no error, so the missing content is easy to miss until you actually
      // read the PDF. `kind` doesn't affect the displayed title text (that's
      // fully controlled by our own titleChildren above), only which
      // built-in color scheme non-website exports pick, so 'note' is a safe,
      // invisible default here.
      kind: 'note',
      class: classes.filter(Boolean).join(' '),
      label,
      identifier,
      children: [{ type: 'admonitionTitle', children: titleChildren }, ...(data.body ?? [])],
    };
    if (data.options?.icon !== true) admonition.icon = false;
    if (data.options?.open === true) admonition.open = true;
    return [admonition];
  },
};

// Content for the instructor copy only (for example, learning objectives).
// Dropped from student copies, like expanded responses.
const instructorOnlyDirective = {
  name: 'instructor-only',
  doc: 'Content shown only in instructor copies. Dropped when MYST_HIDE_SOLUTIONS is set.',
  body: {
    type: 'myst',
    doc: 'The instructor-only content.',
  },
  run(data) {
    if (HIDE_SOLUTIONS) return [];
    return data.body ?? [];
  },
};

const plugin = {
  name: 'Flexible Prompt/Expanded Response boxes',
  directives: [promptDirective, expandedResponseDirective, instructorOnlyDirective],
};

export default plugin;
