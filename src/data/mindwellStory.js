// MindWell case study, written from the full case-study document.
// Block types are rendered by components/work/Story.jsx.
export const MINDWELL_STORY = {
  lede:
    'Most wellness apps stress people out before they help, with streak counters, loud notifications, and clinical screens. I wanted a check-in that feels like a quiet conversation with yourself.',
  sections: [
    {
      id: 'brief', phase: 'discover', n: '01', toc: 'Project brief', title: 'Project brief',
      blocks: [
        { t: 'p', v: 'MindWell is a personal UX/UI project about a calmer mood check-in and journaling experience. I worked end to end: discovery, interaction design, visual design, microcopy, and the prototype.' },
        { t: 'p', v: 'The goal was to help someone check in with themselves, and come back later, with the interaction feeling like a quiet moment. The scope is that check-in and reflection experience.' },
        { t: 'p', v: 'Students and young adults dealing with everyday stress were the people I designed for. Another product competing for attention felt like the wrong shape. The check-in had to be simple enough, and emotionally safe enough, that coming back would feel possible.' },
        { t: 'pair',
          left: { title: 'What I was reacting to', items: ['Streak counters', 'Pushy notifications', 'Clinical, dense screens'] },
          right: { title: 'MindWell’s direction', items: ['Showing up is enough', 'A quiet, warm tone', 'One thing to do at a time'] } },
        { t: 'note', v: 'That comparison was the brief I started with. The audit and the conversations are where it gets examined.' },
        { t: 'h', v: 'What I assumed people struggle with' },
        { t: 'list', v: ['Keeping up habits', 'Tracking how they feel', 'Finding resources', 'Staying motivated to engage'] },
        { t: 'p', v: 'A resource directory was on that early list. It stayed out of this prototype so the home screen could keep a single primary action. Finding support is a different job from checking in, and it needs its own design.' },
      ],
    },
    {
      id: 'question', phase: 'discover', n: '02', toc: 'Research question', title: 'Research question',
      blocks: [
        { t: 'pull', v: 'What makes starting, and returning to, a wellness check-in feel demanding?' },
        { t: 'p', v: 'Four objectives shaped the methods:' },
        { t: 'olist', v: ['Understand barriers to starting a check-in.', 'Explore reactions to reminders, streaks, and progress feedback.', 'Identify what makes reflection prompts feel manageable.', 'Understand how language influences perceived pressure.'] },
        { t: 'p', v: 'Those objectives are why the work started with a competitive audit and conversations about past use, before any visual system.' },
      ],
    },
    {
      id: 'audit', phase: 'research', n: '03', toc: 'Competitive audit', title: 'Competitive audit',
      blocks: [
        { t: 'p', v: 'I audited the check-in and journaling flow with emotional safety in mind, and compared four wellness products: Daylio, Reflectly, Headspace, and Apple Health. I looked at entry points, check-in flows, content density, progress feedback, and tone of voice.' },
        { t: 'chips', label: 'Compared', v: ['Daylio', 'Reflectly', 'Headspace', 'Apple Health'] },
        { t: 'p', v: 'Three patterns kept showing up in my notes. Participation was often tied to streaks or unbroken activity. Some screens used a clinical, dashboard-like presentation. And the number of available actions made the starting point hard to see.' },
        { t: 'note', v: '“Clinical” and “overwhelming” are my assessments from using the products. They are not quotes from participants.' },
        { t: 'table', head: ['Dimension', 'What I examined', 'How it informed MindWell'], rows: [
          ['Entry point', 'What action receives the most emphasis?', 'Make check-in the clearest starting point'],
          ['Task complexity', 'How many decisions precede completion?', 'Keep the core task short'],
          ['Information density', 'How much appears at once?', 'Reduce competing content'],
          ['Engagement mechanics', 'How are participation and gaps represented?', 'Explore progress without streak loss'],
          ['UX writing', 'Does the copy invite, instruct, or evaluate?', 'Use welcoming, optional language'],
          ['Reflection', 'How much writing is expected?', 'Allow a check-in without journaling'],
        ] },
      ],
    },
    {
      id: 'conversations', phase: 'research', n: '04', toc: 'Conversations', title: 'Qualitative conversations',
      blocks: [
        { t: 'p', v: 'I talked with peers who manage everyday stress. We talked about wellness apps they had tried, moments they stopped, and what made returning feel comfortable or uncomfortable. I’m calling the method informal exploratory conversations. I used a loose question guide and followed what people had actually done. This was not a formal interview study.' },
        { t: 'questions', v: [
          'Tell me about the last time you tried a journaling or mood-tracking app.',
          'Walk me through what you did when you opened it.',
          'Was there a point when you stopped? What was happening?',
          'What was it like to return after a break?',
          'Tell me about a prompt you found difficult to answer.',
        ] },
        { t: 'p', v: 'The questions ask about past behavior and concrete moments. That gave me more useful context than asking whether someone liked the idea of MindWell.' },
      ],
    },
    {
      id: 'synthesis', phase: 'research', n: '05', toc: 'Synthesis', title: 'Synthesis',
      blocks: [
        { t: 'p', v: 'I reviewed the notes and grouped them into preliminary themes. I’m not calling that a finished affinity diagram: every note was not posted with its source on a wall. These are the patterns the notes supported, plus the design implications I took from them.' },
        { t: 'table', head: ['Preliminary theme', 'Design implication'], rows: [
          ['Too many starting options', 'Establish one primary call to action'],
          ['Reflection requires effort', 'Offer short prompts and optional writing'],
          ['Missed days create discomfort', 'Avoid punitive return messages'],
          ['Tone affects comfort', 'Review microcopy alongside layout'],
        ] },
        { t: 'p', v: 'The same notes pointed at three working rules:' },
        { t: 'list', v: ['Simplicity matters, so the starting point has to be obvious.', 'Emotional safety matters, so language and return states get designed with the layout.', 'Consistency is hard to keep, so a gap cannot be treated as a failure.'] },
      ],
    },
    {
      id: 'problem', phase: 'define', n: '06', toc: 'Problem and hypothesis', title: 'Problem and hypothesis',
      blocks: [
        { t: 'statement', label: 'Problem', v: 'People experiencing everyday stress need an approachable way to check in, because complex choices and demanding prompts can make starting feel difficult.' },
        { t: 'statement', label: 'How might we', v: 'How might we support a meaningful check-in while minimizing effort and pressure?' },
        { t: 'statement', label: 'Hypothesis', v: 'A clear primary action, optional reflection, and welcoming language could make the check-in feel more approachable.' },
        { t: 'note', v: 'This is something to evaluate. The prototype explores it. It does not prove it.' },
      ],
    },
    {
      id: 'principles', phase: 'define', n: '07', toc: 'Principles', title: 'Principles and what earned a place',
      blocks: [
        { t: 'p', v: 'I translated the themes into principles, then used the principles to decide what belonged in the core flow.' },
        { t: 'table', head: ['Principle', 'Resulting decision'], rows: [
          ['Reduce cognitive load', 'One clear primary action per screen'],
          ['Preserve autonomy', 'Let people skip reflection'],
          ['Support returning', 'Welcome people without emphasizing missed days'],
          ['Make reflection approachable', 'Use short, understandable prompts'],
          ['Maintain readability', 'Keep a clear hierarchy and check contrast'],
        ] },
        { t: 'h', v: 'What earned a place' },
        { t: 'defs', v: [
          ['Mood selection', 'The check-in has to be possible before any writing. One feeling, with a visible selected state.'],
          ['One journal step', 'Reflection was the effortful part. A single short prompt, tied to the feeling, can be saved or skipped. There is one journaling section, not a second product inside the check-in.'],
          ['Past check-ins', 'People wanted to notice patterns. The record is available from a quiet link, and it is never a required step. It lists mood, time, and an optional note. It does not score the week.'],
        ] },
        { t: 'h', v: 'What stayed out' },
        { t: 'list', v: ['Streak counters and missed-day warnings.', 'Push reminders.', 'A resource hub on the home screen.', 'Scores, ranked charts, and clinical labels.'] },
      ],
    },
    {
      id: 'tasks', phase: 'design', n: '08', toc: 'Task analysis', title: 'Task analysis',
      blocks: [
        { t: 'p', v: 'I broke the check-in into its essential tasks and mapped the optional paths beside the direct one.' },
        { t: 'steps', v: [
          ['Entry', 'Find where to start', 'The check-in action is the only prominent control.'],
          ['Mood', 'Express a feeling', 'Each feeling has a clear label, and the selected state is visible without relying on color alone.'],
          ['Reflection', 'Decide whether to write', 'Continuing and skipping are both visible. Leaving the note blank still completes the check-in.'],
          ['Journal', 'Write if you want', 'One text field. One prompt. A sentence is enough.'],
          ['Completion', 'Know it is finished', 'A plain acknowledgment, with the time, and no praise that turns the moment into a score.'],
          ['Progress', 'Look back when you want', 'Past check-ins are available from home and from the confirmation. They are never required.'],
        ] },
        { t: 'h', v: 'Paths in the prototype' },
        { t: 'olist', v: ['Check in and save a note.', 'Check in and skip the note.', 'Return after a gap. The home screen says “Welcome back.” and does not mention the gap.', 'Open past check-ins without starting a new check-in.'] },
      ],
    },
    {
      id: 'structure', phase: 'design', n: '09', toc: 'Structure', title: 'Structure, before and after',
      blocks: [
        { t: 'p', v: 'I used low-fidelity layouts to settle hierarchy before spending time on color and type. Early home screens gave several actions a similar visual weight. That fought the goal of reducing decision effort. I moved the check-in into the focal point and kept journaling and history available at a lower weight.' },
        { t: 'diagram', variant: 'before', caption: 'Early hierarchy. Several actions compete, and a streak is doing the talking.' },
        { t: 'diagram', variant: 'after', caption: 'Revised hierarchy. Check-in is the focal point. The record is still discoverable.' },
        { t: 'note', v: 'These diagrams describe the hierarchy change for the case study. They are not exports from the original file. Journaling sits after the feeling, so it does not have to share the home screen. An open question for the next test: whether the text link is quiet enough, or whether history should appear only after a check-in.' },
      ],
    },
    {
      id: 'microcopy', phase: 'design', n: '10', toc: 'Microcopy', title: 'Interaction and microcopy',
      blocks: [
        { t: 'p', v: 'I designed the states and the words together, because both change how much effort a task appears to take.' },
        { t: 'list', v: ['A selected feeling is named in the center of the wheel, drawn larger, and marked on its label.', 'Continue moves to the single journal step. Back returns to the wheel and keeps the draft.', 'Skip and save are both available. Skip completes the check-in.', 'Completion says the check-in happened, then offers today or the record.', 'A later visit says “Welcome back.” The gap is not described.'] },
        { t: 'p', v: 'These lines are alternatives I explored. Supportive is a hypothesis until people respond to them.' },
        { t: 'table', head: ['Moment', 'Copy direction', 'Intended purpose'], rows: [
          ['Starting', 'How are you feeling today?', 'Invite participation'],
          ['Returning', 'Welcome back. Every check-in counts.', 'Avoid emphasizing absence'],
          ['Reviewing progress', 'You checked in 4 times this week.', 'Describe activity without a streak-loss warning'],
        ] },
        { t: 'p', v: 'The prototype uses “How are you feeling today?” and, after a gap, “Welcome back.” I left out “Every check-in counts” and the weekly total. A count can still feel like a target, even with no streak to lose. Whether the quieter line is actually more comfortable needs another round of feedback.' },
        { t: 'p', v: 'The feelings are everyday words: calm, good, grateful, tired, uneasy, low. They are equal in size. None of them is a clinical label, and none of them is marked as the right answer. Each one opens a short prompt, written after walkthroughs found that open-ended questions asked too much.' },
      ],
    },
    {
      id: 'visual', phase: 'design', n: '11', toc: 'Visual system', title: 'Visual system',
      blocks: [
        { t: 'p', v: 'The system is sage and forest green: a paper background, a quiet surface, deep green text, and one solid action color. Spacing groups the feeling with its label, and separates the check-in from anything secondary. Mood hues are reserved for the wheel.' },
        { t: 'swatches', v: [['Background', '#F3F6F0'], ['Surface', '#FBFCF8'], ['Text', '#1A2820'], ['Action', '#1E3D2C'], ['Line', '#D5E0D6']] },
        { t: 'h', v: 'Wheel colors' },
        { t: 'p', v: 'Gold, blush, mist blue, clay, and lavender appear when that feeling is selected. Calm stays inside the green theme. The rest of the screen does not repaint.' },
        { t: 'swatches', v: [['Calm', '#2F6B4F'], ['Good', '#A67C2D'], ['Grateful', '#B56B7C'], ['Tired', '#5C849C'], ['Uneasy', '#B86A4C'], ['Low', '#74658F']] },
        { t: 'h', v: 'Type' },
        { t: 'typesample', v: 'How are you feeling today?' },
        { t: 'p', v: 'Fraunces carries headings and prompts. Outfit carries interface text, notes, and this case study. The prompt is the largest type on the journal step. Helper text stays smaller and still meets contrast.' },
        { t: 'h', v: 'Components' },
        { t: 'buttons' },
        { t: 'h', v: 'Contrast I checked' },
        { t: 'p', v: 'I measured the pairs that carry the interface, with the WCAG contrast formula. Body text (#1A2820 on #F3F6F0) is 14.1:1. Secondary text (#3E5246 on #F3F6F0) is 7.7:1. The primary button (#F6F3EA on #1E3D2C) is 10.8:1. The feeling name on each wheel center is about 13:1. Those pairs meet WCAG AA for normal text.' },
        { t: 'note', v: 'A calming palette is not an accessibility claim. I have not done a full review with a screen reader user, and selection, names, and focus were designed so the wheel does not rely on color alone. That review is a next step, listed with the other open work.' },
      ],
    },
    {
      id: 'prototype', phase: 'design', n: '12', toc: 'Prototype', title: 'Interactive prototype',
      blocks: [
        { t: 'p', v: 'The screens are connected so the sequence, the navigation, and the wording can be walked through. It includes the hierarchy and prompt revisions from the peer walkthroughs. It is a way to see whether the flow is understandable. It is not evidence of long-term use, and it is not a claim about mental health.' },
        { t: 'diagram', variant: 'prototype', caption: 'The home screen. After a gap, the greeting changes to “Welcome back.” Check-ins you save still use today’s date.' },
        { t: 'features', v: [
          ['One primary action', 'Check in is the only prominent control. Past check-ins stays a text link, so the record is findable and the starting point stays obvious.'],
          ['The wheel follows the feeling', 'The interface stays green. Choosing a feeling recolors the wheel. The name, the larger slice, and the pressed label all mark the choice, so it does not depend on color. Arrow keys move between feelings.'],
          ['One journal step', 'Writing is a single optional prompt, specific to the feeling. Save and skip are both full-width buttons. A check-in can finish with no note.'],
          ['Coming back is quiet', 'After a gap, the greeting is “Welcome back.” Missed days are not mentioned. There is no streak.'],
        ] },
      ],
    },
    {
      id: 'walkthroughs', phase: 'test', n: '13', toc: 'Walkthroughs', title: 'Peer walkthroughs',
      blocks: [
        { t: 'p', v: 'I gathered formative feedback through peer walkthroughs. Peers looked at the screens with me. We talked about the starting point, whether the flow was clear, and how much effort the prompts seemed to take. Color, motion, and whether the tone felt safe were part of that conversation.' },
        { t: 'table', head: ['Term', 'When it would apply', 'This project'], rows: [
          ['Peer design critique', 'People review the screens and discuss them', 'Yes. This is the method I used.'],
          ['Moderated usability testing', 'You give tasks and watch people attempt them', 'Not yet.'],
          ['Think-aloud protocol', 'People verbalize thoughts while completing tasks', 'Not used.'],
        ] },
        { t: 'p', v: 'What came back: simplifying the home screen made the starting point clearer, and some prompts felt too open-ended.' },
      ],
    },
    {
      id: 'iteration', phase: 'test', n: '14', toc: 'Iteration', title: 'What changed',
      blocks: [
        { t: 'table', head: ['Issue', 'Response', 'Status'], rows: [
          ['Too many secondary actions on the home screen', 'The check-in became the focal point. History is a text link.', 'In this prototype'],
          ['Prompts felt too open-ended', 'Each feeling now has one short, specific prompt. I would walk through these lines again before calling them settled.', 'In this prototype, retest'],
          ['Returning could feel evaluative', 'The return line is “Welcome back.” Weekly counts stayed out until they can be tested. A number can still feel like a target.', 'In this prototype, retest'],
          ['Accessibility was only partly evaluated', 'Core text pairs were measured, and the selected feeling has a name, a shape change, and a pressed label. A review with assistive technology is still ahead.', 'Partial'],
        ] },
      ],
    },
    {
      id: 'outcome', phase: 'test', n: '15', toc: 'Outcome', title: 'Outcome and reflection',
      blocks: [
        { t: 'stats', v: [['4', 'Paths in the prototype'], ['0', 'Streak counters'], ['AA', 'Core text contrast']] },
        { t: 'p', v: 'The outcome is a prototype of a focused check-in and one journaling step. The competitive audit and the peer conversations informed the hierarchy and the language. You can walk the four paths above: write, skip, return after a gap, or look back.' },
        { t: 'p', v: 'The main limit is the evaluation. I had not tested with people managing clinical anxiety or depression, and I had not studied use over time. The next step is moderated, task-based usability testing with the people the design is for. I would watch task completion, wrong turns, perceived effort, and how people interpret the prompts.' },
        { t: 'p', v: 'Privacy needs more design than this prototype has. Notes stay in localStorage on the device, and a check-in can be removed from the record. Locking, export, and a real account model are still open.' },
        { t: 'h', v: 'What I took away' },
        { t: 'list', v: ['A wellbeing product should lower the load.', 'Microcopy is a design material, especially in sensitive moments.', 'Accessibility and emotional safety are the same priority.'] },
        { t: 'p', v: 'The through-line: I identified a likely source of friction, used the audit and the conversations to narrow the problem, turned that into interaction decisions, and revised the prototype from feedback.' },
        { t: 'foot', v: ['MindWell is a personal design prototype, 2026.', 'If you need support right now, call or text 988 in the US.'] },
      ],
    },
  ],
}
