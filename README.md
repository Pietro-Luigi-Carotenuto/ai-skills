# AI Skills

A collection of AI skills I build and test in my own projects.

## [Reel Loop Agent](skills/reel-loop-agent/SKILL.md)

Turn a photo, raw footage or a rough idea into a short video with a clear payoff. Compare three concepts, pick one and review a timed storyboard before the agent edits anything.

[![Watch the winter watercolor Short on YouTube](https://i.ytimg.com/vi/KKxZxMtu1Co/hqdefault.jpg)](https://youtube.com/shorts/KKxZxMtu1Co)

[Watch the 18-second watercolor lesson on YouTube](https://youtube.com/shorts/KKxZxMtu1Co)

[Watch the 14.5-second V13 edit](https://youtube.com/shorts/UDwCfcDZz1k) · [Compare both edits](examples/watercolor.md#v13)

**Try it with one image**

> Use Reel Loop Agent to plan a YouTube Short from my finished watercolor. Teach beginners how the fence creates depth. Keep the close-ups steady and explain why someone would subscribe.

[Walk through the watercolor example](examples/watercolor.md) · [Explore the visual preset](skills/reel-loop-agent/references/profiles/watercolor.md)

### Getting started

1. Download this repository or clone it with `git clone https://github.com/Pietro-Luigi-Carotenuto/ai-skills.git`.
2. Copy the entire `skills/reel-loop-agent` directory into your agent's skills directory, preserving the references. For a manual trial, give an assistant with file access the folder and ask it to follow `SKILL.md`.
3. Supply your own material and name your audience and platform. Choose a concept, then approve or revise the storyboard.

Planning works with text alone. Inspecting footage requires media access. Rendering requires an editor such as FFmpeg. The agent can provide editing instructions if rendering is unavailable. Publishing needs separate permission.

Reach and conversion scores are editorial estimates. Measure real results using your own analytics.

## Adding a skill

Use one folder per skill under `skills/`. Include its purpose, required tools and a reproducible example. Keep private media, credentials and generated exports out of commits. Run `node scripts/check.mjs` to validate the catalog and local links.
