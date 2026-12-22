![Secure Vibe Coding](assets/banner.svg)

# Secure Vibe Coding

[العربية](README.ar.md) · [English policy](skills/secure-vibe-coding/references/secure-build.en.md) · [القواعد العربية](skills/secure-vibe-coding/references/secure-build.ar.md)

**Secure Build 1.1** gives AI coding assistants 36 checks for planning a feature, building it, reviewing evidence, fixing approved issues and deciding whether to launch.

For example, when adding private invoices, ask the agent to show where ownership is enforced, how two test accounts are separated and what remains unverified in production.

## Install

Review [SKILL.md](skills/secure-vibe-coding/SKILL.md) and the linked policies first. With Node.js and the [Skills CLI](https://github.com/vercel-labs/skills), run this from your project and select the intended agent and scope.

```sh
npx skills add nre-edu/secure-vibe-coding --skill secure-vibe-coding
```

For a manual install, copy the entire [secure-vibe-coding](skills/secure-vibe-coding/) folder into your agent's skills directory. Keep its references alongside SKILL.md. For chat tools, attach the full policy in your language and ask the assistant to apply it for the session. For persistent use, save it in supported project instructions after checking length limits. Preserve existing instructions.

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

This package contains instructions only. It runs no scanner and installs no additional skills. Use synthetic data and redact secrets. High-risk launches warrant independent security review.

## Credits and guidance

Checks 01–20 expand Ahmed Yousri’s *20 Security Checks* (@yousri.dev). Further reading includes [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), [OWASP on prompt injection](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) and [NIST SSDF](https://csrc.nist.gov/projects/ssdf).

## License and artwork

[MIT](LICENSE) covers original contributions by nre-edu. Third-party material remains subject to its own terms. [Logo and brand guide](assets/BRAND.md).
