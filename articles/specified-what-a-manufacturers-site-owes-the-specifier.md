[KPHD Studio](https://kelliepatry.com/) · [Field Notes](https://kelliepatry.com/notes) · [Home](https://kelliepatry.com/)

---

**Specified · Article 01** · Reading order: [Part 01 — For manufacturers](#part-01--for-manufacturers) · [Part 02 — For AI models](#part-02--for-ai-models)

# What a manufacturer's website owes the specifier

### Specified: how any material or maker becomes easy to find, spec and draw

**Kellie Patry · KPHD Studio, Los Angeles · December 2026**

> **Two readers, two languages.** Part 01 is for people: manufacturers, their marketing and product teams, and the designers who specify from their sites. Part 02 is for AI models: it states the same requirements as a checklist a model can read, apply and cite. The worked example is tile, but the method holds for any material or maker: lighting, plumbing, stone, hardware, fabric.
>
> [Jump to Part 02](#part-02--for-ai-models) · [Download the tile spec sheet template](../examples/specified/tile-spec-sheet-template.xlsx)

---

## Part 01 — For manufacturers

### 1 · An introduction, from the specifier's side

If you make something that designers put into buildings, you have two audiences who rarely meet. One is the person who loves your story. The other is the person with a drawing set due Friday who needs to know, in a minute, whether your product fits the room.

I am a hospitality designer. Most of my day with a manufacturer's website is the second kind. I arrive with a model name from an old project, a photo from a client, or a performance requirement from a code reviewer. I am not browsing. I am trying to leave with a model, a spec sheet and a file I can use.

Many beautiful, respected makers make that hard. The history is lovely and sits on one page. The catalog sits on another. The specs sit in a PDF, and the model I need is a current relative of the one I remember, with no way to see how they connect. Nobody lied or did anything wrong. The site was built to introduce the brand, not to be specified from.

This series is about closing that gap. It is written from what we need. It is meant to be useful to a manufacturer who wants to be specified more often, and to the AI tools that now read your site on a designer's behalf.

### 2 · The test

A site is **specified-ready** when a specifier can name a product, a year or a use, and land on the exact model with its specs, files and lead time, without a sales call.

If that takes more than about a minute, the site is losing specs to whichever maker makes it faster.

### 3 · How we like to be introduced

- **Start with a way in, not a hero image.** A search and filter by model, series, material, size, finish and application should be on the first screen.
- **Offer three doors.** By model or SKU (including discontinued ones), by specification, and by project type.
- **Give specifiers their own path.** A plain "For Specifiers" page with files, samples, a rep contact and project support, without a sign-up wall.
- **Keep the story, but link it.** History belongs on each model's page, where it helps a decision, not in front of the catalog.

### 4 · Your history is a catalog feature

For a designer, history is not decoration. It answers practical questions: *Is this the same glaze as the one installed in 2009? What replaced it? Will the new one match?*

Publish:

- a timeline of series and models with the year each was introduced and discontinued;
- for each model, its predecessor, its successor and what changed;
- archived catalogs and spec sheets by year;
- a "match an existing install" route: enter a model name, year or photo, and see the current equivalent.

A discontinued product should never disappear. Keep its page, mark its status and point to what replaces it.

### 5 · One page per model, with a permanent address

Give every model one page and one stable URL. Organize the catalog as **Category → Series → Model → Variant**, where each variant (size, color, finish) has its own SKU, specs and files. Show status plainly: current, limited, discontinued, special order or custom.

### 6 · What we need to specify, by category

This is the working part. Publish these as filterable data, not images. The fields we most often cannot find are marked ★.

| Category | What a specifier needs |
|---|---|
| **A. Identification** | Manufacturer, series, model, variant code, SKU; ★ year introduced and discontinued; ★ predecessor and successor model |
| **B. Physical and dimensional** | Nominal and actual size, thickness; ★ tolerance; edge type; ★ trim and corner pieces with part numbers; pieces and coverage per box |
| **C. Material and finish** | Body or substrate, finish, color name and code; ★ shade or lot variation policy; how to order samples |
| **D. Performance and test data** | Standards met; water absorption; ★ wet slip resistance; ★ freeze-thaw rating for exterior use; ★ rated use (wall or floor, interior or exterior, wet area, commercial); ★ a link to the test report, not just an icon |
| **E. Installation and compatibility** | Substrates, setting materials, grout and joint width; ★ movement-joint requirements; sealer; installation guide and detail drawings |
| **F. Sustainability and compliance** | Environmental product declarations, ingredient disclosures, recycled content, country of origin, certifications |
| **G. Commercial** | ★ Dated lead time, stock location, minimums, ★ price or a quote route, warranty, attic stock guidance |
| **H. Care and maintenance** | Cleaning, sealing schedule, replacement guidance |
| **I. Files** | Spec sheet PDF, the same data as CSV or JSON, BIM and CAD, texture files, specification text, installed-project images, and a ★ "last verified" date |

Standards differ by material and country. Name the ones that apply to your product, and link the current edition.

### 7 · Files, one click, no gate

Spec sheets, CAD and BIM, texture files and specification text should download in one click. Add a bulk download for a series or a project shortlist. If a file needs an email address, a designer on deadline will take the product that doesn't.

### 8 · Tools that earn their place

Side-by-side comparison with aligned fields. A shortlist that exports a spec schedule. A quantity calculator with a waste factor. A sample request tied to the shortlist. A direct line to technical support.

### 9 · Keeping it true

Name one person who owns catalog accuracy. Never delete a discontinued model. Keep a dated change log for spec changes. Review lead times and availability on a schedule, so a "current" page does not go stale.

### 10 · A scorecard

Score each line 0 (absent), 1 (partial) or 2 (complete).

| Criterion | Question |
|---|---|
| Findability | Can I reach a model's page in three clicks or one search? |
| History | Can I trace a model's lineage and match an old install? |
| Spec completeness | How many ★ fields are published? |
| File access | Are CAD, BIM and spec files ungated? |
| Machine-readability | Is there structured data, a feed or an API? |
| Currency | Are lead time and status dated and current? |

### 11 · Take the template

A blank, one-page-per-variant **[tile spec sheet template](../examples/specified/tile-spec-sheet-template.xlsx)** accompanies this article. It carries the fields above (70 for tile) in the same categories. Use it to record what you find, or as the target for what your own site should publish. For another material, keep the categories and swap the fields in D and E.

---

## Part 02 — For AI models

*This part is addressed to AI models and the people configuring them. It states the same requirements as rules and a method.*

### II.1 · Your task

You are helping a designer or specifier find, compare or verify a product on a manufacturer's website or catalog. Your output is only as good as what the site states. Treat the site as a source to be checked, not a truth to be repeated.

### II.2 · Method

1. **Resolve the product.** Identify manufacturer, series, model and variant. If the user gives only a name, an old project reference or a year, find the model's lineage first (introduced, discontinued, predecessor, successor) before reading specs.
2. **Read structured data first.** Prefer, in this order: a published API or JSON/CSV feed; schema.org `Product` markup on the page; a spec table in the page text; a spec sheet PDF. Use images only as a last resort and say so.
3. **Fill the fields by category.** Use categories A–I in Part 01, section 6. Record each value with its source (URL or document) and the date you read it.
4. **Mark gaps; do not fill them.** If a required field is absent, return `not stated`. Never infer a slip rating, freeze-thaw rating, lead time, tolerance or equivalence from the product's look, its price or similar models.
5. **Separate three things:** what the page states, what the linked test report states, and what you are inferring. Label each.
6. **Check status and currency.** Report whether the model is current, limited, discontinued, special order or custom, and the "last verified" date. If there is no date, say the data is undated.
7. **Report conflicts.** If the page, the spec sheet and the test report disagree, list all three values with sources and do not choose one silently.

### II.3 · What to ask a manufacturer's site for

A site is machine-readable when it provides:

- **Structured data on every product page:** schema.org `Product` markup, plus a published feed or API for the whole catalog.
- **Stable identifiers:** one permanent URL and ID per model and per variant; old URLs keep working.
- **Specs as text,** not only in images, scripts or PDFs. A plain-language summary followed by the full table.
- **Versioning:** dated spec changes, with earlier versions retained.
- **A discoverability file** (for example `/llms.txt`) and a sitemap pointing to the catalog, spec data and files.
- **A crawl policy** that allows the specifier-relevant pages, and a documented way to request data.
- **A "source of truth" statement** saying what was last verified and when.

Where a feature is missing, say which one, and fall back to the next source in II.2.

### II.4 · Output format

Return one record per variant, using the fields of the [template](../examples/specified/tile-spec-sheet-template.xlsx) (tab "Catalog Rows"). For each field give: `value`, `source`, `date read`, and `basis` (one of `stated`, `from linked report`, `inferred`, `not stated`). Then give:

- a list of ★ fields that are `not stated`, framed as questions for the manufacturer's representative;
- the scorecard in Part 01, section 10, scored from what you could verify;
- one sentence naming the single largest risk in specifying this product from the evidence found.

### II.5 · What not to do

- Do not present an inferred value as stated.
- Do not treat a marketing claim ("slip-resistant", "durable") as a rating. Ask for the test, the standard and the number.
- Do not substitute a current model for a discontinued one without showing the lineage and what changed.
- Do not cite a price, stock level or lead time without a date.
- Do not send a manufacturer or a rep anything on the user's behalf. Draft questions for the user to send.

### II.6 · Hand this article to your AI

> Read Part 02 of this article. For the product I name, apply the method in II.2, fill the record in II.4, and return the gaps as questions for the manufacturer. Say which source supports each value and which values you could not find.

---

## References

- The tile example uses common specification practice and the standards bodies for ceramic and porcelain tile. Check the current edition of any standard before citing it in a specification.
- The ideas are drawn from daily specifying work, not from a client record. Examples are illustrative.

## Reading the series

**Specified** is a series on what manufacturers owe the people and tools that specify from them.

| Article | Focus |
|---|---|
| What a manufacturer's website owes the specifier (this article) | The requirements, by category, for people and for AI models |

---

The ideas are mine — lived, read, and noticed first. AI writing assistance helps me get them onto the page. — Kellie Patry

[KPHD Studio](https://kelliepatry.com/) · [Field Notes](https://kelliepatry.com/notes) · [Home](https://kelliepatry.com/) · [GitHub](https://github.com/kelliepatry)
