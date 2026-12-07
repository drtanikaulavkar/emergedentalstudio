import {existsSync} from "node:fs";
import {spawn} from "node:child_process";
import {basename, extname, join} from "node:path";

const scriptName = basename(process.argv[1] || "");
const verb = basename(scriptName, extname(scriptName));
const launcherName = process.platform === "win32" ? "impeccable.cmd" : "impeccable";

const candidateSkillDirs = [
  process.env.IMPECCABLE_SKILL_DIR,
  process.env.CODEX_HOME ? join(process.env.CODEX_HOME, "skills", "impeccable") : null,
  process.env.USERPROFILE ? join(process.env.USERPROFILE, ".codex", "skills", "impeccable") : null,
  process.env.HOME ? join(process.env.HOME, ".codex", "skills", "impeccable") : null,
  process.env.HOME ? join(process.env.HOME, ".agents", "skills", "impeccable") : null,
  process.env.HOME ? join(process.env.HOME, ".claude", "skills", "impeccable") : null
].filter(Boolean);

// Current Impeccable releases ship one launcher (`scripts/impeccable <verb>`);
// older releases shipped one Node script per verb (`scripts/<verb>.mjs`).
const resolved = candidateSkillDirs
  .flatMap((skillDir) => [
    {path: join(skillDir, "scripts", launcherName), args: [verb]},
    {path: join(skillDir, "scripts", scriptName), node: true, args: []}
  ])
  .find((candidate) => existsSync(candidate.path));

if (!resolved) {
  console.error(
    [
      `Could not find the installed impeccable helper script "${scriptName}".`,
      "Checked:",
      ...candidateSkillDirs.map((skillDir) => `- ${join(skillDir, "scripts")}`),
      "",
      "Run `npx impeccable install --global`, or set IMPECCABLE_SKILL_DIR to the installed impeccable skill directory."
    ].join("\n")
  );
  process.exitCode = 1;
} else {
  const command = resolved.node ? process.execPath : resolved.path;
  const commandArgs = resolved.node
    ? [resolved.path, ...process.argv.slice(2)]
    : [...resolved.args, ...process.argv.slice(2)];
  const child = spawn(command, commandArgs, {
    env: process.env,
    stdio: "inherit",
    shell: process.platform === "win32" && !resolved.node
  });

  const exitCode = await new Promise((resolve) => {
    child.on("error", (error) => {
      console.error(error);
      resolve(1);
    });
    child.on("exit", (code, signal) => {
      if (signal) {
        console.error(`Impeccable helper script exited with signal ${signal}.`);
        resolve(1);
        return;
      }
      resolve(code ?? 0);
    });
  });

  process.exitCode = exitCode;
}
