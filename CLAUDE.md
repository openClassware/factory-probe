# factory-probe

Probe-Repository der Software Factory (`openClassware/factory`): ein minimales Ziel-Repository, an dem die Factory selbst geprüft wird. Der Code ist absichtlich trivial; er dient nur als Gegenstand von Spec-Läufen.

## Entwicklung

- Node, ES-Module, kein Build-Schritt. Quellen in `src/`, Tests in `test/` (vitest).
- `npm ci`, dann `npm test`.
- Jede Funktion bekommt einen Test in `test/<datei>.test.js`.
- `.factory/` ist der Vertrag mit der Software Factory (Dockerfile, `setup.sh`, `test.sh`, `allowlist`). Nicht ändern, außer eine Spec verlangt es.

## Agent skills

### Issue tracker

Issues und Specs liegen in den GitHub Issues von openClassware/factory-probe (`gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

Standard-Vokabular: needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` und `docs/adr/` im Repo-Root. See `docs/agents/domain.md`.
