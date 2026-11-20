/**
 * Keep the computer awake while an agent is working.
 *
 * Holds a sleep/idle inhibitor from when a run starts until pi settles, so
 * long builds and tests are not cut off by suspend. The inhibitor watches
 * pi's own process, so it is released even if pi exits without cleaning up.
 *
 * Linux: systemd-inhibit --what=idle:sleep. macOS: caffeinate -i.
 * Elsewhere, or if the tool is missing, it does nothing.
 */

import { type ChildProcess, spawn } from "node:child_process";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

function inhibitorCommand(): [string, string[]] | undefined {
	const pid = String(process.pid);
	switch (process.platform) {
		case "linux":
			return [
				"systemd-inhibit",
				[
					"--what=idle:sleep",
					"--who=pi",
					"--why=Agent working",
					"--mode=block",
					"tail",
					`--pid=${pid}`,
					"-f",
					"/dev/null",
				],
			];
		case "darwin":
			return ["caffeinate", ["-i", "-w", pid]];
		default:
			return undefined;
	}
}

export default function (pi: ExtensionAPI) {
	let inhibitor: ChildProcess | undefined;

	function hold() {
		if (inhibitor) return;
		const command = inhibitorCommand();
		if (!command) return;
		const child = spawn(command[0], command[1], { stdio: "ignore" });
		child.on("error", () => {
			if (inhibitor === child) inhibitor = undefined;
		});
		child.on("exit", () => {
			if (inhibitor === child) inhibitor = undefined;
		});
		inhibitor = child;
	}

	function release() {
		const child = inhibitor;
		inhibitor = undefined;
		if (child && child.exitCode === null) child.kill();
	}

	pi.on("agent_start", async () => hold());
	pi.on("agent_settled", async () => release());
	pi.on("session_shutdown", async () => release());
}
