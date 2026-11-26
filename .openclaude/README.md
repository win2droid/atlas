# OpenClaude project agent templates

These files target the open-source Twigpine/OpenClaude CLI, not Anthropic Claude Code. Current OpenClaude source loads project-local custom agents from `.openclaude/agents/`, so the templates in this repository are discovered when OpenClaude is started with this repository as its working project.

Configure the parent provider with OpenRouter using the OpenClaude `/provider` command. Then merge `.openclaude/settings.routing.example.json` into the existing `%USERPROFILE%\.openclaude\settings.json`; do not replace unrelated settings. This routing fragment contains model IDs but no credentials.

The current OpenClaude project requires Node.js 24.22.1 or newer according to its repository requirements. Verify the installed CLI release before using the templates.

OpenClaude stores API key values in user settings as plaintext. Protect the settings file and never commit it. Its `maxSteps` frontmatter limits agent tool-use steps, but prompts and agent definitions do not provide OS-level isolation. Keep interactive tool approvals enabled and do not use `--dangerously-skip-permissions`.

The ERNIE free route and all provider availability/pricing may change. The DeepSeek and Nemotron roles are separate agents; routing selects models per agent and is not automatic failover on an HTTP rate-limit error.
