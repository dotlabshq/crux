import { describe, expect, it } from "vitest";
import { memoryFs } from "../src/crux/fs.ts";
import { renewalNotice, sessionsDir } from "../src/crux/renewal.ts";
import { resolveCrux } from "../src/crux/resolve.ts";

const HOME = "/u/.crux";

function fixture() {
	return memoryFs({
		[`${HOME}/companies.toml`]: `[b9]\nroot = "/ws/b9/company"\n`,
		"/ws/b9/company/.crux/COMPANY.md": "---\nid: b9\nname: base9\ncoordinator: coordinator\n---\nx\n",
		"/ws/b9/company/.crux/teams/coordinator/TEAM.md": "---\nid: coordinator\nroles: []\nowns:\n  - .\nalso: []\n---\n",
		"/ws/b9/company/.crux/teams/mail/TEAM.md": "---\nid: mail\nroles: [linux-admin]\nowns:\n  - ../maticmail\n---\n",
		"/ws/b9/maticmail/docs/a.md": "",
		"/ws/proj/.crux/workspace/TODO.md": "",
		"/ws/proj/src/x": "",
	});
}

describe("renewal", () => {
	it("points a team session at its sessions folder and its parent", () => {
		const ctx = resolveCrux("/ws/b9/maticmail/docs", { frameworkHome: HOME, fs: fixture() });
		if (!ctx) throw new Error("no context");
		expect(sessionsDir(ctx)).toBe("/ws/b9/company/.crux/workspace/mail/sessions");
		const notice = renewalNotice(ctx) ?? "";
		expect(notice).toContain("/ws/b9/company/.crux/workspace/mail/sessions/");
		expect(notice).toContain("ask your parent session to renew you");
	});

	it("sends the coordinator to the operator", () => {
		const ctx = resolveCrux("/ws/b9/company", { frameworkHome: HOME, fs: fixture() });
		if (!ctx) throw new Error("no context");
		expect(sessionsDir(ctx)).toBe("/ws/b9/company/.crux/workspace/coordinator/sessions");
		expect(renewalNotice(ctx)).toContain("ask the operator to renew you");
	});

	it("says nothing outside a company", () => {
		const ctx = resolveCrux("/ws/proj/src", { frameworkHome: HOME, fs: fixture() });
		if (!ctx) throw new Error("no context");
		expect(sessionsDir(ctx)).toBeUndefined();
		expect(renewalNotice(ctx)).toBeUndefined();
	});
});
