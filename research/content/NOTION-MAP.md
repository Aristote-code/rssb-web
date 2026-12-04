# Notion sync map

Synced 2026-12-02. The files in this folder are the master copy; Notion is a synced copy. To re-sync, update the page bodies in place (fetch the page, then replace its content); never create new pages for files listed here.

- Parent page: RSSB Website Redesign — https://app.notion.com/p/42a24abe2ad8800e8ffdddee5bdecf12
- Library page: RSSB content library — https://app.notion.com/p/42a24abe2ad881508990c356ad372ef7
- Topics database — https://app.notion.com/p/42a24abe2ad881a19c53ebfd9e088e28 (data source collection://42a24abe-2ad8-8149-b1ef-000b01840de1)
- Connector: the user-signed-in Notion connector (the "Antigravity" API integration can't see this workspace).

## How the files were converted

- The file's first `# ` title line becomes the page title (database rows: the Topic property).
- Links between content files become Notion mentions of the matching page.
- Links to `raw/` extracts become links to the original web source named in each extract's header; extracts with no web source keep the link text only.
- `topics/fact-sheet.md` is the "Fact sheet" reference page, not a database row, so the database has 28 rows.

## Files → pages

| Source file | Notion page | Where |
|---|---|---|
| `topics/about.md` | https://app.notion.com/p/42a24abe2ad881a290adf41bc68a03df | Topics database row |
| `topics/careers.md` | https://app.notion.com/p/42a24abe2ad881e2aa2ae3209608d0f1 | Topics database row |
| `topics/contact.md` | https://app.notion.com/p/42a24abe2ad881c99533f984679691c7 | Topics database row |
| `topics/csr.md` | https://app.notion.com/p/42a24abe2ad881958adbff51f41a9275 | Topics database row |
| `topics/digital/ejoheza.md` | https://app.notion.com/p/42a24abe2ad88155ab41f7757aeae85c | Topics database row |
| `topics/digital/imisanzu.md` | https://app.notion.com/p/42a24abe2ad881e29d89ede7ed2482fc | Topics database row |
| `topics/digital/ishema.md` | https://app.notion.com/p/42a24abe2ad881f08f6ee4bcf0ebe7ca | Topics database row |
| `topics/digital/kwivuza.md` | https://app.notion.com/p/42a24abe2ad8811aad13dcd725dacdc5 | Topics database row |
| `topics/digital/mobile-apps.md` | https://app.notion.com/p/42a24abe2ad881e88f42ea9b4613bd79 | Topics database row |
| `topics/digital/ussd.md` | https://app.notion.com/p/42a24abe2ad88136859cffff6994584d | Topics database row |
| `topics/faq.md` | https://app.notion.com/p/42a24abe2ad881d1a9e7de2f0b6e0d13 | Topics database row |
| `topics/impact.md` | https://app.notion.com/p/42a24abe2ad8815aa1bedbb4b090ce85 | Topics database row |
| `topics/investment.md` | https://app.notion.com/p/42a24abe2ad881c2956ac9b9c766d6e2 | Topics database row |
| `topics/laws-and-publications.md` | https://app.notion.com/p/42a24abe2ad88194949afb077bd19590 | Topics database row |
| `topics/news-timeline.md` | https://app.notion.com/p/42a24abe2ad8810595d1d4137638da4e | Topics database row |
| `topics/partnerships.md` | https://app.notion.com/p/42a24abe2ad8814fa535cb86ba72a7a8 | Topics database row |
| `topics/schemes/cbhi-mutuelle.md` | https://app.notion.com/p/42a24abe2ad8818baf43cda2a936f81b | Topics database row |
| `topics/schemes/ejoheza.md` | https://app.notion.com/p/42a24abe2ad88146bd7beea4d090de0f | Topics database row |
| `topics/schemes/maternity-leave.md` | https://app.notion.com/p/42a24abe2ad88119b0caf3af0e89c99e | Topics database row |
| `topics/schemes/medical-rama.md` | https://app.notion.com/p/42a24abe2ad8817bbcede7d523ec2d5e | Topics database row |
| `topics/schemes/occupational-hazards.md` | https://app.notion.com/p/42a24abe2ad88109b387d7cf49129a4c | Topics database row |
| `topics/schemes/pension.md` | https://app.notion.com/p/42a24abe2ad881879deef49a4477f381 | Topics database row |
| `topics/services/employers.md` | https://app.notion.com/p/42a24abe2ad88106b645fd0acce011e1 | Topics database row |
| `topics/services/health-facilities.md` | https://app.notion.com/p/42a24abe2ad8812db68ff2141bad6437 | Topics database row |
| `topics/services/individuals.md` | https://app.notion.com/p/42a24abe2ad8810ea650f96fc063aeeb | Topics database row |
| `topics/social-media.md` | https://app.notion.com/p/42a24abe2ad8812abd30f2e976da04ce | Topics database row |
| `topics/stories.md` | https://app.notion.com/p/42a24abe2ad881dcb06cfa32915b4d14 | Topics database row |
| `topics/tenders.md` | https://app.notion.com/p/42a24abe2ad881549a65fbdbb83913db | Topics database row |
| `topics/fact-sheet.md` | https://app.notion.com/p/42a24abe2ad88172a7c1e9fd29935db0 | Reference page under the library |
| `OPEN-QUESTIONS.md` | https://app.notion.com/p/42a24abe2ad88128a444e135636d84ff | Reference page under the library |
| `conflicts.md` | https://app.notion.com/p/42a24abe2ad88186b80fe8fc13221d76 | Reference page under the library |
| `corrections.md` | https://app.notion.com/p/42a24abe2ad881c2a8afe98f937d8fa7 | Reference page under the library |
| `INVENTORY.md` | https://app.notion.com/p/42a24abe2ad8817ab785f16ddbce17a8 | Reference page under the library |

## Sitemap (added 2026-12-02)

| Source | Notion page | Kind |
| --- | --- | --- |
| `../sitemap/sitemap.json` (generated page) | https://app.notion.com/p/42a24abe2ad881f4ab17f5df2f152e2e | Proposed sitemap, child of RSSB Website Redesign |

Interactive sitemap page (Artifact): https://claude.ai/artifact/TJPG13L5JPGVE4DQfySvCg, built from `../sitemap/explorer/` (index.html + data.json).
