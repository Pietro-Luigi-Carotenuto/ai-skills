# AI Skills

A collection of AI skills I build and test in my own projects.

## [Short Video Loop Director](skills/short-video-loop-director/SKILL.md)

Plan YouTube Shorts, Instagram Reels or TikTok videos. Turn a photo, raw footage or a rough idea into a short video with a clear payoff. Compare three original concepts and, when supported by similar high-performing videos, a fourth research-based option. Then pick one and review a timed storyboard before the agent edits anything.

[![Watch Version A on YouTube](https://i.ytimg.com/vi/KKxZxMtu1Co/hqdefault.jpg)](https://youtube.com/shorts/KKxZxMtu1Co)

[Version A · 18 seconds](https://youtube.com/shorts/KKxZxMtu1Co)

[Version B · 14.5 seconds](https://youtube.com/shorts/UDwCfcDZz1k) · [Compare both edits](examples/short-video-loop-director/watercolor.md#version-b)

**Try it with one image**

> Use Short Video Loop Director to plan a YouTube Short from my finished watercolor. Teach beginners how the fence creates depth. Keep the close-ups steady and explain why someone would subscribe.

[Walk through the watercolor example](examples/short-video-loop-director/watercolor.md) · [Explore the visual preset](skills/short-video-loop-director/references/profiles/watercolor.md)

### Getting started

1. Download this repository or clone it with `git clone https://github.com/Pietro-Luigi-Carotenuto/ai-skills.git`.
2. Copy the entire `skills/short-video-loop-director` directory into your agent's skills directory, preserving the references. For a manual trial, give an assistant with file access the folder and ask it to follow `SKILL.md`.
3. Supply your own material and name your audience and platform. Choose a concept, then approve or revise the storyboard.

With footage, the skill searches for comparable videos before presenting concepts. It uses public search or available analytics and keeps your footage local. Say “skip research” to work offline. See [how references are selected](skills/short-video-loop-director/references/similar-videos.md).

Planning works with text alone. Inspecting footage requires media access. Rendering requires an editor such as FFmpeg. The agent can provide editing instructions if rendering is unavailable. Publishing needs separate permission.

Reach and conversion scores are editorial estimates. Measure real results using your own analytics.

## Contributing and license

See [contributing guidelines](CONTRIBUTING.md) and the [MIT license](LICENSE). Linked videos and third-party media retain their own terms.

## Adding a skill

Use one folder per skill under `skills/`. Include its purpose, required tools and a reproducible example. Keep private media, credentials and generated exports out of commits. Run `node scripts/check.mjs` to validate the catalog and local links.
