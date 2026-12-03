// Written case studies for the other five projects. Rendered by components/work/Story.jsx.
const shot = (src, alt, caption, extra = {}) => ({ t: 'shot', src, alt, caption, ...extra })

export const GLASSHOUSE_STORY = {
  lede:
    'Niva and I designed Glasshouse for college students and young adults who regularly use social media. In response to the Panopticon prompt, we built an experience where the person watching gradually becomes aware that their own choices are part of the story.',
  sections: [
    { id: 'feed', phase: 'discover', title: 'What does a feed let us assume?', blocks: [
      shot('/images/work/glasshouse-home.jpg', 'The Glasshouse pitch deck cover over a drawn glasshouse interior', 'The Design-a-thon pitch cover introduces the glasshouse setting and the experience’s shift in perspective.'),
      { t: 'p', v: 'Our first idea explored reciprocal sharing. In early interviews, we heard people describe how they interpreted a friend’s absence, the context they wished they had, and how sure they felt about an initial impression. One participant talked about wondering what had happened when a friend stopped showing up. Another pointed out that a night out can appear in a post while the work that came before it is invisible.' },
      { t: 'p', v: 'Those conversations shifted our focus from how much people disclose to how viewers interpret the parts they see. We wanted visitors to have enough context to form an opinion, then encounter information that could complicate it.' },
    ] },
    { id: 'alex', phase: 'define', title: 'Narrowing the story to Alex', blocks: [
      { t: 'p', v: 'We chose one fictional college student. Alex is 21 and balancing design projects, friendships and time to herself. Jamie is a longtime friend, Maya is her roommate and Priya is her design partner. That small social circle gave us recurring relationships we could write from multiple points of view.' },
      { t: 'p', v: 'We mapped the timeline, relationships and question-to-post branches in FigJam. The design question became: how can a feed feel increasingly revealing while continuing to show a selective view?' },
      shot('/images/work/glasshouse-alex.jpg', 'The Meet Alex slide with Alex’s profile card', 'Alex’s profile card from the team’s pitch deck introduces the character and her relationships.'),
    ] },
    { id: 'shape', phase: 'design', title: 'Let the visitor shape the feed', blocks: [
      { t: 'p', v: 'The first five posts are shared across paths. Visitors then answer three questions about a missed birthday, stress around an exhibition and an absence from class. Each answer selects three posts from a fixed collection that appear to support the interpretation the visitor chose. The questions use ordinary situations so the judgments feel like ones a person might make while scrolling.' },
      { t: 'table', head: ['Moment', 'What we designed', 'Why it matters'], rows: [
        ['Enter the feed', 'A familiar profile and five introductory posts', 'Builds enough familiarity with Alex for the choices to carry weight.'],
        ['Make an inference', 'Three questions and a different set of posts after each answer', 'Shows how a feed can reinforce the impression someone brings to it.'],
        ['Reach the archive', 'The chosen path and the remaining posts appear together', 'Lets visitors revisit their answers with more context.'],
      ] },
    ] },
    { id: 'motion', phase: 'design', title: 'Connect the motion to the story', blocks: [
      { t: 'p', v: 'The glass clears as people progress. It gives the experience a sense of increasing visibility even while the feed remains selective. We used Figma to systematize post cards, question panels, type and spacing, explored visibility states in Figma Make, and iterated on branching and transitions in code.' },
      shot('/images/work/glasshouse-journey.jpg', 'The user journey slide: eight steps from a fogged screen to the archive', 'The original journey map follows a visitor from the fogged entrance through the three choices and into the archive.'),
    ] },
    { id: 'test', phase: 'test', label: 'Evaluate', title: 'What the prototype lets us test', blocks: [
      { t: 'p', v: 'We shipped a working interactive site. The interviews informed the concept and the moments we wrote. A task-based evaluation of the finished flow is the next step. I would observe whether visitors can move through the feed on their own, whether the options capture what they actually think and whether they can explain why posts were withheld. I would also check reading comfort during transitions and how the experience works with reduced motion.' },
    ] },
    { id: 'outcome', phase: 'test', label: 'Outcome', title: 'Make the selection visible', blocks: [
      { t: 'p', v: 'A single path presents **14 of 32 posts**. The archive reveals the **18 previously withheld** alongside the visitor’s choices. The strongest part of the reveal is the chance to return to a specific judgment and see which details were available when it was made.' },
      { t: 'p', v: 'This project taught me to think about interaction and content as one system. The feed, Alex’s story and the clearing glass all had to support the same moment of reconsideration.' },
      shot('/images/work/glasshouse-archive.jpg', 'Step 8, the archive: 14 presented and 18 previously withheld', 'The final archive shows previously withheld posts alongside the path the visitor took.', { narrow: true }),
    ] },
  ],
}

export const SFR_STORY = {
  lede:
    'At PROJXON, I worked on the Service Feature Request system from discovery through implementation. My contribution covered stakeholder interviews, affinity mapping, shared request fields, the tracker and the Looker Studio reporting views.',
  sections: [
    { id: 'lost', phase: 'discover', title: 'Where the work was getting lost', blocks: [
      shot('/images/work/sfr-dashboard.jpg', 'The Operations SFR dashboard in Looker Studio', 'The Operations SFR dashboard brings request totals, status breakdowns and trends into a single view.', { light: true }),
      { t: 'p', v: 'Each team kept its own spreadsheet. The sheets captured day-to-day updates, but answering a question such as “What’s still open, and who owns it?” could mean finding the right file, filtering rows and counting records. Different field names and status labels made the work harder to compare. New team members also had to figure out where to begin.' },
      { t: 'p', v: 'I audited the seven trackers to see how they handled fields, status, ownership and updates. I talked with people who used the trackers and gathered requirements from team leads. Affinity mapping helped me connect recurring problems across teams, including manual reporting, inconsistent labels and the need for team-specific views.' },
    ] },
    { id: 'task', phase: 'define', title: 'Design for the task each person has', blocks: [
      { t: 'table', head: ['User', 'Question they need to answer', 'Design response'], rows: [
        ['Request contributor', 'Where do I submit a request, and what information should I include?', 'A shared form with consistent fields.'],
        ['Person managing a request', 'Who owns this, what’s the priority and when is it due?', 'A tracker with status, priority, due date and assignee.'],
        ['Team lead', 'How much work is open or overdue, and where is it concentrated?', 'An overview with summary metrics and breakdowns.'],
      ] },
      { t: 'p', v: 'The goal was to make requests easy to submit, update and review while preserving the reporting details each team needed. That distinction between entering a record and understanding the workload shaped the design.' },
    ] },
    { id: 'intake', phase: 'design', title: 'Standardize the information at intake', blocks: [
      { t: 'p', v: 'I built the intake in Google Forms and the tracker in Sheets. The shared fields covered **priority, status, category, due date and assignee**, with standardized options where teams agreed on the definitions. A request could then move through intake, categorization, prioritization, assignment, execution and review with the same information attached.' },
    ] },
    { id: 'views', phase: 'design', title: 'Shared structure, team-specific views', blocks: [
      { t: 'p', v: 'I used Looker Studio to put overview questions first. Summary numbers show request volume and status. Breakdowns surface the types of work and who is assigned. Completion time and on-time rates help leads review how requests move through the system.' },
      { t: 'table', head: ['Decision', 'Rationale'], rows: [
        ['Keep Sheets as the working record', 'People could continue updating requests in an interface they already used.'],
        ['Reuse one reporting layout', 'KPI cards, status charts and trends appear in a familiar order across views.'],
        ['Tailor the views to each team', 'Teams could see their own priorities and relevant categories without sorting through a single crowded dashboard.'],
      ] },
      { t: 'p', v: 'The form and dashboard depended on each other. A chart is only as useful as the fields feeding it, so aligning shared definitions was part of designing the interface.' },
      { t: 'mini', v: [['01', 'Submit a request'], ['02', 'Update the record'], ['03', 'Review team activity']] },
    ] },
    { id: 'refine', phase: 'test', label: 'Evaluate', title: 'Refine the views with stakeholders', blocks: [
      { t: 'p', v: 'I reviewed the workflow with stakeholders as the tracker and reporting layouts took shape. I used those conversations to distinguish shared questions, such as total and overdue requests, from questions tied to one team’s work. That gave me a basis for keeping the layout consistent while adapting what a team saw inside it.' },
      { t: 'p', v: 'To quantify the change, I would compare the same retrieval tasks across both workflows, such as finding the owner of a specific request or counting overdue items for a team. I would time each task and record incorrect answers, then audit a sample of records for missing fields and inconsistent status values.' },
    ] },
    { id: 'outcome', phase: 'test', label: 'Outcome', title: 'Make the overview part of the workflow', blocks: [
      { t: 'p', v: 'The redesign unified **seven request trackers** into one workflow with team-specific reporting views. Team leads could open a dashboard to see status and trends that had previously required manual filtering. The internal workspace supported more than 80 employees across the organization.' },
      { t: 'p', v: 'I learned that a reporting problem can start well before the dashboard. In this project, the most important design decisions included where information entered the system, which terms teams could share and which questions a team needed to answer on its own.' },
      { t: 'stats', v: [['7', 'Trackers unified'], ['1', 'Shared intake workflow'], ['80+', 'Employees across the workspace']] },
    ] },
  ],
}

export const ORKA_STORY = {
  lede:
    'I worked on the Figma library and the patterns built from it. The goal was to give product teams a shared starting point for new screens across an ecosystem that includes chat, HR, files, internal procedures and finance.',
  sections: [
    { id: 'common', phase: 'discover', title: 'Find what the tools have in common', blocks: [
      shot('/images/work/orka-home.jpg', 'The OrkaOS design system demo home page', 'The OrkaOS demo presents the shared design language for PROJXON’s internal tools.'),
      { t: 'p', v: 'OrkaOS apps do different work, but navigation, forms, tables and dashboard components recur throughout the workspace. Without shared rules, a new screen could introduce another spacing scale, table treatment or empty state. Designers would have to solve the same problems repeatedly, and employees would have to relearn patterns as they moved between tools.' },
      { t: 'p', v: 'I started with the brand assets already in place, including the logo, colors and typography guidance. I reviewed tools such as Notion, Linear, Slack, Discord and Google Workspace as design references for navigation and application layouts. The project brief called for a system that teams could extend from the existing brand.' },
    ] },
    { id: 'layers', phase: 'define', title: 'Work from the smallest reusable decisions', blocks: [
      { t: 'p', v: 'I organized the work into three layers: **foundations, components and patterns**. A color token could carry across several components, and a component could appear in several layouts. That structure made it possible to document where a decision belonged and what a designer should reuse when composing a new screen.' },
      shot('/images/work/orka-tokens.jpg', 'The OrkaOS color tokens with the brand proportion bar and named swatches', 'The color foundations document named swatches and show the relative use of navy, deep navy and blue.'),
    ] },
    { id: 'states', phase: 'design', title: 'Build components around states', blocks: [
      { t: 'p', v: 'The foundations establish color, typography and spacing. The palette uses navy and deep navy as its base with blue as the accent. The demo applies a corresponding dark theme across the system.' },
      { t: 'p', v: 'I designed KPI cards with default, positive, warning and empty states, and graph cards with default, loading and empty states. Those states address what someone sees while data is on its way, absent or in need of attention. Documenting them with the components gives teams examples they can apply directly.' },
      { t: 'table', head: ['Layer', 'Example', 'What it gives a designer'], rows: [
        ['Foundation', 'Named color tokens, type and spacing', 'A consistent set of visual choices.'],
        ['Component', 'KPI card, graph card, form, table or modal', 'A reusable building block with documented states.'],
        ['Pattern', 'Dashboard overview or data-heavy layout', 'A starting structure for an entire screen.'],
      ] },
      shot('/images/work/orka-components.jpg', 'KPI cards and revenue graph cards in their default, positive, warning, loading and empty states', 'KPI and graph cards show how the component library handles data and its absence.'),
    ] },
    { id: 'screens', phase: 'test', label: 'Evaluate', title: 'Review the pieces as full screens', blocks: [
      { t: 'p', v: 'The live demo makes the library reviewable in context. On a dashboard, side navigation, breadcrumbs and search orient the user. KPI cards summarize the current state, and a chart gives those numbers context through a trend. I worked with both light and dark presentation and considered contrast, keyboard focus and responsive layouts as part of the system’s design requirements.' },
      { t: 'p', v: 'I would evaluate adoption by asking a designer and an engineer to assemble a new data-heavy screen from the library, then observing where they need overrides or undocumented variants. I would also check contrast, focus visibility and keyboard behavior in both themes on implemented screens.' },
    ] },
    { id: 'outcome', phase: 'test', label: 'Outcome', title: 'A shared starting point', blocks: [
      { t: 'p', v: 'The deliverable included a Figma component library and a public demo with **two themes**. The most transferable work was documenting the states and layouts that teams would otherwise have to figure out again on every screen.' },
      shot('/images/work/orka-patterns.jpg', 'The OrkaOS Hub overview: side navigation, breadcrumb, search, KPI cards and a revenue chart', 'The OrkaOS Hub overview shows navigation, KPI cards and a revenue chart composed into a reusable layout.', { narrow: true }),
    ] },
  ],
}

export const SUSTAIN_STORY = {
  lede:
    'Site selection brings together questions about energy, water and infrastructure. In a four-hour sprint, I owned the design research synthesis, journey mapping, wireframes and visual design, including how the map and score fit into one decision flow.',
  sections: [
    { id: 'decision', phase: 'discover', title: 'Follow the decision people need to make', blocks: [
      shot('/images/work/sustain-home.png', 'The SustAIn opening screen: “Balancing grid and green”', 'SustAIn’s opening screen frames the site-selection problem and leads into the map experience.', { light: true }),
      { t: 'p', v: 'I benchmarked Google Data Centers, AWS Infrastructure and GIS interfaces and mapped a site-screening journey. My review showed how difficult it could be to form an initial judgment when geographic layers, metrics and region details needed to be read in several places. Comparing locations added another step because people had to remember values while switching views.' },
      { t: 'p', v: 'I focused the prototype on the early screening stage. The audience was people trying to build a shortlist of regions, who would need to identify promising candidates and understand what was driving each comparison.' },
    ] },
    { id: 'firstread', phase: 'define', title: 'Give the map a clear first read', blocks: [
      { t: 'p', v: 'The challenge was deciding what to show first and when to reveal detail. I used a summary score as an entry point, then gave the map layers and supporting metrics room to explain the trade-offs.' },
      { t: 'table', head: ['Decision stage', 'Question', 'Interface response'], rows: [
        ['Explore', 'Where are the candidate regions?', 'Start with the map and select a location.'],
        ['Inspect', 'Which factors matter here?', 'Show energy, water or fiber using layer controls.'],
        ['Interpret', 'What is the site’s overall signal?', 'Give the score a clear place in the location summary.'],
        ['Compare', 'How do two locations differ?', 'Align information in a side-by-side view.'],
      ] },
    ] },
    { id: 'density', phase: 'design', title: 'Let people control the map’s density', blocks: [
      { t: 'p', v: 'I gave **energy, water and fiber connectivity** separate map layers. Each toggle lets a person bring one factor forward without displaying every layer at once. An overview can stay readable while the supporting geography remains available.' },
      { t: 'p', v: 'The composite score summarized **five inputs** in the prototype. I designed it to give people a common starting point before inspecting details. The side-by-side comparison used a consistent card structure so that each factor occupied the same position for both regions.' },
    ] },
    { id: 'hierarchy', phase: 'design', title: 'Use the sprint to resolve the hierarchy', blocks: [
      { t: 'p', v: 'I reused the existing lavender, purple and cream palette. Purple carried emphasis and primary actions. Light surfaces grouped supporting information, and repeated cards helped make corresponding values easier to locate. I prioritized the exploration and comparison flow so the team could build it in React, Tailwind and Mapbox during the sprint.' },
      { t: 'p', v: 'The visual choices were tied to the task: the selected location needs to stand out, the score needs a clear label, and the comparison needs to keep the same information in the same order.' },
      { t: 'mini', v: [['01', 'Select a region'], ['02', 'Inspect its layers'], ['03', 'Read the score'], ['04', 'Compare sites']] },
    ] },
    { id: 'understanding', phase: 'test', label: 'Evaluate', title: 'Check understanding before relying on the score', blocks: [
      { t: 'p', v: 'I made layout refinements during the sprint. Formal usability testing with people involved in site selection is still ahead. The biggest open question is whether a person can explain why one location scores higher after looking at the factors behind it.' },
      { t: 'p', v: 'I would start with interviews about which constraints eliminate a site and what makes a data source credible. Then I would ask participants to shortlist a location, compare two options and explain their trade-offs. Score inputs, weighting, source dates and missing-data handling should be visible before the score supports real site decisions. I would also test whether the same tasks can be completed without relying on color or pointer input.' },
    ] },
    { id: 'outcome', phase: 'test', label: 'Outcome', title: 'Ship the screening flow', blocks: [
      { t: 'p', v: 'The team deployed a prototype that connected **four decision stages**, **three map layers** and **one five-input score** in a four-hour sprint. My clearest takeaway was that simplifying the first view comes with a responsibility to show how a summary was formed. A score can guide exploration when the evidence behind it is easy to inspect.' },
      { t: 'stats', v: [['4', 'Decision stages'], ['3', 'Map layers'], ['5', 'Inputs in the score']] },
    ] },
  ],
}

export const JOSYAM_STORY = {
  lede:
    'I led cultural and design research, wireframes, visual direction, the card interactions and animation timing. I collaborated with engineers on the Gemini-powered conversation and designed the transition from the card reading into the chat.',
  sections: [
    { id: 'ritual', phase: 'discover', title: 'Pay attention to how the ritual unfolds', blocks: [
      shot('/images/work/josyam-home.png', 'The Josyam opening screen: “Welcome to Josyam” with a gold parrot card on a night sky', 'The Josyam prototype uses a celestial visual language to introduce the card-reading experience.'),
      { t: 'p', v: 'I researched the cultural context of **Chilaka Josyam**, or Indian parrot fortune-telling, and reviewed cultural and spiritual digital experiences. What I wanted to carry into the prototype was the anticipation of selection and reveal. Putting all the information on a single result screen would have collapsed the moment I was trying to preserve.' },
      { t: 'p', v: 'My review also informed how I thought about personalization. The card should establish a theme that anyone can read. A conversation could then give a visitor room to connect that theme to their own situation.' },
    ] },
    { id: 'purpose', phase: 'define', title: 'Give each moment one purpose', blocks: [
      { t: 'p', v: 'The design question was how to carry the rhythm of a physical ritual into a web experience. I divided the flow so the visitor can enter, choose, see the reading and reflect. Each part has one focal point: the deck during selection, the chosen card during its reveal and the conversation when someone chooses to continue.' },
      { t: 'p', v: 'I organized each card around a symbol and a short meaning. The initial reading needed enough substance to stand on its own, so the visitor could finish there or keep exploring.' },
      { t: 'mini', v: [['01', 'Enter'], ['02', 'Choose'], ['03', 'Reveal'], ['04', 'Reflect']] },
    ] },
    { id: 'connected', phase: 'design', title: 'Make selection and reveal feel connected', blocks: [
      { t: 'table', head: ['Moment', 'Interaction', 'Purpose'], rows: [
        ['Choose', 'The card lifts and its edge glows on hover.', 'Signals which card is available to select.'],
        ['Confirm', 'The rest of the deck recedes after selection.', 'Gives the chosen card a clear focal point.'],
        ['Reveal', 'The card turns and its meaning appears beneath it.', 'Uses motion to connect the choice to the reading.'],
        ['Reflect', 'A Gemini-powered guide offers a follow-up grounded in the card’s theme.', 'Opens a space for personal interpretation.'],
      ] },
      { t: 'p', v: 'I used light backgrounds, moonlit blues, gold accents and recurring celestial symbols. Gold emphasizes the chosen card and reading moments. Whitespace keeps the meaning easy to find once the motion finishes.' },
    ] },
    { id: 'breathe', phase: 'design', label: 'Iterate', title: 'Give the reading room to breathe', blocks: [
      { t: 'p', v: 'Some early card meanings were too long for the reveal. I shortened them and moved deeper interpretation into the optional conversation. I shaped the guide’s tone around reflective language and questions, so its responses could stay connected to the card and the person’s own interpretation.' },
      { t: 'p', v: 'The sequence was a content decision as much as an animation decision. Brief card copy supports the pause after the reveal, and the chat gives people somewhere to go with a question.' },
    ] },
    { id: 'access', phase: 'test', label: 'Evaluate', title: 'Check pacing, interpretation and access', blocks: [
      { t: 'p', v: 'I reviewed animation timing, color and wording during the sprint and gathered early feedback on selection and reveal. I would begin a deeper evaluation with people familiar with Chilaka Josyam to understand how they interpret the adaptation and which aspects of the tradition they consider essential.' },
      { t: 'p', v: 'Next I would ask participants to select a card, explain the reading in their own words and decide whether to continue into the conversation. I would include keyboard and reduced-motion tasks and review AI responses for relevance, consistency and wording that presents an interpretation with undue certainty.' },
    ] },
    { id: 'outcome', phase: 'test', label: 'Outcome', title: 'Connect a reading to reflection', blocks: [
      { t: 'p', v: 'We deployed an interactive prototype within **24 hours**. It connected card selection, an animated reveal and a Gemini-powered conversation. My biggest lesson was that pacing depends on how several small choices line up: what becomes visible after a click, how much text appears, and how quickly the next action asks for attention.' },
      { t: 'stats', v: [['24 hr', 'HackTX sprint'], ['4', 'Stages in the reading'], ['1', 'Conversational guide']] },
    ] },
  ],
}
