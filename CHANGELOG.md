# Changelog

Framework changes that change how sessions, teams or companies behave.
Newest first. Install with `{framework-home}/scripts/update.sh`.

## 2026-12-11 — Session names and lossless renewal

One session model for every company (decided by the dotlabs operator,
board request `01M9J6KJS0JV3HKF9KS06P1E6H`).

- **Names** (`crux-team` § Sessions): `{company} company`,
  `{company}/{team}`, `{company}/{team}/{project}`,
  `{company}/{team}/{project}/{subproject}`, and
  `task:{parent session name} · {topic}` for parallel work. The
  ` team session` suffix is gone. A task tool's step label (`via`) is the
  session name.
- **Who opens**: only the session one level above. Owners are asked
  directly; the parent decides small sub-repository changes; task sessions
  only for parallel work, never renewed, archived without asking; main
  sessions archived on the operator's approval.
- **Session file**: every main session keeps a short index in
  `.crux/workspace/{team}/sessions/` (`_team.md`, `{project}.md`,
  `{project}/{subproject}.md`; coordinator `coordinator/sessions/_team.md`),
  local and gitignored, updated at the end of every piece of work and read
  whole at session start.
- **Renewal**: on the environment's compaction or context-full signal, the
  session finishes its step, updates its file and asks its parent to renew
  it; the new session reports from the file.
- `clave-workflow-manager`: `via` is the session name; the
  `team:project@person` form is dropped.
- `AGENT.template` § Context Budget loads the session file at start.
- `company.sh` / `company.ps1`: `init` and `team add` create the sessions
  folders.
- **pi-crux 0.2.0**: after `session_compact`, the next run carries the
  renewal notice for main sessions.

## 2026-11-09

- Installers always install task-tool skills (`category: task-tool`).
- `crux-team` § Sessions: first session layout (superseded above).
