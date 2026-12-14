# VibeTeams — "Who's Talking?"

**Designing identity for a chat where many AI agents talk at once**

| Role | Tools | Year | Type | Status |
|---|---|---|---|---|
| UI/UX Designer & Front-End Developer | Figma · Vue 3 · TypeScript · Tailwind CSS · Laravel | 2025–2026 | SaaS Web App | Shipped to production |

VibeTeams lets people build teams of AI agents — a strategist, an analyst, a coach — that discuss a problem together in one chat. That idea broke a basic assumption every AI chat product relies on: that there is only one voice in the conversation. I designed and built the fix, in two parts: making each agent recognisable inside a chat, and making each team recognisable in the chat list.

> **[Visual]** Cover: the shipped chat list beside a multi-agent chat thread, each agent in its own colour.

---

## 01 — The Problem

In VibeTeams, a single question can get answers from four or five different agents. But the interface had been designed as if there were only one.

**Inside a chat**, every agent's reply used the same VibeTeams logo as its avatar and the same mauve bubble. The only difference was the agent's name, in small grey text above the message. When five agents answered in a row, the thread read as one long voice. Users couldn't see who was agreeing, who was disagreeing, or which specialist an idea came from — the exact thing the product promises.

**In the chat list**, each chat showed only its title. Users who created several teams — one for marketing, one for fitness, one for business planning — had no way to tell which team a chat belonged to without opening it.

The product's core value is *multiple perspectives*. The interface was flattening them into one.

> **[Visual]** Before, side by side: a thread where every reply has the same logo avatar and mauve bubble; the old chat list showing titles only.

---

## 02 — My Contribution

I worked on VibeTeams at CoreProc as the product's UI/UX designer and one of its main front-end developers, in a team of nine contributors.

**Across the product**, I designed the screens in Figma — landing page, sign-up, Team Creator, Teams, team chat, billing, settings, email templates, and their mobile and edge-case states — and built much of the front-end in Vue: the landing page, the app's fonts and theme, a shared set of buttons that replaced one-off styles across the app, a large code restructure, and UI improvements across several sprints. Between October 2025 and January 2026 I contributed more than 200 commits across 20 tickets.

**On this problem specifically**, I owned it end to end:

- **Agent identity in chat** — research, design, and front-end build, on my own.
- **Team identity in the chat list** — research, the design and its requirements in Figma, and the build together with a teammate, including the back-end change that sends each chat's team name and colour to the interface.

> **[Visual]** A compact strip of the wider work: landing page, Team Creator, Teams, Billing — small thumbnails, captioned "Also designed in Figma".

---

## 03 — Research & Process

**Looking at AI chat tools first.** The natural reference was the products people already use: ChatGPT, Claude and Gemini. They had nothing to teach here. Each of them is one assistant talking to one person — they never need to show *who* is speaking, because it is always the same AI. VibeTeams breaks that assumption, so the usual AI chat pattern couldn't be copied.

**Reframing the problem.** If AI chat tools are one-to-one, VibeTeams is closer to a *group chat* — many participants in one thread, many groups in one sidebar. That reframe changed where I looked.

**Discord as the reference.** Discord solves both halves of this problem every day:

- In a busy channel, people are told apart by **avatar and name colour** before anyone reads a word.
- In the sidebar, each server is a **round icon**; servers without an image show their **name's initials**, so every server is still identifiable at a glance.

I adapted those two patterns for agents and teams.

**Writing the requirements down.** For the chat list, I wrote the success criteria into the Figma file and designed against them:

1. Users can tell which AI team a chat belongs to directly from the chat list.
2. No need to open a chat to identify its team.
3. Intuitive, and doesn't clutter the list.
4. Scales for users with many teams and chats.
5. Consistent across web and mobile.
6. Doesn't rely on colour alone, for accessibility.
7. Handles long team names gracefully.
8. Works for both existing and newly created chats.

Every item is checked off in the design file.

> **[Visual]** The three-step journey as a row: ChatGPT/Claude/Gemini (one voice) → Discord (many voices, many servers) → VibeTeams.
> **[Visual]** The Figma "AI Team Chat List" board with its requirements list.

---

## 04 — Design Decisions

**One colour per agent — chosen by the user.** Each agent's colour comes from its own settings, so the person who builds the team decides how it looks. The colour is used three ways: a filled avatar, a soft tint behind the message (10% opacity, so text stays readable on the dark theme), and a coloured border preview on the agent's edit page so users see the result while choosing.

**A letter, not a generic logo.** Each agent's avatar shows the first letter of its name. Colour gets noticed first; the letter confirms who it is — and still works for anyone who can't tell two colours apart.

**Stronger names.** The agent's name moved from small grey text to white semibold, so scanning down a thread reads like a list of speakers.

**DIVA stays on brand.** DIVA, the assistant that guides users, keeps the VibeTeams logo and brand mauve. It's a different kind of voice from the agents a user builds, and it should look like part of the product, not like another team member.

**Team name as text, not just a colour dot.** In the chat list, each team chat shows a round avatar with the team's initials in the team's colour, and the **team name as a second line** under the chat title. The text is what makes the design accessible: colour helps people scan, but the name carries the meaning on its own (requirement 6).

**Built to scale and to fail gracefully.**
- Initials take the first letter of the first two words, so a long team name still becomes a clean two-letter badge (requirement 7). Long chat titles truncate instead of wrapping.
- The badge reads each chat's team name and colour through its team, so chats created before the change show it too, without any data migration (requirement 8). If a colour is ever missing, it falls back to brand mauve.
- When the sidebar collapses, the avatar alone identifies the team (requirements 3 and 4).
- Individual-agent chats and Team Creator chats keep their own type icons, so the three kinds of chat stay distinct.

**One identity everywhere.** The same initials-in-colour badge appears in the chat header and as a live preview on the Edit Team page, and team cards take the team's colour as a tint and border — so a team looks the same wherever it appears.

> **[Visual]** Annotated close-up of one chat bubble: letter avatar, semibold name, tinted bubble.
> **[Visual]** Annotated close-up of one chat-list row: team badge, title, team-name line.
> **[Visual]** Edge cases: long team name, team without a colour, collapsed sidebar.

---

## 05 — Outcome & Impact

**Both changes shipped to production.**

- **Agent identity in chat** — released November 2025.
- **Team identity in the chat list** — released to production in January 2026.

What changed for users:

- A multi-agent thread now reads as a **conversation between distinct specialists**, not one long voice. Users can follow who said what — the core of what VibeTeams offers.
- Users can **find the right chat by team** straight from the sidebar, without opening chats to check.
- The design was **built against every requirement written for it**, including not relying on colour alone.
- The team's colour and badge became **one consistent pattern** across the chat list, chat header, team settings and team cards.

**What I'd fix next.** Two gaps are still in the shipped version:

- **White letters on user-chosen colours.** Agent avatars and team badges always use white text, but the colour is whatever the user picks. On the default brand mauve (`#C979DC`) white text is 2.90:1, and on a light green like `#7EFB77` it drops to 1.32:1 — both under the 4.5:1 that WCAG AA asks for. The fix is to pick black or white text automatically from the background's luminance, or to darken the avatar fill while keeping the user's colour for the tint.
- **Long team names on the second line.** The badge copes with long names, but the team-name line under the chat title doesn't truncate, so a very long name wraps. One `truncate` class closes it.

**What I took from it:** the best reference for a new kind of product is not always the products it looks like. VibeTeams looks like an AI chat tool, but its problem was a group chat problem — and seeing that is what led to the answer.

> **[Visual]** After: the shipped chat thread and chat list, full width.

---

<!--
NOT FOR PUBLICATION — source notes for the board build.

Facts and where they come from:
- VIB-91 "Improve AI agent visual distinction in chat (avatars, colors, and bold names)" (#55), 2025-11-12, sole author.
  Files: pages/Chat.vue, ProcessorThinkingMessage.vue, composables/useChat.ts, pages/Agents/Edit.vue.
  Before state: shared logo avatar, bg-mauve-500/10 bubble, name in text-eerie-black-100.
  After: getAgentInitials, getAgentColorForMessage, bubble rgba(...,0.1), DIVA rgba(231,150,250,0.1) + logo.
- VIB-247 "Differentiate AI Teams in Chat List" (#199), merged 2026-01-26, co-authored with a teammate.
  Deployed in "Deploy to production (#203)" 2026-01-26. 14 files, +205/−86.
  Before state: NavChats showed chat.title only.
  After: extractTeamName() in utils/string-utils.ts; fallback colour #c979dc; team_name second line;
  ChatController eager-loads team:id,name,color and returns team_name / team_color.
  Badge reused in TeamCard, ChatSelectionHeader, teams/Edit.vue live preview.
- Team size: 8 distinct code contributors in vibeteams-web (git shortlog, merged identities).
- 227 commits by John across 2025-10-03 → 2026-01-26; 20 ticket PRs.
- Research: AI chat tools (ChatGPT, Claude, Gemini) reviewed first; Discord as the reference — confirmed by John 2026-12-14.
  Figma text node "Discord as Reference" (2357:6049).

Figma (file tUsaL6jbwbH0FZBKH4TvKY, page "Desktop" 162:1370):
- AI Team Chat List section: 2055:8975 (requirements list + desktop and mobile frames)
- Teams Chat section: 532:6798 (multi-agent thread frames, "Team Chat - Agent List" 532:10248)

Before-state screenshots do not exist in Figma; recreate from the pre-change commits
(VIB-91 parent, 78d4d698^1 for the chat list) or mock them faithfully.

No user metrics exist. Do not add numbers to Outcome.

Known flaws (checked 2026-12-14 against vibeteams-web develop):
- White initials: chat/Index.vue agent avatar `text-white` on getAgentColorForMessage; NavChats.vue team badge `text-white` on team_color || #c979dc.
  WCAG contrast vs white: #c979dc 2.90, #e796fa 2.07, #ff6b6b 2.78, #7efb77 1.32, #1175ce 4.71.
- NavChats.vue team_name line (`text-eerie-black-50`) has no truncate; chat title does.
-->
