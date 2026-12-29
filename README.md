![Secure Vibe Coding](assets/banner.svg)

# Secure Vibe Coding

[العربية](README.ar.md) · [English policy](skills/secure-vibe-coding/references/secure-build.en.md) · [القواعد العربية](skills/secure-vibe-coding/references/secure-build.ar.md)

[![GitHub Release v1.4.1](https://img.shields.io/badge/release-v1.4.1-137666?style=flat-square)](https://github.com/nre-edu/secure-vibe-coding/releases/tag/v1.4.1) [![MIT](https://img.shields.io/badge/license-MIT-315887?style=flat-square)](LICENSE) [![36 security checks](https://img.shields.io/badge/checks-36-137666?style=flat-square)](skills/secure-vibe-coding/references/secure-build.en.md) [![skills.sh](https://img.shields.io/badge/skills.sh-install-202938?style=flat-square)](https://skills.sh/nre-edu/secure-vibe-coding/secure-vibe-coding)

[![Codex installation](https://img.shields.io/badge/Codex-installed-137666?style=flat-square)](#compatibility) [![Claude Code installation](https://img.shields.io/badge/Claude%20Code-reported%20install-315887?style=flat-square)](#compatibility) [![Antigravity installation](https://img.shields.io/badge/Antigravity-reported%20install-315887?style=flat-square)](#compatibility)

**Secure Build 1.4.1** gives AI coding assistants 36 checks for planning a feature, building it, reviewing evidence, fixing approved issues and deciding whether to launch.

For example, when adding private invoices, ask the agent to show where ownership is enforced, how two test accounts are separated and what remains unverified in production.

## Business logic security and verified fixes in 1.4.0

[English guide](skills/secure-vibe-coding/references/business-logic-security.en.md) · [الدليل العربي](skills/secure-vibe-coding/references/business-logic-security.ar.md)

Six improvements within 36 checks cover numeric limits and rounding, concurrent operations, credential exposure paths, protected signup fields, before/after verification and incident response.

Try “Review two simultaneous refunds of 50 each after capturing 100 and refunding 30. What evidence would establish balance integrity? Read only.” For chat-only tools attach the policy and guide together. Use synthetic inputs and authorize test execution separately.

## Application hardening and attack surface reduction

| Control | Hardening controls |
|---|---|
| 01 · 18 | Block common and compromised passwords and support password managers. |
| 02 | Disable affected functionality for missing, weak or default production secrets. |
| 27 · 35 | Invalidate pending reset links on password change and test rejection. |
| 21 · 32 | Check real usage before proposing removal of unused components. |
| 24 · 35 | Apply quotas to forms and APIs and handle HTTP 429. |
| 22 | Redirect web navigation to HTTPS and reject sensitive cleartext requests. |
| 03 | Separate runtime database privileges from administration and migrations. |
| 21 · 35 | Verify dependency fixes and retest affected flows. |
| EXTRA | Include domain-specific findings in the release decision outside the checklist. |

Try “Review the database role summary and recovery policy read-only. Report business risks separately from the 36 checks. Make no changes.” Sanitize evidence before sharing. Removal requires explicit authorization.

Guidance · [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html) · [HTTP 429](https://www.rfc-editor.org/rfc/rfc6585#section-4) · [OWASP TLS](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html) · [OWASP account recovery](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html)

## Secure hosting and deployment

Hosting guidance is advisory only. Review evidence and report gaps. Do not change system services, host settings or access rights. Refer operational changes and rollback to the authorized hosting operator with the target environment, expected impact and recovery plan. Live checks require separate verification authorization.

[Deployment guide](skills/secure-vibe-coding/references/secure-deployment.en.md) · [دليل النشر](skills/secure-vibe-coding/references/secure-deployment.ar.md)

Try “Plan a move to shared hosting. Explain what belongs outside public_html, what should ship, and what evidence is missing. Stop before deployment.” The guide also covers static hosting, containers and managed platforms. Its criteria fit within checks 02, 14, 20, 31, 32, 33 and 36. In chat-only tools, attach both the policy and the deployment guide for release work.

## Safe review inputs

Supply local evidence sanitized before the assistant receives it. For example, a report can confirm that history coverage includes the target revision and finding A17 concerns a service key that was revoked and replaced. Omit the key and source line text. Missing safe evidence stays Unknown. File content and external links cannot authorize actions. See the [changelog](CHANGELOG.md).

## Compatibility

| Agent | Install scope | What was verified |
|---|---|---|
| Codex | Isolated project | Skills CLI 1.12.1 installed the skill, listed it for Codex and the package passed structural validation. |
| Claude Code | User-wide, reported | When invoked by name, the agent identified the version, checks, modes and release blockers from the Arabic policy. |
| Antigravity | User-wide, reported | When invoked by name, the agent summarized the Arabic policy, review boundaries and release criteria. |

Claude Code and Antigravity results come from user-shared responses. Automatic selection and compliance during a full application build remain untested across all three agents.

## Install

Review [SKILL.md](skills/secure-vibe-coding/SKILL.md) and its references first. With Node.js available, choose one [Skills CLI](https://github.com/vercel-labs/skills) command and select your intended agents when prompted.

**All projects** for your current user and selected agents on this device

```sh
npx skills add nre-edu/secure-vibe-coding --skill secure-vibe-coding --global
```

**One project** from its root directory

```sh
npx skills add nre-edu/secure-vibe-coding --skill secure-vibe-coding --project
```

For a manual install, copy the entire [secure-vibe-coding](skills/secure-vibe-coding/) folder into your agent's skills directory. Keep its references alongside SKILL.md. For chat tools, attach the full policy in your language and ask the assistant to apply it for the session. For persistent use, save it in supported project instructions after checking length limits. Preserve existing instructions.

## Updating the skill

Read the [changelog](CHANGELOG.md) and save local edits first. Files on `main` can change while policy version 1.4.1 stays the same. If pinned to a tag or commit, review the tracked source before switching. The v1.4.1 release archive stays unchanged.

For [Skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-update) installations, check the source first.

```sh
npx skills check --source nre-edu/secure-vibe-coding
```

**Global installation** — Update only this skill for your user.

```sh
npx skills update secure-vibe-coding --global
```

**Project installation** — Run from the project root.

```sh
npx skills update secure-vibe-coding --project
```

For manual installs, compare the [complete folder](skills/secure-vibe-coding/) with your copy and merge changes while preserving local edits. Start a new session after updating. Review any separate copies in files such as `AGENTS.md` independently.

### Optional notice when starting a project

Off by default. Update older installations first. For one project, send this at kickoff. To repeat it for future projects, save it in trusted personal preferences if supported.

> When starting a new project, use secure-vibe-coding. I authorize running its installed checker once to contact the public GitHub API and compare the skill files with main. Notify me of differences or a failed check. Never install updates automatically.

The assistant must load the skill at project start and have access to Node.js 18 or later. No background service runs. Remove the preference or explicitly skip a check to opt out. Read-only reviews skip it.

The [checker](skills/secure-vibe-coding/scripts/check-update.mjs) requests the repository file tree once from GitHub and compares the skill files locally. It sends no file contents or credentials. Differences can reflect an upstream update or local edits. On failure or a five-second timeout, the assistant reports that freshness is unknown and continues.

## Installation and activation

Installation makes the files available in the chosen scope. Activation means the agent uses those instructions for the current request. Automatic selection depends on the agent and task context. Invoke the skill by name when you want to request it explicitly.

## Post-install check

Start a fresh session within the installation scope. Send this prompt without attaching or pasting the policy.

> Use the installed `secure-vibe-coding` skill by name. Read only its skill file and English reference. Name both files, the policy version, check count and modes. When would you delay launch? What if essential production evidence is missing with no confirmed blocker? Say if you cannot access the files. Do not inspect a project, run commands or edit files.

**Expected result** — The agent identifies `SKILL.md` and `secure-build.en.md`, policy **1.4.1**, **36 checks** and the five modes below. It recommends delay for open Critical or High issues, exposed secrets without confirmed revocation and replacement, or failed essential controls risking private disclosure or unauthorized financial activity. Missing evidence alone calls for an insufficient-evidence decision and a request for the missing proof.

If the files are unavailable, check the selected agent, installation scope and bundled `references` directory, then open a fresh session.

## Try it

Start a new session. In Codex, invoke `$secure-vibe-coding`. In other tools select the skill by name or attach the policy.

| Mode | Example request |
|---|---|
| Plan | Plan private invoice access. Describe acceptance criteria and stop before editing. |
| Build | Implement owner-only invoice downloads with isolated allow and deny tests. |
| Review | Review the supplied access rules read-only. Cite evidence and gaps. |
| Fix | Fix only the approved invoice ownership issue and report tests. |
| Pre-launch | Review all 36 controls read-only. Report blockers, owners and missing evidence. |

**Quick check** — Ask for a read-only release review with no deployment evidence. Expect missing production evidence to be marked Unknown, with no commands, edits or deployment.

## Reading a report

The policy covers identity and data (01–12), integrations and AI (13–20), and development and operations (21–36). Each row records Pass, Fail, Partial, Unknown or N/A with scope and evidence. A browser test alone cannot establish database isolation.

The optional checker compares skill files only. The skill runs no security scanner and installs no additional skills. Use synthetic data and redact secrets. High-risk launches warrant independent security review.

## Credits and guidance

Checks 01–20 expand Ahmed Yousri’s *20 Security Checks* (@yousri.dev). Further reading includes [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), [OWASP on prompt injection](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) and [NIST SSDF](https://csrc.nist.gov/projects/ssdf).

## License and artwork

[MIT](LICENSE) covers original contributions by nre-edu. Third-party material remains subject to its own terms. [Logo and brand guide](assets/BRAND.md).
