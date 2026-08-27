#!/usr/bin/env python3
import base64, pathlib

logo_b64 = base64.b64encode(pathlib.Path("assets/msbb-logo-square.png").read_bytes()).decode()
LOGO = f"data:image/png;base64,{logo_b64}"

# ---- helpers to build repeating markup ----------------------------------

def toc_section(num, label, page, sub=None):
    """A bold section row + optional list of (excerpt label, page) sub rows."""
    rows = [f'''
    <div class="toc-row toc-sec">
      <span class="t-label">{num} | {label}</span>
      <span class="lead"></span>
      <span class="t-page">{page}</span>
    </div>''']
    for s_label, s_page in (sub or []):
        rows.append(f'''
    <div class="toc-row toc-sub">
      <span class="t-label">{s_label}</span>
      <span class="lead"></span>
      <span class="t-page">{s_page}</span>
    </div>''')
    return "".join(rows)


def excerpt_block(tag, tempo=True):
    tempo_html = '<div class="tempo">Tempo marking — e.g. Medium Swing (&#9833; = 132)</div>' if tempo else ''
    return f'''
      <div class="excerpt">
        <div class="ex-label">{tag}</div>
        {tempo_html}
        <div class="frame">
          <span class="bracket left">&#91;</span>
          <div class="frame-inner">Paste excerpt image here</div>
          <span class="bracket right">&#93;</span>
        </div>
      </div>'''


# ---- page templates ------------------------------------------------------

RUN_HEADER_L = '<div class="runhead"><span class="rh-left">{left}</span><span class="rh-right">{right}</span></div>'
RUN_HEADER_R = '<div class="runhead"><span class="rh-left">{left}</span><span class="rh-right">{right}</span></div>'
FOOTER = '<div class="footer">The Mike Sung Big Band&nbsp;&nbsp;|&nbsp;&nbsp;[Instrument]&nbsp;&nbsp;|&nbsp;&nbsp;2026 Season Audition Requirements</div>'

# COVER / CONTENTS PAGE ----------------------------------------------------
cover_toc = (
    f'''
    <div class="toc-row toc-sec">
      <span class="t-label">REQUIREMENTS FOR AUDITION</span>
      <span class="lead"></span>
      <span class="t-page">1</span>
    </div>'''
    + toc_section("01", "PREPARED CHART — [TITLE]", "3",
                  [("Excerpt 1 | [Section / Chair]", "3"),
                   ("Excerpt 2 | [Section / Chair]", "3"),
                   ("Excerpt 3 | [Section / Chair]", "4")])
    + toc_section("02", "SIGHT-READING", "5",
                  [("Excerpt 1 | [Section / Chair]", "5"),
                   ("Excerpt 2 | [Section / Chair]", "5")])
    + toc_section("03", "IMPROVISATION (OPTIONAL)", "6",
                  [("Excerpt 1 | Blues in F / Rhythm Changes", "6")])
)

page1 = f'''
<section class="page">
  <div class="runhead"><span class="rh-left">Requirements for Audition</span><span class="rh-right">1</span></div>

  <img class="logo" src="{LOGO}" alt="The Mike Sung Big Band logo"/>

  <h1 class="title">Requirements for Audition<br/>[Instrument / Chair]</h1>

  <p class="season">2026 Season</p>

  <p class="note"><b>Note:</b> Prepare all required material below. Where a swing feel is
  indicated, play with an idiomatic jazz interpretation. Observe all dynamics,
  articulations and repeats as written unless stated otherwise.</p>

  <p class="instruct">Auditions may be recorded with or without a play-along track.
  Please tune to A440 for all prepared material.</p>

  <p class="solo"><b>Prepared Chart</b> <i>(with or without backing track)</i></p>
  <p class="solo-line">01 | [COMPOSER / ARRANGER] | [CHART TITLE] ([SECTION, e.g. FULL CHART])</p>

  <p class="excerpts-h"><b>Excerpts</b></p>

  <div class="toc">
    {cover_toc}
  </div>

  {FOOTER}
</section>'''

# INFORMATION PAGE ---------------------------------------------------------
page2 = f'''
<section class="page">
  <div class="runhead"><span class="rh-left">2</span><span class="rh-right"></span></div>

  <div class="info">
    <p><b>Markings</b><br/>
    Where you see an <b>X</b> marked in the part, make a brief pause and continue playing.</p>

    <p><b>Doubles</b><br/>
    If the chair requires doubles (e.g. flute, clarinet, soprano), preparing the doubling
    excerpts is optional. However, if you choose to audition on a double you must prepare all
    excerpts for that instrument in addition to the primary excerpts.</p>

    <p><b>File names</b><br/>
    Please label your audio file with the following format: Instrument_LastName_FirstName.</p>
    <p class="eg">e.g. Trumpet_Sung_Mike<br/>e.g. AltoSax_Doe_Jane</p>

    <p class="gap"><b>Closing Date</b><br/>
    Applications for 2026 close<br/>
    5pm Tuesday 17 March.</p>

    <p><b>Application / Recording Guidelines</b><br/>
    <a href="#">See the Mike Sung Big Band website for application and recording guidelines</a></p>
  </div>

  {FOOTER}
</section>'''

# EXCERPT PAGES ------------------------------------------------------------
page3 = f'''
<section class="page">
  <div class="runhead"><span class="rh-left">01 | Prepared Chart | [Title]</span><span class="rh-right">3</span></div>

  <h2 class="sec-title">01 | Prepared Chart | [Title]</h2>
  {excerpt_block("Excerpt 1 | [Section / Chair]")}
  {excerpt_block("Excerpt 2 | [Section / Chair]")}

  {FOOTER}
</section>'''

page4 = f'''
<section class="page">
  <div class="runhead"><span class="rh-left">4</span><span class="rh-right">01 | Prepared Chart | [Title]</span></div>

  {excerpt_block("Excerpt 3 | [Section / Chair]")}

  {FOOTER}
</section>'''

page5 = f'''
<section class="page">
  <div class="runhead"><span class="rh-left">02 | Sight-Reading | [Style]</span><span class="rh-right">5</span></div>

  <h2 class="sec-title">02 | Sight-Reading | [Style]</h2>
  {excerpt_block("Excerpt 1 | [Section / Chair]")}
  {excerpt_block("Excerpt 2 | [Section / Chair]")}

  {FOOTER}
</section>'''

html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<style>
  :root {{ --navy:#142745; --ink:#000; }}
  * {{ box-sizing:border-box; -webkit-print-color-adjust:exact; print-color-adjust:exact; }}
  html,body {{ margin:0; padding:0; }}
  body {{ font-family:Arial, Helvetica, sans-serif; color:var(--ink); }}

  @page {{ size:A4; margin:0; }}

  .page {{
    position:relative;
    width:210mm; height:297mm;
    padding:16mm 18mm 20mm 18mm;
    page-break-after:always;
    overflow:hidden;
  }}
  .page:last-child {{ page-break-after:auto; }}

  /* running header */
  .runhead {{ display:flex; justify-content:space-between; font-size:10.5pt; margin-bottom:10mm; }}
  .rh-left {{ font-weight:400; }}
  .rh-right {{ font-weight:400; }}

  /* logo top-right */
  .logo {{ position:absolute; top:15mm; right:18mm; width:26mm; height:auto; }}

  /* cover */
  .title {{ font-size:13pt; font-weight:700; line-height:1.35; margin:0 0 6mm 0; }}
  .season {{ font-size:11pt; margin:0 0 6mm 0; }}
  .note {{ font-size:11pt; line-height:1.4; margin:0 0 5mm 0; max-width:150mm; }}
  .instruct {{ font-size:11pt; font-style:italic; margin:0 0 7mm 0; }}
  .solo {{ font-size:11pt; margin:0 0 3mm 0; }}
  .solo-line {{ font-size:11pt; margin:0 0 7mm 0; }}
  .excerpts-h {{ font-size:11pt; margin:0 0 3mm 0; }}

  /* table of contents with dot leaders */
  .toc {{ margin-top:1mm; }}
  .toc-row {{ display:flex; align-items:flex-end; margin:0 0 3.0mm 0; }}
  .toc-row .lead {{ flex:1; border-bottom:2px dotted #000; margin:0 2mm 3px 2mm; }}
  .toc-sec .t-label {{ font-weight:700; font-size:11pt; letter-spacing:.2px; }}
  .toc-sec .t-page {{ font-weight:700; font-size:11pt; }}
  .toc-sub {{ margin:0 0 2.6mm 0; }}
  .toc-sub .t-label {{ font-weight:700; font-size:8.5pt; }}
  .toc-sub .t-page {{ font-weight:700; font-size:8.5pt; }}
  .toc-sub .lead {{ border-bottom:1.5px dotted #000; }}

  /* info page */
  .info p {{ font-size:11pt; line-height:1.45; margin:0 0 5mm 0; }}
  .info .eg {{ margin-top:-3mm; margin-left:60mm; }}
  .info .gap {{ margin-top:8mm; }}
  .info a {{ color:#1155cc; text-decoration:underline; }}

  /* excerpt pages */
  .sec-title {{ font-size:12pt; font-weight:700; margin:0 0 5mm 0; }}
  .excerpt {{ margin:0 0 10mm 0; }}
  .ex-label {{ font-size:10.5pt; font-weight:700; margin:0 0 2mm 0; }}
  .tempo {{ font-family:Georgia,'Times New Roman',serif; font-size:11pt; margin:0 0 3mm 0; }}
  .frame {{ display:flex; align-items:stretch; height:34mm; }}
  .bracket {{ font-family:Georgia,'Times New Roman',serif; font-size:46mm; line-height:34mm;
             color:var(--navy); font-weight:400; }}
  .frame-inner {{ flex:1; margin:2mm 1mm; border:1.5px dashed #9aa5b5; border-radius:2px;
                  display:flex; align-items:center; justify-content:center;
                  color:#9aa5b5; font-size:10pt; font-style:italic; }}

  /* footer */
  .footer {{
    position:absolute; left:18mm; right:18mm; bottom:14mm;
    font-family:Georgia,'Times New Roman',serif; font-style:italic; font-weight:700;
    font-size:11pt; color:var(--ink);
  }}
</style>
</head>
<body>
  {page1}
  {page2}
  {page3}
  {page4}
  {page5}
</body>
</html>'''

pathlib.Path("msbb_template.html").write_text(html)
print("wrote msbb_template.html", len(html), "bytes")
