"""Build original editable assets with the Python standard library; no API calls.

Run from the repository root. Filled previews are built separately from the same
example JSON by client/scripts/build-resume-pdfs.mjs. Never hand-edit downloads.
"""
import json
from pathlib import Path
from xml.sax.saxutils import escape
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[3]
SOURCE = ROOT / 'client/src/data/resume'
OUTPUT = ROOT / 'client/public/resume-templates'
NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
LAYOUTS = json.loads((SOURCE / 'templateLayouts.json').read_text(encoding='utf-8'))


def paragraph(text, kind='body', family='classic'):
    layout = LAYOUTS[family]
    size = int({'name': layout['nameSize'], 'heading': layout['headingSize'], 'contact': 10,
                'entry': layout['bodySize'], 'dated': layout['bodySize'], 'body': layout['bodySize']}[kind] * 2)
    bold = '<w:b/>' if kind in ('name', 'heading', 'entry', 'dated') else ''
    centered = '<w:jc w:val="center"/>' if kind in ('name', 'contact') and layout['centerHeader'] else ''
    keep = '<w:keepNext/>' if kind in ('name', 'contact', 'heading', 'entry', 'dated') else ''
    before = 280 if kind == 'heading' else 0
    after = 120 if kind == 'name' else 80
    border = '<w:pBdr><w:bottom w:val="single" w:sz="5" w:space="4" w:color="555555"/></w:pBdr>' if kind == 'heading' else ''
    indent = '<w:ind w:left="200" w:hanging="160"/>' if text.startswith('- ') else ''
    if text.startswith('- '):
        text = '• ' + text[2:]
    if kind == 'heading' and layout['uppercaseHeadings']:
        text = text.upper()
    font = escape(layout['wordFont'])
    run_style = f'<w:rFonts w:ascii="{font}" w:hAnsi="{font}"/>{bold}<w:sz w:val="{size}"/>'
    if kind == 'dated':
        title, date = text.split(' | ', 1)
        tabs = '<w:tabs><w:tab w:val="right" w:pos="10306"/></w:tabs>'
        return (f'<w:p><w:pPr>{keep}{tabs}<w:spacing w:before="0" w:after="80" w:line="300"/></w:pPr>'
                f'<w:r><w:rPr>{run_style}</w:rPr><w:t>{escape(title)}</w:t></w:r>'
                '<w:r><w:tab/></w:r>'
                f'<w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t>{escape(date)}</w:t></w:r></w:p>')
    return (f'<w:p><w:pPr>{centered}{keep}{border}{indent}<w:spacing w:before="{before}" w:after="{after}" w:line="300" w:lineRule="auto"/>'
            f'</w:pPr><w:r><w:rPr>{run_style}</w:rPr>'
            f'<w:t xml:space="preserve">{escape(text)}</w:t></w:r></w:p>')


def write_docx(path, name, contact, sections, family):
    contact_parts = contact.split(' | ')
    body = paragraph(name, 'name', family)
    body += paragraph(' | '.join(contact_parts[:3]), 'contact', family)
    body += paragraph(' | '.join(contact_parts[3:]), 'contact', family)
    for section in sections:
        body += paragraph(section['title'], 'heading', family)
        for line in section['lines']:
            is_entry = section['title'] in ('Education', 'Experience', 'Projects') and ' | ' in line
            kind = 'dated' if is_entry and section['title'] != 'Projects' else 'entry' if is_entry else 'body'
            body += paragraph(line, kind, family)
    document = (f'<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="{NS}"><w:body>{body}'
                '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>'
                '<w:pgMar w:top="800" w:right="800" w:bottom="800" w:left="800"/>'
                '</w:sectPr></w:body></w:document>')
    types = ('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
             '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
             '<Default Extension="xml" ContentType="application/xml"/>'
             '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
             '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'
             '</Types>')
    root_rels = ('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
                 '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
    doc_rels = ('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
                '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>')
    styles = (f'<w:styles xmlns:w="{NS}"><w:docDefaults><w:rPrDefault><w:rPr>'
              '<w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="21"/>'
              '</w:rPr></w:rPrDefault></w:docDefaults></w:styles>')
    with ZipFile(path, 'w', ZIP_DEFLATED) as archive:
        for filename, content in [('word/document.xml', document), ('[Content_Types].xml', types),
                                  ('_rels/.rels', root_rels), ('word/_rels/document.xml.rels', doc_rels),
                                  ('word/styles.xml', styles)]:
            archive.writestr(filename, content)


def tex_escape(text):
    symbols = {'\\': r'\textbackslash{}', '&': r'\&', '%': r'\%', '$': r'\$',
               '#': r'\#', '_': r'\_', '{': r'\{', '}': r'\}', '~': r'\textasciitilde{}', '^': r'\textasciicircum{}'}
    return ''.join(symbols.get(char, char) for char in text)


def write_tex(path, sections, family):
    layout = LAYOUTS[family]
    alignment = r'\centering' if layout['centerHeader'] else r'\raggedright'
    name = r'\parbox{\linewidth}{' + alignment + r'\fontsize{27}{31}\selectfont\bfseries [Your Name]}\par\vspace{6pt}'
    contact = r'{\small [Email] | [Phone] | [City]\\[2pt] [Portfolio URL]}\par'
    if layout['centerHeader']:
        name = r'\begin{center}' + name
        contact += r'\end{center}'
    font = 'texgyretermes' if family == 'classic' else 'texgyreheros'
    lines = [r'\documentclass[a4paper,11pt]{article}', r'\usepackage[margin=16mm]{geometry}',
             r'\usepackage{fontspec}',
             r'\setmainfont{' + font + '-regular.otf}[BoldFont=' + font + '-bold.otf]',
             r'\pagestyle{empty}', r'\setlength{\parindent}{0pt}', r'\setlength{\parskip}{6pt}',
             r'\linespread{1.15}',
             '% Original PrepStack template v1.0, MIT. Replace all brackets; remove unused sections.',
             '% Compile with XeLaTeX or Tectonic. Check the exported reading order after edits.',
             r'\begin{document}', name, contact]
    for section in sections:
        title = section['title'].upper() if layout['uppercaseHeadings'] else section['title']
        lines.append(r'\vspace{8pt}\textbf{' + tex_escape(title) + r'}\par\vspace{2pt}\hrule\vspace{4pt}')
        for line in section['lines']:
            if section['title'] in ('Education', 'Experience', 'Projects') and ' | ' in line:
                first, rest = line.split(' | ', 1)
                separator = r'\hfill ' if section['title'] != 'Projects' else ' | '
                lines.append(r'\textbf{' + tex_escape(first) + '}' + separator + tex_escape(rest) + r'\par')
            else:
                lines.append(tex_escape(line) + r'\par')
    lines.append(r'\end{document}')
    path.write_text('\n'.join(lines) + '\n', encoding='utf-8')


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    templates = json.loads((SOURCE / 'templateContent.json').read_text(encoding='utf-8'))
    for family, template in templates.items():
        prefix = OUTPUT / f'prepstack-{family}'
        write_docx(prefix.with_suffix('.docx'), '[Your Name]', '[Email] | [Phone] | [City] | [Portfolio URL]', template['sections'], family)
        write_tex(prefix.with_suffix('.tex'), template['sections'], family)
        markdown = ['# [Your Name]', '[Email] | [Phone] | [City] | [Portfolio URL]']
        for section in template['sections']:
            markdown += ['', '## ' + section['title'], *section['lines']]
        prefix.with_suffix('.md').write_text('\n'.join(markdown) + '\n', encoding='utf-8')
    (OUTPUT / 'LICENSE.txt').write_text((ROOT / 'LICENSE').read_text(encoding='utf-8'), encoding='utf-8')
    (OUTPUT / 'README.txt').write_text('''PrepStack original resume templates - v1.0 / 26 December 2026

Classic: students/freshers. Engineering: technical experience.
Professional: experience, ownership and delivery. These are suggestions.

DOCX, .tex and Markdown contain placeholders. Replace EVERY bracketed field
with your facts, remove unused sections and follow the employer's instructions.
No personal data is uploaded by these files. No remote fonts or macros.
Use your own editor; no paid PrepStack tool is needed. Make your real portfolio
and project links clickable in the editor and check them after export.

PDF files are filled FICTIONAL teaching previews, not your completed resume.
All identities, dates and measurements are assumptions. Contact links are
placeholders, not real portfolios. Never copy sample numbers as personal claims.

DOCX: open in Word or a compatible editor, edit, save and export to PDF.
LaTeX: compile with XeLaTeX or Tectonic; fonts/packages must exist in your editor.
Markdown: edit in a text editor and format in the editor of your choice.
Check spelling, dates, links, page breaks and normal-size print legibility.
Select/copy the exported PDF into a plain editor and inspect its reading order.
After adding long content, adjust or remove material; do not shrink it to unreadable size.
No universal ATS compatibility, interview or hiring result is guaranteed.

These are original PrepStack assets, not copies of Jake's or Pragmatic Engineer's
templates. MIT licence: see LICENSE.txt. Preserve the licence notice when required.
Format verification and limitations are recorded in TESTING.md in the project.
''', encoding='utf-8')
    print('Built 3 original DOCX / LaTeX / Markdown template families and instructions; no network calls.')


if __name__ == '__main__':
    main()
