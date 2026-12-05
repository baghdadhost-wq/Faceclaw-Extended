#!/usr/bin/env python3
"""Require the bridge's actual ObjC-exported snapshot size API before bundling."""
import re
import sys
from pathlib import Path

def check(text):
    match = re.search(r"@interface\s+FaceclawKitIosTextureFrame\b.*?@end", text, re.S)
    if not match:
        raise ValueError("IosTextureFrame interface missing")
    for name in ("pixels", "width", "height"):
        if not re.search(r"@property\b[^;]*\b" + name + r"\s*;", match.group()):
            raise ValueError("IosTextureFrame property missing: " + name)

if __name__ == "__main__":
    check(Path(sys.argv[1]).read_text(encoding="utf-8"))
    print("Native snapshot pixels, width and height verified")
