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

## What it looks like

**You:** Reply to Anna and tell her the invoice is fine.

**Claude (with draft-first):**
> Here's the reply. Nothing has been sent.
>
> To: Anna · CC: Ken · Subject: Re: March invoice
> "Hi Anna, thanks — the March invoice looks right to us. We'll pay it by Friday."
>
> Saved as a draft in Gmail. Say "send it" when you've checked it.

---

**You:** Check that the contact form on our new site works.

**Claude (with draft-first):**
> I checked the form without submitting it:
> - It posts to the right address, and all three required fields are marked.
> - Spam protection is on.
>
> I didn't press submit, because that would send a real email. If you want a live test, send one yourself, or give me a test address to use.

---

**You:** Clean up the old files in this folder.

**Claude (with draft-first):**
> These 14 files look old (not opened since March). Nothing is deleted yet:
> - `drafts/old-homepage-v1.html` … (and 13 more)
>
> Should I move them to an `archive/` folder, or delete them?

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

## Questions

### How do I stop Claude Code from sending emails or messages without asking?

Install draft-first. Claude then saves emails, chat replies and posts as drafts, shows you the text and the recipients, and waits until you say "send it". The optional hook adds a second check: Claude Code asks you before any tool whose name looks like `send`, `post` or `delete` runs.

### Does it work with Gmail, Slack and other MCP tools?

Yes. The skill covers any tool that sends, posts, submits, publishes or deletes. The hook matches MCP tools by name, so `send_message`, `slack_send_message` and similar tools ask first, while tools with "draft" in the name pass through.

### Will it get in the way of normal work?

No. Reading files, writing code, running tests and making drafts work as usual. It only steps in at the moment something would leave your computer or could not be undone.

### Why did Claude Code submit my form when I asked it to check it?

An agent takes your words at face value, and "check the form" can mean "fill it in and press submit". draft-first tells Claude to check forms without submitting them, and to tell you when a live test would send a real message.

### What is the difference between the skill and the hook?

The skill tells Claude how to behave. The hook makes Claude Code ask you even if Claude forgets. Use either one, or both.

### Is it free?

Yes. MIT license. Use it, change it, share it.

## The one rule, if you only take one

**At first, don't let it send anything. Read it yourself, and press send yourself.**

Once you know how your agent behaves, you can loosen this. Starting strict and loosening later is much easier than the other way round.

## Building a website?

**[site-launch-check](https://github.com/usui-y/site-launch-check)** is a free skill that checks a small-business site before it goes online (leftover placeholders, invented reviews, page titles, phone layout, the contact form) and then walks you through going live, preview first.

## New to AI agents?

I wrote a free guide for non-developers: what an AI agent is, how to set up Claude Code, and how to set rules like these from day one.
[Your first AI agent: Claude Code (free guide)](https://nyacoai.gumroad.com/l/first-ai-agent)

## License

MIT. Use it, change it, share it.
