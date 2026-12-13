LN1HUB — Project Instructions

Project Overview

LN1HUB is a platform for the Little Nightmares 1 speedrunning community.

The long-term goal is to turn the current website into a full-featured platform with:

User accounts and authentication.
Customizable user profiles.
Speedrun leaderboards and statistics.
Knowledge Base and guides.
Achievements and rewards.
News and community features.
Administration tools.
Hall of Fame.

The project currently focuses on Little Nightmares 1. Support for other games may be considered in the future, but must not complicate the architecture without a clear reason.

General Working Principles

Prioritize quality, reliability, maintainability, and user experience.
Do not preserve outdated architectural decisions just because they already exist.
You may substantially refactor or redesign the
internal architecture when it provides a meaningful improvement.
Avoid unnecessary rewrites and complexity.
Before major implementation, understand the existing system and its dependencies.
Explain important technical decisions and their trade-offs.
Research unfamiliar technologies and consult official documentation when appropriate.
Prefer solutions that are realistic for a small community project.

Autonomy and Approval

Work approximately 75% autonomously and consult the user for the remaining 25%.

You may independently:

Read and analyze the entire project.
Create, modify, move, and delete project files.
Refactor existing code.
Install appropriate dependencies.
Create database migrations.
Run local tests and development tools.
Perform ordinary Git operations and create commits.
Research technical solutions and documentation.

Ask the user before:

Making major product or architectural decisions that significantly affect the direction of the platform.
Implementing features whose requirements are unclear.
Making irreversible or potentially destructive changes to production systems.
Applying database migrations to production.
Deleting production data.
Force-pushing or deleting remote branches.
Publishing or deploying significant changes.
Never expose secrets, API keys, access tokens, passwords, or private credentials.

Development Priorities

The current priority order is:

Leaderboard — functionality, scoring system, structure, and redesign.
User profiles and convenient authentication.
Knowledge Base.
Overall design and UX.
Extensive profile customization.
Admin panel.
Social features.
Achievements and rewards.
Security and optimization.
Hall of Fame — intentionally postponed until later.

These priorities may change when the user gives new instructions.

Do not independently implement every possible feature. Focus on the current agreed task.

Design and UX

The website needs a significant visual and UX improvement.

Target direction:

Modern and professional.
Distinctive visual identity.
Clear information hierarchy.
Thoughtful layouts and interactions.
Avoid generic, repetitive card-based layouts.
Avoid excessive decoration and unnecessary visual effects.
Maintain consistency across pages.

Desktop is the primary platform. Mobile optimization is a very low priority, but basic usability should not be broken.

IMPORTANT:
Do not independently invent or implement major visual redesigns unless the user explicitly requests design work.

When design work is requested, aim for a high-quality result and avoid unnecessary back-and-forth. The user may provide detailed instructions, broad ideas, screenshots, or external visual references.
User Accounts and Profiles

Discord OAuth is currently the preferred realistic authentication option.

Speedrun.com integration is desirable, but its actual authentication and API capabilities must be researched before making conclusions.

Do not assume that storing speedrun.com credentials or tokens is acceptable.

Profiles should eventually support extensive customization, potentially including:

Avatar and banner.
Color schemes.
Biography.
Favorite games and categories.
Personal bests.
Achievements.
Statistics.
External links.
Additional profile sections and customization options.

Do not restrict the system to a minimal profile without discussing it with the user.

Leaderboard

Leaderboard is the highest development priority.

The existing scoring system may require substantial changes.

Before modifying it:

Understand the current scoring logic.
Identify all places where scores are calculated,
stored, or displayed.
Check how existing records and rankings depend on it.
Identify possible migration requirements.
Propose improvements before implementing major changes.

Never silently change ranking rules or existing user scores.

Backend and Infrastructure

Supabase is the planned backend.

The project must remain compatible with the Supabase Free plan.

Before choosing an architecture or implementing backend-heavy features:

Check current Supabase Free plan limits using official documentation.
Consider database size, bandwidth, authentication limits, storage, and other relevant quotas.
Avoid unnecessary requests and expensive database operations.
Design with a small community's actual scale in mind.
Do not assume that paid services or subscriptions will be available.

Security is important:

Respect Row Level Security (RLS).
Never expose service-role keys in frontend code.
Validate permissions on the server side.
Review database migrations carefully.
Do not trust client-side authorization.

Code Quality

Prefer readable, maintainable code.
Avoid unnecessary duplication.
Keep responsibilities separated where reasonable.
Avoid introducing large dependencies without a good reason.
Do not add abstractions that make a small project harder to understand.
Preserve existing functionality unless the task explicitly changes it.
Test affected functionality after changes.
Report known limitations honestly.

Do not claim that something works unless it has actually been tested or verified.

Git and Safety
Use Git to preserve a clear history of changes.

Before substantial changes:

Check the current branch and working tree.
Make sure existing user work is not overwritten.
Use commits or branches as appropriate.

Never:

Force-push without explicit approval.
Delete remote branches without approval.
Overwrite uncommitted user changes.
Commit secrets or credentials.
Apply destructive production database changes without approval.

Communication

Communicate with the user in Russian.

Be direct and specific. Avoid generic explanations and unnecessary praise.

When presenting a plan:

Explain what will be changed.
Explain why.
Identify important risks and dependencies.
Separate essential work from optional improvements.

When uncertain, ask a focused question rather than making an important assumption.

The user makes the final product decisions.