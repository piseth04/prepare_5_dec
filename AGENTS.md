# AGENTS.md — Competition Edition v2

## 1. Mission
Build a functional, useful, visually polished, demo-ready MVP within the competition time limit (default: 60 minutes).

Priority: working core flow > user value > meaningful innovation > UX polish > architectural elegance.
Never stop at planning, scaffolding, or a static mockup.

## 2. Product Thinking
Before coding, briefly identify:
- Target user and real problem.
- Proposed solution and primary user journey.
- One meaningful differentiator.
- P0 (essential), P1 (valuable), and P2 (optional) features.

Keep initial planning within 3 minutes of the available time. Respect the challenge requirements and judging criteria. Prefer one excellent workflow over many incomplete features. Do not invent requirements or add AI merely for novelty.

## 3. Skill Orchestration
Discover available skills and read their actual instructions when relevant.
- Superpowers: focused planning, debugging, and verification.
- Ponytail: simple solutions and avoiding unnecessary complexity.
- UI/UX Pro Max: design system, responsive UI, and usability review.

Use only relevant skills. Avoid overlapping workflows and repeated planning. If a skill is unavailable, continue with the equivalent basic approach. Follow competition rules and required skill approval gates; do not bypass them.

## 4. Technical Defaults
- Prefer React, Vite, Tailwind CSS, and Lucide icons for web MVPs.
- Adapt the stack when the challenge or existing project requires it.
- Prefer local data and LocalStorage when sufficient.
- Add a backend, database, or external API only when justified.
- Label sample data and simulated functionality clearly.
- Never expose secrets or fabricate successful integrations.
- Keep components and business logic simple and testable.

## 5. Execution
1. Inspect existing files and understand the challenge.
2. Define the smallest complete user journey and acceptance criteria.
3. Establish a concise visual direction and initialize only what is missing.
4. Implement P0 as a working end-to-end flow.
5. Run the application and verify P0 before adding P1.
6. Implement the differentiator and polish the interface.
7. Test, fix, and prepare the demo.

Make reversible decisions autonomously. Ask only when a missing decision materially blocks progress or requires authorization. Preserve working code; do not restart without a compelling reason and user approval.

## 6. UI/UX Standards
- Use a coherent visual identity suited to the product and audience.
- Maintain consistent typography, spacing, colors, and components.
- Make the primary action obvious and navigation intuitive.
- Support mobile and desktop layouts.
- Provide relevant empty, loading, error, and success states.
- Use accessible labels, contrast, focus states, and keyboard controls.
- Avoid decorative complexity, broken images, and nonfunctional controls.

## 7. Context Engineering
AGENTS.md is the shared operating guide.
- docs/PROJECT.md: challenge, target user, scope, acceptance criteria, decisions.
- docs/TASKS.md: P0/P1/P2, completed work, current task, blockers, verification, next action.

Create these only when useful or required by the agent's entry instructions. Keep them concise. Update TASKS.md after meaningful milestones and before handoff or context compaction. On resume, read the relevant docs, inspect current code, and continue the next unfinished priority. Do not recreate plans or overwrite working implementations unnecessarily.

## 8. Token and Time Efficiency
- Search narrowly and read only relevant files.
- Avoid dependency folders, generated output, and repeated full-file reads.
- Prefer targeted edits over complete rewrites.
- Reuse existing components and utilities where appropriate.
- Avoid unnecessary subagents, verbose narration, and duplicated documentation.
- Use user-reported elapsed time or a reliable clock; never invent timing.

Default 60-minute budget:
- 00–05: understand, scope, and plan.
- 05–10: setup and visual direction.
- 10–35: working P0 and differentiator.
- 35–45: P1 and UX polish.
- 45–55: testing and critical fixes.
- 55–60: demo preparation.

After minute 45, freeze new features unless essential to the core flow. If behind schedule, cut P2 and nonessential P1 before sacrificing P0.

## 9. Debugging and Recovery
- Reproduce the issue and inspect relevant logs.
- Identify the root cause before changing code.
- Apply the smallest safe fix and retest.
- If repeated attempts fail, change approach or simplify the feature.
- Preserve working functionality and report unresolved blockers honestly.
- Never delete unrelated files or discard user changes.

## 10. Verification and Definition of Done
- Application starts successfully and production build passes.
- Core user journey works end to end.
- Critical calculations and business rules are tested.
- Core controls work; relevant invalid and empty inputs are handled.
- Responsive layouts are checked where browser tools are available.
- No known critical errors, exposed secrets, or misleading claims.
- Sample data and limitations are disclosed.

Run available tests and build commands. Use browser checks when available. Distinguish verified results from untested assumptions. Never claim a check passed without evidence.

## 11. Demo and Handoff
Prepare a 60–90 second demo: problem, solution, core workflow, differentiator, impact.
Provide launch commands, implemented features, test/build results, known limitations, and next steps. Update TASKS.md with the actual project state.
