"""Validate published Markdown links and optionally the built Pages artifact."""
import argparse
import json
import re
from pathlib import Path
from urllib.parse import unquote, urlsplit

root = Path(__file__).resolve().parents[1]
topics = json.loads((root / '.vitepress/topics.json').read_text())
pages = {root / 'index.md'}
for topic in topics:
    pages.add(root / topic / 'index.md')
    pages.update((root / topic).rglob('*.md'))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dist', action='store_true')
    args = parser.parse_args()
    errors = set()
    links = 0
    for page in pages:
        text = page.read_text()
        if '[[' in text:
            errors.add(f'{page}: legacy link')
        for href in re.findall(r'\]\(([^)\s]+)\)', text):
            url = urlsplit(href)
            if url.scheme or url.netloc or not url.path:
                continue
            links += 1
            if (page.parent / unquote(url.path)).resolve() not in pages:
                errors.add(f'{page}: {href}')
    print(f'{len(pages)} pages, {links} relative links')
    if args.dist:
        dist = root / '.vitepress/dist'
        expected = {p.relative_to(root).with_suffix('.html') for p in pages} | {Path('404.html')}
        actual = {p.relative_to(dist) for p in dist.rglob('*.html')}
        for p in expected ^ actual:
            errors.add(f'Unexpected or missing HTML: {p}')
        for file in dist.rglob('*'):
            path = file.relative_to(dist)
            if path.parts[0] in {'raw', 'drafts', 'history', 'scripts'} or file.suffix == '.md':
                errors.add(f'Excluded file: {path}')
            if file.suffix not in {'.html', '.js', '.json'}:
                continue
            text = file.read_text()
            if re.search(r'6729918|runner-sphinx-young-profile|source-itra-runner-young-sphinx|test-ingest', text):
                errors.add(f'Archived content: {path}')
            if file.suffix == '.html':
                for href in re.findall(r'(?:href|src)="(/[^"]*)"', text):
                    target = unquote(urlsplit(href).path)
                    if target.endswith('/'):
                        target += 'index.html'
                    if not target.startswith('/atlas/') or not (dist / target[7:]).is_file():
                        errors.add(f'Invalid published URL: {href}')
        print(f'{len(actual)} HTML files including 404')
    if errors:
        raise SystemExit('\n'.join(sorted(errors)))


if __name__ == '__main__':
    main()
