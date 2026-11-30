#!/usr/bin/env python3
"""Fail if either redesign loses any static-export content, link, image or public asset."""
import argparse
import hashlib
import json
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

def normalized(text):
    return re.sub(r"\s+", " ", text).strip()

class Snapshot(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.in_body = False
        self.in_title = False
        self.skip = None
        self.jsonld = []
        self.text = []
        self.title = []
        self.html_lang = None
        self.nodes = []
        self.metadata = []
        self.images = []
        self.links = []
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.html_lang = a.get("lang")
        elif tag == "body":
            self.in_body = True
        elif tag == "title":
            self.in_title = True
        elif tag in ("script", "style"):
            self.skip = "jsonld" if tag == "script" and a.get("type") == "application/ld+json" else tag
        elif tag == "meta":
            if a.get("name") in ("description", "robots") or (a.get("property") or "").startswith("og:"):
                self.metadata.append(tuple(sorted(a.items())))
        elif tag == "link" and a.get("rel") in ("alternate", "canonical"):
            self.metadata.append(tuple(sorted(a.items())))
        if self.in_body and tag not in ("script", "style", "link", "meta", "noscript"):
            keys = ("id", "role", "aria-label", "aria-labelledby", "aria-hidden", "aria-modal", "aria-expanded", "type")
            # React useId values can vary by build. Exclude generated menu IDs from the stable signature.
            pairs = tuple((k, a[k]) for k in keys if k in a and not (k == "id" and (a[k] or "").startswith("_")))
            self.nodes.append((tag, pairs))
            if tag == "a":
                self.links.append(tuple((k, a.get(k)) for k in ("href", "target", "rel", "hreflang")))
            if tag == "img":
                self.images.append(tuple((k, a.get(k)) for k in ("src", "srcset", "sizes", "alt", "width", "height")))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag):
        if tag == "body":
            self.in_body = False
        elif tag == "title":
            self.in_title = False
        elif tag in ("script", "style"):
            self.skip = None

    def handle_data(self, data):
        if self.skip == "jsonld":
            self.jsonld.append(json.dumps(json.loads(data), sort_keys=True, ensure_ascii=False))
        elif self.skip:
            return
        elif self.in_title:
            self.title.append(data)
        elif self.in_body and normalized(data):
            self.text.append(normalized(data))

    def signature(self):
        return {
            "lang": self.html_lang,
            "title": normalized("".join(self.title)),
            "visible_and_accessible_text": self.text,
            "nodes": self.nodes,
            "metadata": sorted(self.metadata),
            "jsonld": self.jsonld,
            "images": self.images,
            "anchors": self.links,
        }

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("original", type=Path)
    parser.add_argument("a", type=Path)
    parser.add_argument("b", type=Path)
    parser.add_argument("--public", type=Path, required=True)
    args = parser.parse_args()
    errors = []
    for rel in ("index.html", "en/index.html"):
        baseline = Snapshot(args.original / rel).signature()
        for name, root in (("A", args.a), ("B", args.b)):
            candidate = Snapshot(root / rel).signature()
            for key in baseline:
                if baseline[key] != candidate[key]:
                    errors.append(f"{name} {rel}: {key} differs")
            print(f"{name} {rel}: {len(candidate['nodes'])} nodes, {len(candidate['images'])} images, {len(candidate['anchors'])} links")
    if not args.public.is_dir():
        raise SystemExit("public directory not found")
    assets = [p for p in args.public.rglob("*") if p.is_file() and p.name != ".DS_Store"]
    for source in assets:
        rel = source.relative_to(args.public)
        expected = digest(source)
        for name, root in (("original", args.original), ("A", args.a), ("B", args.b)):
            target = root / rel
            if not target.is_file() or digest(target) != expected:
                errors.append(f"{name}: asset missing or changed: {rel}")
    if not assets:
        errors.append("no public assets found")
    print(f"Checked {len(assets)} public assets across three exports")
    if errors:
        for item in errors:
            print("FAIL:", item)
        raise SystemExit(1)
    print("PASS: JA/EN content, semantic nodes, metadata, images, anchors and public bytes are unchanged")

if __name__ == "__main__":
    main()
