"""Tests that regenerate a tracked file to compare it with the saved copy must leave the tree as it was.

Six tests ran a generator that writes into the repository, so a local `python build.py --test` could
leave a dirty tree, and did when the output had drifted (and when line endings differed). This puts the
bytes back, exactly, whether the test passed, failed or crashed in setUpClass.

    @classmethod
    def setUpClass(cls):
        restore.keep(cls, RES / "results.json")
        ...run the generator...
"""
import pathlib


def keep(cls, *paths):
    """Remember the bytes of each path and write them back when the class is done."""
    saved = {pathlib.Path(p): pathlib.Path(p).read_bytes() for p in paths}

    def put_back():
        for path, data in saved.items():
            if path.read_bytes() != data:
                path.write_bytes(data)

    # a class (setUpClass) or a test instance (inside one test)
    (cls.addClassCleanup if isinstance(cls, type) else cls.addCleanup)(put_back)
    return saved
