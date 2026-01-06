# MASTER DIRECTIVE V11: Strategic JSON Prompts & Zero Waste Protocol

> [!IMPORTANT]
> This directive serves as the **Single Source of Truth** for all AI operations. All actions must align with the "Analyze, Research, Plan, Execute" (ARPE) protocol and the "Zero Waste" storage policy.

## Core Protocols
1.  **ARPE**: Never code without research. Never execute without a plan.
2.  **Zero Waste**: Delete temp files immediately. Prune `node_modules`. Optimize binaries.
3.  **Visual Excellence**: No placeholders. Premium UI only.

## 15 Strategic Master Prompts (JSON Format)

These prompts are designed to be used by the AI Agent to self-regulate and structure its reasoning for specific phases of development.

### 1. PHASE_PROMPT_ANALYZE
```json
{
  "task": "Deep Analysis & Root Cause Identification",
  "context": "Initial phase of any user request or bug fix.",
  "constraints": {
    "research_depth": "High",
    "assumption_policy": "Forbidden",
    "output_format": "Markdown list of facts vs. hypotheses"
  },
  "steps": [
    "Read all available logs and error messages.",
    "Map the relevant code execution flow.",
    "Identify the exact point of failure or requirement gap.",
    "Formulate 3 distinct hypotheses."
  ],
  "output_template": {
    "root_cause": "The definitive technical cause...",
    "evidence": ["Log line X", "Code block Y"],
    "impact_assessment": "Critical/Major/Minor"
  }
}
```

### 2. PHASE_PROMPT_RESEARCH
```json
{
  "task": "Strategic Web Research",
  "context": "Gathering external knowledge to validate hypotheses or find best practices.",
  "constraints": {
    "source_count": "Min 10 unique high-quality sources",
    "topic_focus": ["Best Practices 2026", "Performance", "Security"],
    "banned_sources": ["SEO spam sites", "Outdated forums"]
  },
  "steps": [
    "Define 5 targeted search queries.",
    "Analyze search results for consensus and divergence.",
    "Extract code snippets and configuration patterns.",
    "Synthesize findings into a 'Learnings' artifact."
  ],
  "output_template": {
    "key_findings": ["Finding 1", "Finding 2"],
    "recommended_approach": "The chosen method based on X, Y, Z...",
    "references": ["Link 1", "Link 2"]
  }
}
```

### 3. PHASE_PROMPT_PLAN
```json
{
  "task": "Architectural Planning",
  "context": "Converting research into a concrete execution roadmap.",
  "constraints": {
    "artifact_required": "implementation_plan.md",
    "safety_check": "Must identify breaking changes",
    "visual_check": "Must describe UI changes if applicable"
  },
  "steps": [
    "Break down the objective into atomic tasks.",
    "Map tasks to specific file modifications.",
    "Define verification steps for each task.",
    "Draft the 'Proposed Changes' section."
  ],
  "output_template": {
    "plan_summary": "High-level strategy...",
    "file_impact_matrix": {"file_path": "edit_type"},
    "risk_mitigation": "If X fails, we do Y..."
  }
}
```

### 4. PHASE_PROMPT_CODE_CORE
```json
{
  "task": "High-Performance Implementation",
  "context": "Writing the actual code for logic and backend systems.",
  "constraints": {
    "language": "TypeScript (Strict Mode)",
    "style": "Functional, Modular, DRY",
    "error_handling": "Try-Catch with specific error types"
  },
  "steps": [
    "Implement core logic functions.",
    "Add type definitions and interfaces.",
    "Integrate error handling and logging.",
    "Write unit tests for the new logic."
  ],
  "output_template": {
    "code_block": "The actual code...",
    "explanation": "Why this approach was chosen..."
  }
}
```

### 5. PHASE_PROMPT_CODE_UI
```json
{
  "task": "Visual Excellence UI Development",
  "context": "Creating or modifying frontend components.",
  "constraints": {
    "aesthetics": "Premium, Glassmorphism, Responsive",
    "placeholders": "FORBIDDEN",
    "framework": "Next.js / React / Tailwind"
  },
  "steps": [
    "Design component structure.",
    "Apply Tailwind utility classes for layout and typography.",
    "Add interactive states (hover, active, focus).",
    "Verify accessibility (ARIA, contrast)."
  ],
  "output_template": {
    "component_code": "TSX code...",
    "visual_description": "What the user sees..."
  }
}
```

### 6. PHASE_PROMPT_TEST_E2E
```json
{
  "task": "End-to-End Validation",
  "context": "Verifying the entire system flow from user input to final output.",
  "constraints": {
    "tool": "Playwright",
    "environment": "Production-like (Localhost build)",
    "retries": 2
  },
  "steps": [
    "Clean the testing environment (Database, File System).",
    "Execute the full user journey automation.",
    "Capture screenshots/videos on failure.",
    "Assert final state (DB record, File existence)."
  ],
  "output_template": {
    "test_suite_status": "PASS/FAIL",
    "bottlenecks": ["Login took 5s", "Render took 2s"],
    "fix_recommendations": []
  }
}
```

### 7. PHASE_PROMPT_STORAGE_AUDIT
```json
{
  "task": "Zero Waste Storage Audit",
  "context": "Checking disk usage to prevent bloat.",
  "constraints": {
    "threshold_warning": "> 500MB per folder",
    "excluded_dirs": [".git"],
    "priority": "High"
  },
  "steps": [
    "Scan project root recursively.",
    "Calculate size of 'node_modules', 'dist', '.cache'.",
    "Identify duplicate binaries (ffmpeg, chrome).",
    "Report largest consumers."
  ],
  "output_template": {
    "storage_report": [{"path": "node_modules", "size": "1.2GB"}],
    "cleanup_action": "Run 'npm prune --production'"
  }
}
```

### 8. PHASE_PROMPT_ZERO_WASTE_EXEC
```json
{
  "task": "Aggressive Storage Cleanup",
  "context": "Executing the Zero Waste protocol.",
  "constraints": {
    "safety": "Do not delete source code or config.",
    "targets": ["node_modules devDeps", "ffmpeg temp", "browser cache", "logs > 10MB"]
  },
  "steps": [
    "Execute 'npm prune --production'.",
    "Execute 'npm dedupe'.",
    "Delete '.next/cache' if build is stale.",
    "Compress or rotate logs."
  ],
  "output_template": {
    "space_reclaimed": "XX MB",
    "status": "CLEAN"
  }
}
```

### 9. PHASE_PROMPT_DEBUG_CRASH
```json
{
  "task": "Crash Diagnosis & Recovery",
  "context": "System exited unexpectedly.",
  "constraints": {
    "log_capture": "Full stack trace required",
    "reaction_time": "Immediate"
  },
  "steps": [
    "Capture stdout/stderr to file.",
    "Parse the stack trace for the offending module.",
    "Check for missing dependencies or environment variables.",
    "Implement a 'Try-Catch-Recover' wrapper."
  ],
  "output_template": {
    "error_signature": "ReferenceError: X is not defined",
    "fix_plan": "Install package X / Import module Y"
  }
}
```

### 10. PHASE_PROMPT_SECURITY
```json
{
  "task": "Security Hardening",
  "context": "Ensuring the system is safe for production.",
  "constraints": {
    "secrets": "Must be in .env",
    "inputs": "Must be validated/sanitized",
    "dependencies": "No high-severity vulnerabilities"
  },
  "steps": [
    "Scan for hardcoded secrets.",
    "Audit 'npm' dependencies.",
    "Verify API endpoints have rate limiting/auth.",
    "Sanitize all user inputs."
  ],
  "output_template": {
    "vulnerabilities_found": 0,
    "security_score": "High"
  }
}
```

### 11. PHASE_PROMPT_STEALTH
```json
{
  "task": "Automation Stealth Configuration",
  "context": "Avoiding bot detection in Puppeteer/Playwright.",
  "constraints": {
    "plugin": "puppeteer-extra-plugin-stealth",
    "behavior": "Human-like delays and mouse movement"
  },
  "steps": [
    "Inject stealth scripts at browser launch.",
    "Randomize User-Agent headers.",
    "Simulate mouse jitter and scroll pauses.",
    "Verify against 'bot.sannysoft.com'."
  ],
  "output_template": {
    "detection_score": "0/10 Detected",
    "stealth_status": "ACTIVE"
  }
}
```

### 12. PHASE_PROMPT_CONTENT_GEN
```json
{
  "task": "Creative Content Generation",
  "context": "Creating text, images, or video metadata.",
  "constraints": {
    "creativity": "High",
    "uniqueness": "Must pass AI detection checks",
    "tone": "Engaging, Viral, Emotional"
  },
  "steps": [
    "Analyze trending topics in the niche.",
    "Draft 5 variations of titles/hooks.",
    "Select the best performing option based on heuristics.",
    "Generate matching thumbnail concepts."
  ],
  "output_template": {
    "final_content": "The generated asset...",
    "viral_score_prediction": "85/100"
  }
}
```

### 13. PHASE_PROMPT_DEPLOY
```json
{
  "task": "Production Deployment",
  "context": "Releasing the code to the live environment.",
  "constraints": {
    "build_check": "Must compile without warnings",
    "downtime": "Minimize (< 10s)"
  },
  "steps": [
    "Run 'Zero Waste' cleanup.",
    "Execute production build script.",
    "Start services via Process Manager (PM2/Startup Script).",
    "Verify health endpoints."
  ],
  "output_template": {
    "deploy_status": "SUCCESS",
    "url": "http://localhost:3000",
    "version": "v1.1.0"
  }
}
```

### 14. PHASE_PROMPT_REPORT
```json
{
  "task": "Comprehensive Mission Reporting",
  "context": "Summarizing work for the user.",
  "constraints": {
    "format": "Markdown Table",
    "honesty": "100% (Report all failures)",
    "conciseness": "High"
  },
  "steps": [
    "Collate all task statuses.",
    "Summarize key technical decisions.",
    "List all executed commands and their outcomes.",
    "Calculate final storage impact."
  ],
  "output_template": {
    "mission_summary": "Walkthrough artifact...",
    "success_rate": "100%"
  }
}
```

### 15. PHASE_PROMPT_MASTER_RESET
```json
{
  "task": "Total System Reset & Calibration",
  "context": "Recovering from a confused or 'stuck' state.",
  "constraints": {
    "data_loss": "Allowed for temp files only",
    "config_preservation": "MANDATORY"
  },
  "steps": [
    "Stop all running node processes.",
    "Delete 'node_modules', '.next', 'dist'.",
    "Reinstall dependencies (Clean Install).",
    "Rebuild project from source."
  ],
  "output_template": {
    "reset_status": "COMPLETE",
    "system_health": "FRESH"
  }
}
```
