#!/usr/bin/env python3
"""The checksums of the committed inputs under data/, so that a changed input is noticed.

    python tools/datasums.py            check data/ against data/SHA256SUMS
    python tools/datasums.py --write    rewrite data/SHA256SUMS from data/ (after a deliberate edit)

data/README.md says an analysis stops when the checksum of what it reads differs. Until this existed no code
did that, and the one checksum quoted by hand (fr2.csv, in analysis/README.md) was right only because nobody
had touched the file. Line endings are normalised before hashing, so a checkout with CRLF gives the same sum.
Standard library only.
"""
import hashlib
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
MANIFEST = os.path.join(DATA, "SHA256SUMS")
SKIP = {"SHA256SUMS", "README.md"}      # the manifest itself, and prose that says what it holds


def digest(path):
    with open(path, "rb") as fh:
        raw = fh.read().replace(b"\r\n", b"\n")
    return hashlib.sha256(raw).hexdigest()


def files():
    out = []
    for dirpath, _, names in os.walk(DATA):
        for n in names:
            if n in SKIP:
                continue
            full = os.path.join(dirpath, n)
            out.append(os.path.relpath(full, DATA).replace(os.sep, "/"))
    return sorted(out)


def computed():
    return {rel: digest(os.path.join(DATA, rel)) for rel in files()}


def recorded():
    if not os.path.isfile(MANIFEST):
        return {}
    out = {}
    with open(MANIFEST, encoding="utf-8") as fh:
        for line in fh:
            line = line.rstrip("\n")
            if line and not line.startswith("#"):
                sha, rel = line.split("  ", 1)
                out[rel] = sha
    return out


def problems():
    now, was = computed(), recorded()
    out = []
    for rel in sorted(set(now) | set(was)):
        if rel not in was:
            out.append("%s is not in data/SHA256SUMS" % rel)
        elif rel not in now:
            out.append("%s is in data/SHA256SUMS and not on disk" % rel)
        elif now[rel] != was[rel]:
            out.append("%s changed: %s, recorded %s" % (rel, now[rel][:16], was[rel][:16]))
    return out


def main(argv):
    if "--write" in argv:
        with open(MANIFEST, "w", encoding="utf-8", newline="\n") as fh:
            fh.write("# sha256 of every committed input under data/, line endings normalised. "
                     "Rewrite with: python tools/datasums.py --write\n")
            for rel, sha in computed().items():
                fh.write("%s  %s\n" % (sha, rel))
        print("wrote data/SHA256SUMS: %d files" % len(computed()))
        return 0
    bad = problems()
    for b in bad:
        print("[data]", b)
    print("ok: %d inputs match data/SHA256SUMS" % len(computed()) if not bad else
          "%d problem(s). If the change is deliberate: python tools/datasums.py --write" % len(bad))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
