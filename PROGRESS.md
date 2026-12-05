# Progress
- Prior G2-Virtual-Lab simulator: independent host, protocol, native boot and offline frame interchange evidence; see its emulation/evidence.json. Not full G2 emulation or physical proof.
- v1.6 overlay run [47501876391](https://github.com/baghdadhost-wq/G2-Virtual-Lab/actions/runs/47501876391): 1535 cases, 1520 passed, 11 failed (missing extended-capture import in ios-glanceboard fixture), 4 skipped. All 11 new capture cases passed.
- v1.7: independent fork confirmed at exact upstream revision. Migrated eight overlay files directly; connected the real compiled capture helper to the original fixture without removing tests. Added project checkpoints and iOS unsigned build workflow. Await actual CI evidence; no native build, signed IPA or physical validation claimed yet.

- iOS run [47502708904](https://github.com/baghdadhost-wq/Faceclaw-Extended/actions/runs/47502708904) failed at toolchain inventory: `go: command not found`; Xcode 16.4, arm64, Java 17 and Node 22 available. Added setup-go using native/ssh/go.mod (1.26.0) and CocoaPods preflight. Re-run required; native compilation has not yet started in that failed run.
