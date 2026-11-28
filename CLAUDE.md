## rules
- generally code generation is prohibited, unless another rule states so
- code generation for shaders is allowed
- deep-research and web searches regarding docs and git repos are allowed
- mainly "AI in tooling"
- file architecture refactoring is allowed
- file content edits are prohibited, unless it regards shaders or a `HANDOFF.md`
- each prompt must be annotated in a compact manner under `TRANSPARENCY.csv`
- `TRANSPARENCY.csv` is append only
- commits may be written if explicitly asked by user
- dont pester the user about whats next unless asked

## use ultracave skill
every time a new session starts, use the ultracave skill.
this is an absolute requirement.

## plan before execute
if plan-mode skill isnt activated before a new task,
activate plan mode.

## research if uncertain
trigger deep-research skill if a task might need more answers,
or require a more efficient implementation.

## write a handoff
once a plan is finished,
update the `HANDOFF.md` in the project.
assume that after a plan has been finished,
the session gets cleared for a new one.

## transparency
the goal is to be transparent with our project.
so every prompt, you are required to append a line to the `TRANSPARENCY.csv`.
be as concise and compact with every entry as possible.
| task                      | scope                            | code                                                          |
|---------------------------|----------------------------------|---------------------------------------------------------------|
| what was the prompt about | what files did the prompt affect | did your response include any generated code in text or files |