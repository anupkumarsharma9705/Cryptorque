# gstack skill routing (portfolio project)

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec
- Performance benchmark → invoke /benchmark or /benchmark-models
- Security audit → invoke /cso
- Create diagram → invoke /diagram
- Generate docs → invoke /document-generate
- Release docs audit → invoke /document-release
- Cross-model eval → invoke /eval-plan
- Browser test/scrape → invoke /browse or /scrape
- iOS QA → invoke /ios-qa
- Build check loop → invoke /build-check
- Run away threads → invoke /runaway-stopper