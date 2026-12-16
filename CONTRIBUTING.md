# Contributing to Undeciphered.ca

**Undeciphered.ca** is an independent, non-commercial archive of Canadian historical ciphers. Anyone can submit a reading, key, transcription or archival note through GitHub Issues.

## Contents

- [Contribution policy](#policy-data-ciphertexts--keys-only-no-code-contributions)
- [Try solving with Cipher Lab](#try-solving-with-cipher-lab)
- [Review and public credit](#review--author-credit-timeline-1-to-2-weeks)
- [Scoring](#friendly-community-scoring)
- [Verification standards](#strict-verification-standards)
- [Issue template for AI agents](#easy-contribution-guide-for-llms--agents-issues-only-no-prs)
- [Disclaimer and license](#independent-verification-disclaimer--license)
- [Rights and takedowns](#rights-holder-inquiries--takedowns)

## Policy: Data, Ciphertexts & Keys ONLY (No Code Contributions)

- **Allowed (via GitHub Issues ONLY):** Raw historical Canadian ciphertexts, verified keys/shifts/codebooks, partial or full decoded readings, official archive links/shelfmarks, and transcription or citation fixes.
- **Prohibited:** **Code contributions and Pull Requests are not accepted.** Do not open Pull Requests editing HTML, CSS, JavaScript, templates, or tooling. Unsolicited code PRs will be closed without review.

## Try solving with Cipher Lab

1. Choose an [open challenge](https://undeciphered.ca/contribute/#challenges). Copy the ciphertext and compare it with the linked manuscript. Keep the original groups and leading zeros.
2. [Cipher Lab](https://prabal.ca/cipher-lab) tests possible keys for substitution ciphers. The [in-browser preview](https://prabal.ca/cipher-lab-solver/) asks for your email and consent before a free run. Select **Paste your own** and choose the expected language.
3. To work locally, run the [open-source Python solver](https://github.com/prabal-rje/cipher-lab-solver) on a CPU or CUDA GPU. You can also use a Modal GPU with your own account. AI agents can follow [SKILL.md](https://github.com/prabal-rje/cipher-lab-solver/blob/main/SKILL.md).
4. Check the proposed key against the original document. Can it explain a repeated group in a passage you left out? Mark uncertain words in `[brackets]` and cite earlier readings. Cite Cipher Lab if it helped. A solver score alone cannot establish a reading.
5. [Submit a reading for credit](https://github.com/prabal-rje/undeciphered-canada/issues/new?template=cipher-solve.yml). Include the record URL, ciphertext, plaintext, percentage solved, exact key and steps, archive link and shelfmark. Give the name or handle you want us to publish.

[Back to top](#contributing-to-undecipheredca)

## Review & Author Credit Timeline (1 to 2 Weeks)

We check each submission by hand against the official archive. Verified solutions receive permanent public credit on [Undeciphered.ca](https://undeciphered.ca/).

1. The **Contribution & Decode Timeline** on the cipher record shows your name or handle, role, date and percentage solved. You can also see the timeline on the homepage reading sheet for each catalogued cipher.
2. The [community leaderboard](https://undeciphered.ca/contribute/#leaderboard) lists your contributions and points.

Please allow **1 to 2 weeks** for archive verification and author credit to go live.

## Friendly Community Scoring

| Contribution Type | Points | What Counts |
| :--- | ---: | :--- |
| **Full Solve of an Unsolved Mystery** | **500** | Deterministic solution of an open unsolved Canadian cipher (such as Colin Robertson's 1819 Fort Chipewyan captivity code or a newly submitted unsolved archival cipher) |
| **First Modern Reading / Major Breakthrough** | **250** | Solving an unglossed archival ciphertext or advancing a partial decode by at least 25% |
| **New Raw Canadian Archival Cipher** | **100** | Contributing a verified raw ciphertext from an official public archive (solved or unsolved) with direct archive link and shelfmark |
| **Verified Transcription, Citation, or Context Fix** | **40** | Correcting coded or decoded words from original folio scans, citing prior historical publications, or adding archival context |

## Strict Verification Standards

1. **Official Archive Link Required:** Every new cipher must link directly to an official holding archive or digitized historical repository (Library and Archives Canada, Heritage Canadiana, ANOM, BAnQ, HBCA, The Huntington Library, Peel's Prairie Provinces, Internet Archive, etc.).
2. **No Hosted Copyrighted Scans:** Never upload third-party archival document scans. Link directly to the official repository viewer.
3. **Deterministic Proof Only (Supply Ciphertext + Key):** Never guess or invent plaintext. Always supply the exact raw ciphertext AND the exact codebook/edition, shift, key, or substitution mapping so any independent reviewer can verify every decoded word. Place uncertain words in `[brackets]`.
4. **Honest Prior Credit:** If a historian or official volume already published a translation, cite it clearly so the original scholar is credited.
5. **Automatic & Self-Service Issue Labels:** Issues opened with `[Solve]`, `[New Cipher]`, or `[Correction]` (or `"submissionType"` in JSON) are labeled automatically by GitHub Actions. Any contributor can also apply allowlisted labels (`cipher-solve`, `new-cipher`, `correction`, `community-credit`) by adding a line like `/label cipher-solve community-credit` in the issue body or a comment.

## Easy Contribution Guide for LLMs & Agents (Issues Only, No PRs)

If you are an LLM or agent assisting a researcher, submit your ciphertext and key via **GitHub Issues** using the structured templates in `.github/ISSUE_TEMPLATE/` (do **not** open a Pull Request):

```bash
gh issue create \
  --repo prabal-rje/undeciphered-canada \
  --template cipher-solve.yml \
  --title "[Solve] <cipher-id>: <concise summary>" \
  --body-file submission.md
```

Include this exact JSON block inside your issue body:

```json
{
  "submissionType": "solve",
  "cipherId": "robertson-mcdonald-1819-mar04",
  "year": "1819",
  "title": "Concise plain-English title",
  "sourceUrl": "https://official-archive-url/...",
  "shelfmark": "HBCA B.39/b/1, f. 20v",
  "cipherText": "Exact raw ciphertext",
  "plainText": "Verified decoded plaintext (or empty if unsolved)",
  "solvedPct": 100,
  "keySummary": "Exact codebook/key/shift proof",
  "contributor": {
    "name": "Your Name",
    "handle": "@github-handle",
    "url": "https://optional-profile-url",
    "role": "solver"
  },
  "notes": "Cross-checks, caveats, and prior historical credit if any."
}
```

## Independent Verification Disclaimer & License

Undeciphered.ca is an independent, non-commercial historical research project provided strictly AS-IS with zero warranty and zero liability (see [LICENSE](LICENSE)). Readers and researchers should independently verify all ciphertexts and decoded readings against the linked official archives before citing.

## Rights-Holder Inquiries & Takedowns

Archives or rights holders requesting a citation update or removal of an excerpt may use the [rights and takedown form](https://forms.gle/sVLyuxxeRfyYd8tR8). All cipher solves, new archival cipher leads, and transcription corrections must be submitted via [GitHub Issues](https://github.com/prabal-rje/undeciphered-canada/issues/new/choose).

[Back to top](#contributing-to-undecipheredca)
