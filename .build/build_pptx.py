#!/usr/bin/env python3
"""Generate the eight downloadable lecture decks from the same JSON content
that drives the website. Output: slides/lecture-N.pptx (9 slides each)."""

import json, os, sys
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COURSE = json.load(open('/tmp/course.json'))
DIAG = '/tmp/diagrams'

NAVY   = RGBColor(0x0C, 0x14, 0x28)
NAVY2  = RGBColor(0x11, 0x1C, 0x38)
TEAL   = RGBColor(0x2B, 0xD9, 0xC6)
TEAL_D = RGBColor(0x0F, 0xB5, 0xA6)
INDIGO = RGBColor(0x8B, 0x8C, 0xF0)
GOLD   = RGBColor(0xE8, 0xB4, 0x4A)
WHITE  = RGBColor(0xF4, 0xF7, 0xFB)
MUTED  = RGBColor(0xA8, 0xB4, 0xC8)
DIM    = RGBColor(0x6B, 0x7A, 0x94)

W, H = Inches(13.333), Inches(7.5)
FONT = 'Segoe UI'


def solid(shape, color):
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()


def rect(slide, x, y, w, h, color, shape=MSO_SHAPE.RECTANGLE):
    s = slide.shapes.add_shape(shape, x, y, w, h)
    solid(s, color)
    s.shadow.inherit = False
    return s


def textbox(slide, x, y, w, h, text, size, color=WHITE, bold=False,
            align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, spacing=1.0,
            font=FONT, italic=False):
    tb = slide.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = 0
    tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = anchor
    p = tf.paragraphs[0]
    p.alignment = align
    p.line_spacing = spacing
    r = p.add_run()
    r.text = text
    r.font.size = Pt(size)
    r.font.bold = bold
    r.font.italic = italic
    r.font.color.rgb = color
    r.font.name = font
    return tb


def bullets(slide, x, y, w, h, items, size=20, color=WHITE, gap=10):
    tb = slide.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = 0
    tf.margin_top = tf.margin_bottom = 0
    for i, item in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.space_after = Pt(gap)
        p.line_spacing = 1.18
        # teal bullet marker
        m = p.add_run()
        m.text = '\u25AA  '
        m.font.size = Pt(size)
        m.font.color.rgb = TEAL_D
        m.font.name = FONT
        r = p.add_run()
        r.text = item
        r.font.size = Pt(size)
        r.font.color.rgb = color
        r.font.name = FONT
    return tb


def bg(slide, color=NAVY):
    b = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, W, H)
    solid(b, color)
    b.shadow.inherit = False
    # send to back
    sp = b._element
    sp.getparent().remove(sp)
    slide.shapes._spTree.insert(2, sp)
    return b


def glow(slide, x, y, d, color, alpha_shape=True):
    """Soft decorative ring."""
    s = slide.shapes.add_shape(MSO_SHAPE.OVAL, x, y, d, d)
    s.fill.background()
    s.line.color.rgb = color
    s.line.width = Pt(1.2)
    s.shadow.inherit = False
    return s


def chrome(slide, lecture, idx, total):
    """Top kicker + bottom footer."""
    textbox(slide, Inches(0.85), Inches(0.55), Inches(8), Inches(0.3),
            f"{COURSE['code']}  ·  LECTURE {lecture['id']:02d}", 11,
            TEAL_D, bold=True)
    # footer line
    rect(slide, Inches(0.85), Inches(6.92), Inches(11.63), Emu(9525), RGBColor(0x25, 0x33, 0x52))
    textbox(slide, Inches(0.85), Inches(7.02), Inches(7), Inches(0.3),
            f"{lecture['title']}", 9, DIM)
    textbox(slide, Inches(10.5), Inches(7.02), Inches(2), Inches(0.3),
            f"{idx} / {total}", 9, DIM, align=PP_ALIGN.RIGHT)


def title_slide(prs, lecture):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    bg(s)
    # left accent block
    rect(s, 0, 0, Inches(0.22), H, TEAL_D)
    glow(s, Inches(9.2), Inches(-1.6), Inches(6.4), RGBColor(0x1B, 0x2A, 0x4A))
    glow(s, Inches(10.6), Inches(3.6), Inches(4.6), RGBColor(0x1B, 0x2A, 0x4A))

    textbox(s, Inches(0.95), Inches(1.35), Inches(9.5), Inches(0.4),
            f"LECTURE {lecture['id']:02d}  ·  {COURSE['code']}", 13, TEAL_D, bold=True)

    textbox(s, Inches(0.95), Inches(1.95), Inches(9.6), Inches(2.2),
            lecture['title'], 40, WHITE, bold=True, spacing=0.95)

    textbox(s, Inches(0.95), Inches(4.15), Inches(8.6), Inches(0.9),
            lecture['subtitle'], 17, MUTED, spacing=1.2)

    rect(s, Inches(0.95), Inches(5.35), Inches(1.1), Emu(28575), TEAL_D)

    textbox(s, Inches(0.95), Inches(5.65), Inches(7.2), Inches(0.35),
            f"{COURSE['institution']}  ·  Department of Artificial Intelligence", 12, MUTED)
    textbox(s, Inches(0.95), Inches(6.05), Inches(7.2), Inches(0.35),
            f"{COURSE['instructor']}  ·  {COURSE['term']}", 12, DIM)

    # meta chips
    meta = [f"{lecture['duration']}", f"{len(lecture['slides'])} slides",
            f"{len(lecture['quiz'])}-question quiz", lecture['level']]
    x = Inches(0.95)
    for m in meta:
        wch = Inches(0.30 + 0.088 * len(m))
        c = rect(s, x, Inches(2.95), wch, Inches(0.36), NAVY2,
                 shape=MSO_SHAPE.ROUNDED_RECTANGLE)
        c.line.color.rgb = RGBColor(0x25, 0x33, 0x52)
        c.line.width = Pt(1)
        c.adjustments[0] = 0.5
        textbox(s, x, Inches(3.03), wch, Inches(0.26), m, 9.5, MUTED,
                align=PP_ALIGN.CENTER)
        x = x + wch + Inches(0.14)

    if lecture.get('image'):
        p = os.path.join(ROOT, lecture['image'])
        if os.path.exists(p):
            pic = s.shapes.add_picture(p, Inches(9.55), Inches(1.35), width=Inches(3.35))
            # thin frame
            f = rect(s, Inches(9.55), Inches(1.35), Inches(3.35),
                     Inches(3.35 * pic.height / pic.width), TEAL_D)
            f.fill.background(); f.line.color.rgb = RGBColor(0x2A, 0x3A, 0x5C)
            f.line.width = Pt(1)
    return s


def content_slide(prs, lecture, slide, idx, total):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    bg(s)
    chrome(s, lecture, idx, total)

    textbox(s, Inches(0.85), Inches(0.95), Inches(11), Inches(0.9),
            slide['title'], 30, WHITE, bold=True, spacing=1.0)

    has_diag = bool(slide.get('diagram')) and os.path.exists(
        os.path.join(DIAG, slide['diagram'] + '.png'))

    top = Inches(2.0)
    if has_diag:
        bullets(s, Inches(0.85), top, Inches(6.35), Inches(4.4),
                slide['bullets'], size=17, gap=12)
        img_path = os.path.join(DIAG, slide['diagram'] + '.png')
        iw = Image.open(img_path).size[0]
        ih = Image.open(img_path).size[1]
        maxw, maxh = Inches(5.55), Inches(4.25)
        scale = min(maxw / iw, maxh / ih)
        pw, ph = int(iw * scale), int(ih * scale)
        px = Inches(7.0) + int((maxw - pw) / 2)
        py = top + int((maxh - ph) / 2)
        s.shapes.add_picture(img_path, px, py, width=pw, height=ph)
    else:
        bullets(s, Inches(0.85), top, Inches(11.4), Inches(4.4),
                slide['bullets'], size=20, gap=14)

    if slide.get('note'):
        s.notes_slide.notes_text_frame.text = slide['note']
    return s


def closing_slide(prs, lecture):
    """Reuse slide 9 content but styled as a summary/closing slide."""
    s = prs.slides.add_slide(prs.slide_layouts[6])
    bg(s)
    chrome(s, lecture, len(lecture['slides']), len(lecture['slides']))
    textbox(s, Inches(0.85), Inches(0.95), Inches(11), Inches(0.9),
            lecture['slides'][-1]['title'], 30, WHITE, bold=True)
    bullets(s, Inches(0.85), Inches(2.0), Inches(11.4), Inches(3.6),
            lecture['slides'][-1]['bullets'], size=19, gap=13)
    rect(s, Inches(0.85), Inches(5.75), Inches(11.63), Inches(0.9), NAVY2,
         shape=MSO_SHAPE.ROUNDED_RECTANGLE).adjustments[0] = 0.12
    textbox(s, Inches(1.15), Inches(5.95), Inches(11), Inches(0.5),
            "Next: complete the 10-question quiz for this lecture on the course site, "
            "then review your answers and explanations.", 12, TEAL, italic=True)
    s.notes_slide.notes_text_frame.text = lecture['slides'][-1].get('note', '')
    return s


def build(lecture):
    prs = Presentation()
    prs.slide_width, prs.slide_height = W, H
    title_slide(prs, lecture)
    total = len(lecture['slides'])
    # slides 2..n-1 as content, last one as closing
    for i, sl in enumerate(lecture['slides'][1:-1], start=2):
        content_slide(prs, lecture, sl, i, total)
    closing_slide(prs, lecture)

    out = os.path.join(ROOT, 'public', 'slides', f"lecture-{lecture['id']}.pptx")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    prs.save(out)
    return out, len(prs.slides)


if __name__ == '__main__':
    for lec in COURSE['lectures']:
        path, n = build(lec)
        print(f"{os.path.basename(path):18s} slides={n}  size={os.path.getsize(path)//1024} KB")
