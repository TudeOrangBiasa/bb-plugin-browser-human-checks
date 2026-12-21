import type { BbPluginApi } from "@get-bb/plugin-sdk";

const INSTRUCTIONS = `When a browser session you control reaches a CAPTCHA or other human check, run \`bb browser-human-checks status --json\` before interacting with it, and follow the answer:
- \`"allowed": true\`: you may try to get through the check as a normal visitor would (click the checkbox, follow the visible challenge, or ask the user when the site offers a handoff). Do not bypass, script around, or use third-party solving services for the check; if it does not pass after a reasonable attempt, stop and tell the user.
- \`"allowed": false\`: do not interact with the check. Stop and tell the user which page and check blocked you so they can complete it themselves; in a desktop browser session the user can use Take over.
If the command fails or is unavailable, treat human checks as not allowed.`;

const USAGE = "Usage: bb browser-human-checks status [--json]";

export default async function browserHumanChecksPlugin(bb: BbPluginApi) {
  const settings = bb.settings.define({
    allowHumanChecks: {
      type: "boolean",
      label: "CAPTCHAs and other human checks",
      description:
        "Let agents try to get through a website's CAPTCHA or other human check in the browsers they control. Some websites' terms do not allow this, and a site may block an account that tries it.",
      default: false,
    },
  });

  bb.agents.configure(() => ({
    tools: [],
    skills: [],
    instructions: INSTRUCTIONS,
  }));

  bb.cli.register({
    name: "browser-human-checks",
    summary: "Check whether agents may try CAPTCHAs and other human checks",
    commands: [
      {
        name: "status",
        summary: "Print whether human checks are allowed",
        usage: USAGE,
      },
    ],
    async run(argv) {
      const json = argv.includes("--json");
      const args = argv.filter((arg) => arg !== "--json");
      if (args.length !== 1 || args[0] !== "status") {
        return { exitCode: 1, stderr: USAGE };
      }
      const { allowHumanChecks } = await settings.get();
      return {
        exitCode: 0,
        stdout: json
          ? JSON.stringify({ allowed: allowHumanChecks })
          : allowHumanChecks
            ? "Human checks: allowed"
            : "Human checks: blocked",
      };
    },
  });

  bb.log.info("loaded");
}
