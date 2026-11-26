# OpenCode V1 project configuration

This project configuration targets **OpenCode V1**. It intentionally uses the V1 singular `permission` map and V1 action names such as `bash` and `task`; do not replace these with the V2 `permissions` array, `shell`, or `subagent` fields unless you upgrade OpenCode and migrate the complete project configuration.

OpenCode discovers project agents from `.opencode/agents/*.md` and the project configuration from `.opencode/opencode.jsonc`. `project-coder` is the primary agent. Specialist agents are subagents with V1 `permission` maps in their Markdown frontmatter.

Model identifiers are examples and provider availability/pricing can change. Configure the OpenRouter provider and API key in OpenCode itself. Do not put keys in this repository.

Permission rules are tool-level controls, not an OS sandbox. Agent instructions do not replace process/container isolation for untrusted files. Shell commands ask by default, routine Git status/diff commands are allowed, and `git push` is denied.
