# draft-first

**A free Claude Code skill that keeps the last click for you.**
Claude writes the email, the Slack reply, the post. You read it and press send.

## Why I made this

I lead a small web design team and run most of my work through Claude Code.
In my first weeks, two things happened:

- I asked Claude to **check** a client's contact form. It checked it by **submitting** it. A real email went to the client.
- I typed "reply" when I meant "draft a reply". It posted to Slack right away.

No harm done, but I learned that an agent takes your words at face value.
This skill is the set of rules I wish I'd had on day one.
The full story: [My AI Agent Sent Something I Never Meant to Send](https://medium.com/@nyaco_ai) (Medium).

## What's inside

| File | What it does |
|---|---|
| `skills/draft-first/SKILL.md` | The skill. Claude drafts, shows you the text, and waits for "send it". Covers email, chat, social posts, forms, publishing, deleting and live-site checks. |
| `CLAUDE-md-rules.md` | Six short rules to paste into your `CLAUDE.md` if you prefer rules over a skill. |
| `hooks/draft-first-guard.js` | Optional safety net. Before Claude runs `git push`, a `curl` POST, `rm -rf`, a deploy, or any MCP tool named like `send_*` / `post_*` / `delete_*`, Claude Code asks you first. Drafts pass through. |

The skill tells Claude what to do. The hook makes Claude Code ask you even if Claude forgets.
Use either one, or both.

## Install

### 1. The skill (2 minutes)

One command, with the [skills](https://skills.sh) installer:

```bash
npx skills add usui-y/draft-first
```

Or copy the `skills/draft-first` folder into your skills folder by hand:

```bash
# for all your projects
mkdir -p ~/.claude/skills
cp -r skills/draft-first ~/.claude/skills/

# or for one project only
mkdir -p .claude/skills
cp -r skills/draft-first .claude/skills/
```

Restart Claude Code. It loads the skill when you ask it to send, post, submit, delete or check a live site.

### 2. The hook (optional)

```bash
mkdir -p ~/.claude/hooks
cp hooks/draft-first-guard.js ~/.claude/hooks/
```

Then add the `hooks` block from `hooks/settings-example.json` to `~/.claude/settings.json`.
If that file already has a `hooks` section, merge it in by hand.

The hook never blocks anything on its own. It only switches the action to "ask me first".
It needs Node.js, which Claude Code already uses.

### 3. Or just the rules

Paste `CLAUDE-md-rules.md` into your `CLAUDE.md`. That's it.

## The one rule, if you only take one

**At first, don't let it send anything. Read it yourself, and press send yourself.**

Once you know how your agent behaves, you can loosen this. Starting strict and loosening later is much easier than the other way round.

## New to AI agents?

I wrote a free guide for non-developers: what an AI agent is, how to set up Claude Code, and how to set rules like these from day one.
[Your first AI agent: Claude Code (free guide)](https://nyacoai.gumroad.com/l/first-ai-agent)

## License

MIT. Use it, change it, share it.
