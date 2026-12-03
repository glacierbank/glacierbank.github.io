.PHONY: check serve

# Run all project checks (same command CI and the git hooks run).
check:
	@sh scripts/check.sh

# Preview locally on this session's workflow port.
serve:
	@python3 -m http.server $${WORKFLOW_PORT_BASE:-40100}
