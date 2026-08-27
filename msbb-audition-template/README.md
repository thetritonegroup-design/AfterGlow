# The Mike Sung Big Band — Audition Requirements Template

An editable audition pack template modelled on the NZSO National Youth Orchestra
audition layout, rebranded for **The Mike Sung Big Band (MSBB)**. Same clean A4
"requirements + contents + excerpt pages" style — cover page with title block, a
dotted table of contents, an information page, and excerpt pages with bracketed
frames where you drop in your own notation.

## Files

| File | What it is |
| --- | --- |
| `msbb-audition-template.pdf` | Print-ready template — **import this into Canva to edit** |
| `msbb-audition-template.html` | The source layout (edit + re-render if you prefer HTML) |
| `build.py` | Regenerates the HTML from parts and re-embeds the logo |
| `assets/msbb-logo-square.png` | Cropped navy logo tile (white margin removed) used in the corner |
| `assets/msbb-logo.png` | Same logo, full resolution |

## Editing it in Canva

1. Go to Canva → **Create a design** → **Import file** (or drag the PDF onto the
   Canva home screen). Each page becomes an editable Canva page.
2. Click any text to edit it. Everything in **[square brackets]** is a placeholder
   to replace — instrument/chair, chart title, composer, tempo markings, dates, etc.
3. To add an excerpt: drag your notation image (PNG/JPG or a screenshot of the part)
   into the dashed frame on an excerpt page. Duplicate an excerpt page whenever you
   need more.
4. The logo already sits in the top-right corner. If you swap it, keep it in the
   navy-tile corner position to match the layout.

Fonts used (Arial + Georgia) are both available in Canva, so text maps cleanly on
import.

## What's in the template

1. **Cover / Contents** — title block, "2026 Season", a note, prepared-chart line,
   and a dotted table of contents.
2. **Information** — Markings, Doubles, File names, Closing Date, Guidelines.
3. **Excerpt pages** — section title, per-excerpt label, tempo marking, and a
   bracketed frame to paste each excerpt into. Book-style running headers (page
   number and section title swap sides on left/right pages) and an italic footer.

## Regenerating from HTML (optional)

```bash
cd msbb-audition-template
python3 build.py                       # writes msbb_template.html with the logo embedded
# render to PDF with headless Chromium:
chrome --headless --print-to-pdf=out.pdf --no-pdf-header-footer msbb_template.html
```

Brand navy is `#142745`.
