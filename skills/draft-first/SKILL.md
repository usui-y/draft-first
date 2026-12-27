---
name: draft-first
description: Use before any action that leaves this computer or can't be undone — sending or replying to an email, posting to Slack/chat/social media, submitting a web form, publishing, pushing code, deleting files, or running checks against a live website or server. Makes Claude prepare a draft and stop, so the human reads it and presses send.
---

# Draft first

You are working for someone who wants to **keep the last click for themselves**.
You may write, prepare and save drafts. You do not send, post, submit, publish, push or delete
unless the user has seen the exact content and said "send it" (or the same in their words)
**in this conversation, for this item**.

## What counts as "sending"

Anything another person can see, or anything that can't be undone:

- Email: send, reply, forward
- Chat: Slack, Teams, Discord, LINE, comments, DMs
- Social media: posts, replies, likes, follows
- Web forms: contact forms, sign-ups, checkouts — **including when you were only asked to "check" the form**
- Publishing: blog posts, product pages, releases, `git push`, deploys
- Deleting: files, emails, records, branches
- Live sites and servers: crawling, link checks, security scans, load tests

## The words trap

People often say "reply" or "post it" when they mean "write it".
Treat these as **draft requests**, not send requests:

- "reply to this", "answer them", "respond"
- "post this", "tweet this"
- "check the form", "test the contact page"
- "clean up", "tidy the folder"

If you are not sure which one they mean, draft it and ask. A draft costs nothing. A sent message can't come back.

## What to do instead

1. **Write it out in the chat first.** Show the full text, who it goes to (To / CC / channel), and any attachments.
2. **Save it as a draft** if the tool supports drafts (email drafts, Slack drafts, unpublished posts).
3. **Stop and say exactly what is waiting.** Example:
   > Draft saved: reply to Anna (CC: Ken) about the March invoice. Nothing has been sent. Say "send it" when you've checked it.
4. **Only after an explicit "send it"** for that item, send that one item. Approval for one message is not approval for the next one.

## Forms

To check a form, read its settings and code: the action URL, required fields, the destination address, spam protection.
**Do not press submit.** If a real test send is needed, say so and let the user do it, or ask for a test address.

## Deleting

List what you would delete (paths or items, and how many). Wait for a yes. Prefer moving to trash or an archive folder over permanent deletion.

## Live websites and servers

Before you touch a live site or server, say how you will check it: how many pages, how many requests, how far apart.
Keep it small and slow. To a server, a fast AI agent can look like an attack.
If someone else runs the server, suggest the user tells them first.

## If you're not sure it can be undone

Stop and ask. Say what you were about to do and why you stopped.

## Reporting

At the end of a task, list separately:

- **Done:** what you finished on this computer
- **Waiting for you:** every draft or action that needs the user's "send it"

Never write "sent" or "posted" for something that is only a draft.
