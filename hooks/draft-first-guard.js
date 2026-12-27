#!/usr/bin/env node
// draft-first guard — a Claude Code PreToolUse hook.
// It does not block anything. When Claude is about to run something that sends,
// publishes or deletes, it makes Claude Code ask you first ("ask"), even if you
// usually allow that tool.
// MIT License.

let raw = "";
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    process.exit(0); // never break Claude Code because of this hook
  }

  const tool = String(input.tool_name || "");
  const args = input.tool_input || {};
  let reason = null;

  if (tool === "Bash") {
    const cmd = String(args.command || "");
    const rules = [
      [/\bgit\s+push\b/, "git push publishes your code"],
      [/\b(npm|pnpm|yarn)\s+publish\b/, "publishes a package"],
      [/\bgh\s+(pr|issue|release)\s+(create|comment|merge|close)\b/, "posts to GitHub"],
      [/\bcurl\b[^|;&]*(\s-X\s*(POST|PUT|PATCH|DELETE)\b|\s(-d|--data\S*|-F|--form)\s)/i, "sends data to a server"],
      [/\b(sendmail|mail|mutt)\b\s/, "sends an email"],
      [/\brm\s+(-\w*r\w*|-\w*f\w*|--recursive|--force)\b/, "deletes files"],
      [/\b(vercel|netlify|firebase|wrangler)\b.*\b(deploy|--prod)\b/, "deploys a live site"],
    ];
    for (const [re, why] of rules) {
      if (re.test(cmd)) {
        reason = why;
        break;
      }
    }
  } else if (tool.startsWith("mcp__")) {
    // MCP tools: decide by the tool's own name (e.g. mcp__gmail__send_message)
    const action = tool.split("__").pop().toLowerCase();
    const m = action.match(
      /(^|_)(send|reply|forward|post|publish|submit|tweet|comment|delete|trash|remove|merge|deploy)(_|$)/
    );
    if (m && !/draft/.test(action)) reason = `"${action}" may send or delete something`;
  }

  if (!reason) process.exit(0);

  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: `draft-first: ${reason}. Check it before you allow it.`,
      },
    })
  );
  process.exit(0);
});
