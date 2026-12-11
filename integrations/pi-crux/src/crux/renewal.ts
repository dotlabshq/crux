/**
 * Session renewal (skills/crux-team § Sessions → Renewal).
 *
 * pi's signal is compaction: when the context was compacted, the session
 * finishes its step, updates its session file and asks its parent session
 * to renew it. This module only builds the paths and the text; the
 * extension decides when to show it.
 */
import type { CruxContext } from "./resolve.ts";

/** Folder of the team's session files; undefined outside a company or when no team owns cwd. */
export function sessionsDir(c: CruxContext): string | undefined {
	if (c.kind !== "company" || !c.team) return undefined;
	return `${c.workspaceDir}/${c.team.id}/sessions`;
}

/** The instruction given to a main session after its context was compacted. */
export function renewalNotice(c: CruxContext): string | undefined {
	const dir = sessionsDir(c);
	if (!dir) return undefined;
	const isCoordinator = c.kind === "company" && c.team?.id === c.coordinatorId;
	const asker = isCoordinator ? "the operator" : "your parent session";
	return [
		"Crux renewal: your context was just compacted.",
		`Finish the current step safely, update your session file in ${dir}/`,
		"(_team.md for a team or coordinator session, {project}.md or {project}/{subproject}.md for a project session),",
		`then ask ${asker} to renew you. A task: session keeps no file and is not renewed; report to your parent instead.`,
		"Rule: skills/crux-team/SKILL.md § Sessions → Renewal.",
	].join("\n");
}
