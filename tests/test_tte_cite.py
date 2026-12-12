"""Run: python -m unittest discover tests"""
import copy, json, sys, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import tte_cite as t  # noqa: E402

EXAMPLE = json.loads((ROOT / "examples/sources/example-channel-clip.json").read_text())


class Validate(unittest.TestCase):
    def test_example_is_valid(self):
        self.assertEqual(t.validate(EXAMPLE, "example"), [])

    def test_csl_year_must_come_first(self):
        r = copy.deepcopy(EXAMPLE); r["csl"]["issued"] = {"date-parts": [[3, 4]]}
        self.assertTrue(t.validate(r, "x"))

    def test_paid_needs_payment_record(self):
        r = copy.deepcopy(EXAMPLE); r["deliverer"]["paid_delivery"] = True
        self.assertTrue(any("payment_record_ref" in e for e in t.validate(r, "x")))
        r["internal"]["payment_record_ref"] = "ledger://example/1"
        self.assertEqual(t.validate(r, "x"), [])


class NeutralVoice(unittest.TestCase):
    terms = t.compile_terms()

    def test_example_is_clean(self):
        self.assertEqual(t.lint_record(EXAMPLE, "x", self.terms), [])

    def test_allegation_in_our_voice_blocks(self):
        r = copy.deepcopy(EXAMPLE)
        r["assertions"][0]["restated"] = "The channel presented allegations of ethics violations."
        self.assertTrue(t.lint_record(r, "x", self.terms))

    def test_claims_that_blocks_but_noun_claim_passes(self):
        self.assertTrue(t.scan("The channel claims that the contract exists.", "x", self.terms))
        self.assertEqual(t.scan("Each claim has a source.", "x", self.terms), [])

    def test_quoted_source_words_pass(self):
        self.assertEqual(t.scan('The host called it "a bombshell" on air.', "x", self.terms), [])

    def test_verbatim_field_is_not_linted(self):
        self.assertIn("bombshell", EXAMPLE["assertions"][0]["verbatim"])
        self.assertEqual(t.lint_record(EXAMPLE, "x", self.terms), [])

    def test_override_requires_matching_field_and_term(self):
        r = copy.deepcopy(EXAMPLE)
        r["assertions"][0]["restated"] = "The so-called report was cited."
        self.assertTrue(t.lint_record(r, "x", self.terms))
        r["neutral_overrides"] = [{"field": "assertions[0].restated", "term": "so-called",
                                   "reason": "Title of the report itself", "approved_by": "Colin Mattis"}]
        self.assertEqual(t.lint_record(r, "x", self.terms), [])


class Receptors(unittest.TestCase):
    def secret(self):
        r = copy.deepcopy(EXAMPLE)
        r["deliverer"]["paid_delivery"] = True
        r["internal"]["payment_record_ref"] = "SECRET-PAYER-REF"
        r["amplification_signal"] = {"score": 0.8, "method_version": "0.1"}
        return r

    def test_no_receptor_leaks_internal_fields(self):
        r = self.secret()
        for name, fn in t.RECEPTORS.items():
            out = fn(r)
            for leak in ("SECRET-PAYER-REF", "payment_record_ref", "paid_delivery", "internal", "neutral_overrides"):
                self.assertNotIn(leak, out, f"{name} leaked {leak}")

    def test_jsonld_uses_claim_not_claimreview(self):
        out = t.RECEPTORS["jsonld"](EXAMPLE)
        self.assertIn('"Claim"', out); self.assertIn('"Clip"', out)
        self.assertNotIn("ClaimReview", out); self.assertNotIn("reviewRating", out)

    def test_planner_matches_parse_contract(self):
        out = t.to_planner(EXAMPLE, today="2026-11-10")
        self.assertTrue(out.startswith("# "))
        for h in ("**Status:** ", "**Last Updated:** ", "\n## Where I Left Off\n", "\n## What's Next\n", "\n## Related Files\n"):
            self.assertIn(h, out)

    def test_csl_round_trip(self):
        item = json.loads(t.RECEPTORS["csl"](EXAMPLE))[0]
        self.assertEqual(item["id"], EXAMPLE["id"]); self.assertEqual(item["issued"]["date-parts"][0][0], 2026)


if __name__ == "__main__":
    unittest.main()
