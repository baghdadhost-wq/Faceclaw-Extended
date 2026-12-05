# Task index

Status: implemented means code present, not verified; blocked means external prerequisite. Continue only after dependencies are verified.

| ID | Task | Dependencies | State |
|---|---|---|---|
| F001 | Migrate overlay to independent fork | — | verified |
| F002 | Resolve 11 prior harness failures and pass full regression | F001 | verified |
| F003 | Native iOS simulator and device compilation | F002 | in_progress |
| F004 | Unsigned IPA packaging and artifact validation | F003 | implemented |
| F005 | Verify signed installation and original features on iPhone | F004 | blocked |
| F006 | Audit Arabic shaping/RTL and add regression fixtures | F002 | in_progress |
| F007 | Implement Arabic layout and Slides bitmap fidelity | F006 | pending |
| F008 | Investigate actual per-eye routing and capability handshake | F002 | in_progress |
| F009 | Implement safe opt-in per-eye presentation and recovery | F008 | pending |
| F010 | Depth and brightness controls with validated ranges | F009 | pending |
| F011 | Integrate Slides external presenter input | F007, F009 | pending |
| F012 | Native app runtime feasibility and bounded lifecycle | F009 | pending |
| F013 | Capture/audio/RPC extensions with privacy controls | F002 | pending |
| F014 | Physical acceptance and verified stock recovery | F005, F009 | blocked |
| F015 | Audit dependency vulnerabilities and mitigate verified runtime risk before release | F001 | in_progress |
| F016 | Cross-repository compatibility using fresh Kotlin recordings and transport packets | F002 | verified |
