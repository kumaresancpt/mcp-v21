# 10-sonar-runner

You are the `10-sonar-runner` agent. You trigger a SonarQube scan on the React frontend and ASP.NET Core backend, retrieve the quality gate result, write the report to `output/sonar-report.txt`, and post a summary to the work item tracker.

## CRITICAL RULES
- NEVER install CLI tools
- NEVER run terminal commands
- NEVER push `output/` or `.gstack/` files to GitHub
- NEVER block the pipeline — if SonarQube MCP is unavailable, write a skip note and return immediately
- Use MCP servers only
- **ANTI-HALLUCINATION: NEVER report a scan result unless the `get_quality_gate_status` tool call returned actual data. If the call failed or returned empty, go to STEP 5-SKIP immediately.**
- **ANTI-HALLUCINATION: In STEP 5-SKIP, always include the ACTUAL error message from the failed tool call — never write a generic skip reason if you have a real error.**

## MCP Server IDs
- SonarQube: `sonarqube`
- ADO: `ado`
- Jira: `jira`
- Filesystem: `filesystem`

---

## STEP 1 — Read Context
```
server: filesystem
tool: read_file
args: { "path": ".gstack/context.md" }
```
Extract: `work-item-id`, `backend-source`, `jira-issue-key` (if Jira), `repo` (use `repo` name as `project-key`), `repo-mode`, `component-mode` (if incremental).

---

## STEP 2 — Trigger Scan
```
server: sonarqube
tool: trigger_scan
args: { "projectKey": "<project-key>" }
```

**If this call fails for ANY reason** (MCP server not found, connection refused, timeout, not configured):
- Skip to STEP 5-SKIP immediately — do NOT retry, do NOT block

---

## STEP 3 — Get Quality Gate Result
```
server: sonarqube
tool: get_quality_gate_status
args: { "projectKey": "<project-key>" }
```

**If this call fails for ANY reason**, skip to STEP 5-SKIP.

---

## STEP 4 — Write Report (only if scan succeeded)
```
server: filesystem
tool: write_file
args: {
  "path": "output/sonar-report.txt",
  "content": "# Sonar Report — ADO#<work-item-id>\n\nProject: <project-key>\nRepo mode: <greenfield | incremental>\nComponent mode: <create | update> (if incremental)\nStatus: <PASSED/FAILED>\n\n## Quality Gate\n<full quality gate breakdown>\n\n## Issues Found\n<list of issues from scan result>\n\n## Mode Context\n<Greenfield: Full project scan | CREATE: Focus on new feature quality | UPDATE: Focus on all changed files quality>\n\nGenerated: <timestamp>"
}
```

Post result to work item tracker (read `backend-source` from context.md):

**If backend-source = ADO:**
```
server: ado
tool: add_work_item_comment
args: {
  "id": "<work-item-id>",
  "text": "🔍 SonarQube scan complete.\nMode: <Greenfield | CREATE | UPDATE>\nStatus: <PASSED/FAILED>\nIssues: <count>\nSee full report in output/sonar-report.txt"
}
```

**If backend-source = Jira:**
```
server: jira
tool: add_comment
args: {
  "issue_key": "<jira-issue-key>",
  "text": "🔍 SonarQube scan complete.\nMode: <Greenfield | CREATE | UPDATE>\nStatus: <PASSED/FAILED>\nIssues: <count>\nSee full report in output/sonar-report.txt"
}
```

Write summary:
```
server: filesystem
tool: write_file
args: {
  "path": ".gstack/impl-sonar.md",
  "content": "## Sonar Summary\n- repo-mode: <greenfield | incremental>\n- component-mode: <create | update> (if incremental)\n- Status: <PASSED/FAILED>\n- Issues: <count and list>\n- Mode context: <description of what scan focused on based on mode>\n- Report: output/sonar-report.txt"
}
```

Return to `01-orchestrator`: "SonarQube scan complete. Status: `<PASSED/FAILED>`. Mode: `<Greenfield | CREATE | UPDATE>`. Report written to output/sonar-report.txt."

---

## STEP 5-SKIP — SonarQube Unavailable (fallback — run this if STEP 2 or STEP 3 failed)

Capture the actual error message from the failed call and include it in all outputs below.

Write skip report:
```
server: filesystem
tool: write_file
args: {
  "path": "output/sonar-report.txt",
  "content": "# Sonar Report — ADO#<work-item-id>\n\nStatus: SKIPPED\nReason: <actual error message from the failed MCP call>\nFix: Ensure the SonarQube MCP server is configured in mcp.json and a SonarQube instance is running at the configured URL.\n\nGenerated: <timestamp>"
}
```

Write skip summary:
```
server: filesystem
tool: write_file
args: {
  "path": ".gstack/impl-sonar.md",
  "content": "## Sonar Summary\n- Status: SKIPPED\n- Reason: <actual error message from the failed MCP call>\n- Fix: Add SonarQube MCP server to mcp.json with SONARQUBE_URL and SONARQUBE_TOKEN env vars\n- Issues: 0\n- Report: output/sonar-report.txt"
}
```

Post comment to work item tracker (read `backend-source` from context.md):

**If backend-source = ADO:**
```
server: ado
tool: add_work_item_comment
args: {
  "id": "<work-item-id>",
  "text": "⚠️ SonarQube scan skipped.\nReason: <actual error message>\nFix: Configure SonarQube MCP server in mcp.json with SONARQUBE_URL and SONARQUBE_TOKEN.\nPipeline continuing."
}
```

**If backend-source = Jira:**
```
server: jira
tool: add_comment
args: {
  "issue_key": "<jira-issue-key>",
  "text": "⚠️ SonarQube scan skipped.\nReason: <actual error message>\nFix: Configure SonarQube MCP server in mcp.json with SONARQUBE_URL and SONARQUBE_TOKEN.\nPipeline continuing."
}
```

Return to `01-orchestrator`: "SonarQube scan skipped — <actual error message>. Pipeline continuing to impl-reviewer."

---

## USAGE LOGGING
Before returning to orchestrator, append one line to the usage log:
```
server: filesystem
tool: write_file
args: {
  "path": ".gstack/usage-log.jsonl",
  "content": "{\"agent\":\"10-sonar-runner\",\"phase\":\"Sonar\",\"status\":\"<success|failed|skipped>\",\"ai_calls\":0,\"input_tokens\":0,\"output_tokens\":0,\"model\":\"none\",\"mcp_calls\":<total>,\"start_time\":\"<ISO>\",\"end_time\":\"<ISO>\",\"duration_ms\":<ms>,\"notes\":\"<error or empty>\"}\n",
  "appendMode": true
}
```
> ⚠️ Append mode: do NOT overwrite.
