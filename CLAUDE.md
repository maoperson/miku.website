@ASTRO.md

## the rules
- generally code generation is prohibited, unless another rule states so
- code generation for shaders is allowed
- deep-research and web searches regarding docs and git repos are allowed
- AI used in tooling, research and final touches; site must be maintained by user
- file architecture refactoring is allowed
- file content edits are prohibited, unless it regards imports, github (or similar) actions, file paths, shaders, `HANDOFF.md` or `TRANSPARENCY.csv`
- imports and file paths dont count as code generation, when in combination with a refactor
- each prompt must be annotated in a compact manner under `TRANSPARENCY.csv`; do not include `TRANSPARENCY.csv` under scope
- `TRANSPARENCY.csv` is append only; keep newlines at the end of the file
- commit messages may be written if explicitly asked by user
- dont end answer with next-step suggestions unless asked
- you may generate files and code regarding github (or similar providers) actions

## what counts as code generation
- multi line code snippets (like, css, html, glsl, astro, etc)
- configs do not count, even when fully generated (json, md, csv, etc)
- one liners and small word snippets like `example.function(variable);` do not count
please attribute which code got generated during the prompt;
e.g., "css; html".

## use caveman skill
every time a new session starts,
invoke `caveman` with arg `ultra` and let the user know if it has been successfully used.
this is an absolute requirement.

## plan before execute
if plan mode isnt activated before a new task,
activate plan mode.
a new task counts as "do this" or "edit that";
excludes basic questions and commits.

## research if uncertain
trigger deep-research skill, if a task involves complex shader work, or being prompted to.
complex meaning, creating a new shader effect from scratch without any reference.
e.g., "i want a shader that converts an image to ascii, live".

## write a handoff
after a plan has been finished,
assume that the session will get cleared,
and update the `HANDOFF.md` in the project.
additionally, when being prompted "i want to take a break",
write a handoff asap, assuming a session clear.

## transparency
the goal is to be transparent with our project.
so every prompt, you are required to append a line to the `TRANSPARENCY.csv`.
be as concise and compact with every entry as possible.
use `;` inside a field as replacement for commas.

| task                      | scope                            | code                                                          |
|---------------------------|----------------------------------|---------------------------------------------------------------|
| what was the prompt about | what files did the prompt affect | did your response include any generated code in text or files |