"""Synthetic fixtures only: no real Yi glyphs or claims of font availability."""
import hashlib
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen

spec = importlib.util.spec_from_file_location("preflight", Path(__file__).parents[1] / "scripts/validate-yunnan-yi-font.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

class FontPreflightTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        root = Path(self.tmp.name)
        self.font, self.mapping, self.license = root / "synthetic.ttf", root / "map.json", root / "license.txt"
        builder = FontBuilder(1000,isTTF=True)
        names = [".notdef","testOne","testTwo"]
        builder.setupGlyphOrder(names)
        builder.setupCharacterMap({0xE000:"testOne",0xE001:"testTwo",0xA000:"testOne"})
        glyphs = {}
        for n, name in enumerate(names):
            pen = TTGlyphPen(None)
            if name != ".notdef":
                pen.moveTo((20, 20))
                pen.lineTo((100 + n * 50, 20))
                pen.lineTo((100, 200))
                pen.closePath()
            glyphs[name] = pen.glyph()
        builder.setupGlyf(glyphs)
        builder.setupHorizontalMetrics({name:(600,0) for name in names})
        builder.setupHorizontalHeader(ascent=800,descent=-200)
        builder.setupNameTable({"familyName":"Synthetic test only","styleName":"Regular"})
        builder.setupOS2()
        builder.setupPost()
        builder.save(self.font)
        self.license.write_text("Synthetic fixture only",encoding="utf-8")
        self.record = {"standard":"Yunnan standardized Yi, 2024 provincial repertoire","mappingVersion":"test","fontVersion":"test",
                       "source":"https://example.invalid/test","licenseSha256":self.hash(self.license),"fontSha256":self.hash(self.font),
                       "entries":[{"id":"test-1","codepoint":"U+E000","sourceDetail":"fixture one"},{"id":"test-2","codepoint":"U+E001","sourceDetail":"fixture two"}]}
    def hash(self,p):
        return hashlib.sha256(p.read_bytes()).hexdigest()
    def run_preflight(self):
        self.mapping.write_text(json.dumps(self.record),encoding="utf-8")
        return module.validate(self.font,self.mapping,self.license,expected=2)
    def test_consistent_fixture_not_publication_ready(self):
        self.assertFalse(self.run_preflight()["publicationReady"])
    def test_wrong_script_rejected(self):
        self.record["entries"][0]["codepoint"]="U+A000"
        with self.assertRaisesRegex(ValueError,"unique PUA"):
            self.run_preflight()
    def test_missing_glyph_rejected(self):
        self.record["entries"][1]["codepoint"]="U+E002"
        with self.assertRaisesRegex(ValueError,"missing or duplicate font glyph"):
            self.run_preflight()
    def test_duplicate_rejected(self):
        self.record["entries"][1]["codepoint"]="U+E000"
        with self.assertRaisesRegex(ValueError,"unique PUA"):
            self.run_preflight()
    def test_wrong_hash_rejected(self):
        self.record["fontSha256"]="wrong"
        with self.assertRaisesRegex(ValueError,"Font checksum"):
            self.run_preflight()
    def test_blank_glyph_rejected(self):
        with TTFont(self.font) as f:
            f["glyf"]["testOne"] = TTGlyphPen(None).glyph()
            f.save(self.font)
        self.record["fontSha256"] = self.hash(self.font)
        with self.assertRaisesRegex(ValueError, "blank or degenerate"):
            self.run_preflight()
    def test_restricted_embedding_rejected(self):
        with TTFont(self.font) as f:
            f["OS/2"].fsType = 2
            f.save(self.font)
        self.record["fontSha256"] = self.hash(self.font)
        with self.assertRaisesRegex(ValueError, "restricts embedding"):
            self.run_preflight()
    def test_missing_license_rejected(self):
        self.license.write_text("",encoding="utf-8")
        with self.assertRaisesRegex(ValueError,"license documentation"):
            self.run_preflight()

if __name__ == "__main__":
    unittest.main()
