#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 mirkohd1999
# SPDX-License-Identifier: MIT
"""Build the German README's selected translations without an external API."""
import argparse
import hashlib
import html
import re
from functools import lru_cache
from pathlib import Path

LANGUAGES = {
    "de": "Deutsch", "en": "English", "fr": "Français", "es": "Español",
    "it": "Italiano", "nl": "Nederlands", "pl": "Polski", "pt": "Português",
    "cs": "Čeština", "da": "Dansk", "sv": "Svenska", "fi": "Suomi",
    "bg": "Български", "el": "Ελληνικά", "et": "Eesti", "ga": "Gaeilge",
    "hr": "Hrvatski", "hu": "Magyar", "lt": "Lietuvių", "lv": "Latviešu",
    "mt": "Malti", "ro": "Română", "sk": "Slovenčina", "sl": "Slovenščina",
}
# Argos has English-pivot models for the other EU languages. OPUS-MT provides
# direct German-to-Croatian and German-to-Maltese models, licensed Apache-2.0.
OPUS_MODELS = {
    "hr": "Helsinki-NLP/opus-mt-de-hr",
    "mt": "Helsinki-NLP/opus-mt-de-mt",
}
EU_CODES = set("bg hr cs da nl en et fi fr de el hu ga it lv lt mt pl pt ro sk sl es sv".split())
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "translated-readmes"
NAV_START = "<!-- readme-languages:start -->"
NAV_END = "<!-- readme-languages:end -->"
NAVIGATION = NAV_START + "\n" + " · ".join(
    "[{}]({})".format(name, "README.md" if code == "de" else f"README.{code}.md")
    for code, name in LANGUAGES.items()
) + "\n" + NAV_END
NAV_RE = re.compile(re.escape(NAV_START) + r".*?" + re.escape(NAV_END) + r"\n*", re.S)
NOTICE = {
    "en": "Automatically translated. The German README is authoritative.",
    "fr": "Traduction automatique. Le README allemand fait référence.",
    "es": "Traducción automática. El README alemán es la referencia.",
    "it": "Traduzione automatica. Fa fede il README tedesco.",
    "nl": "Automatisch vertaald. De Duitse README is leidend.",
    "pl": "Tłumaczenie automatyczne. Wiążąca jest niemiecka wersja README.",
    "pt": "Tradução automática. O README em alemão é a referência.",
    "cs": "Automatický překlad. Rozhodující je německá verze README.",
    "da": "Automatisk oversættelse. Den tyske README er den gældende version.",
    "sv": "Automatisk översättning. Den tyska README-filen är originalet.",
    "fi": "Automaattinen käännös. Saksankielinen README on alkuperäinen.",
    "bg": "Автоматичен превод. Оригиналът на немски език е водещ.",
    "el": "Αυτόματη μετάφραση. Το γερμανικό README είναι το πρωτότυπο.",
    "et": "Automaattõlge. Saksakeelne README on algtekst.",
    "ga": "Aistriúchán uathoibríoch. Is é an README Gearmáinise an bunleagan.",
    "hr": "Automatski prijevod. Njemački README je mjerodavan.",
    "hu": "Automatikus fordítás. A német README az irányadó.",
    "lt": "Automatinis vertimas. Vokiečių kalbos README yra originalas.",
    "lv": "Automātisks tulkojums. Vācu README ir oriģināls.",
    "mt": "Traduzzjoni awtomatika. Ir-README bil-Ġermaniż huwa l-oriġinal.",
    "ro": "Traducere automată. Versiunea germană a README este cea de referință.",
    "sk": "Automatický preklad. Rozhodujúca je nemecká verzia README.",
    "sl": "Samodejni prevod. Nemški README je izvirnik.",
}
# Match complete badges and images before smaller Markdown syntax.
# Preserve code spans, link targets, raw HTML and product/technical identifiers.
TOKEN = re.compile(
    r"\[!\[[^\]\n]*\]\([^)\n]+\)\]\([^)\n]+\)"
    r"|!\[[^\]\n]*\]\([^)\n]+\)"
    r"|\]\([^)\n]+\)|\]\[[^\]\n]*\]"
    r"|\x60+[^\x60\n]+\x60+"
    r"|<[^>\n]+>|https?://[^\s<>]+"
    r"|\b(?:Gaskosten Manager|Home Assistant|GitHub|HACS|Sankey|JavaScript|"
    r"YAML|SVG|MIT|Recorder|README|Strg|F5|kWh|EUR|CHF|GBP|USD|PLN|mirkohd1999)\b"
    r"|[A-Za-z0-9]+(?:[_-][A-Za-z0-9]+)*\.js\b"
    r"|(?:\*{1,3}|_{1,3}|~~|\[|\]|\|)"
)
FENCE = re.compile(r"^\s*(\x60{3,}|~{3,})")
LEADER = re.compile(r"^(\s*(?:#{1,6}\s+|[-+*]\s+|\d+[.)]\s+|>\s*)?)")
HEADING = re.compile(r"^#{1,6}\s+(.+)$")
DIVIDER = re.compile(r"^[\s|:-]+$")


def canonical():
    return NAV_RE.sub("", (ROOT / "README.md").read_text(encoding="utf-8"), count=1)


def signature(source):
    digest = hashlib.sha256(source.encode("utf-8") + b"\0" + Path(__file__).read_bytes()).hexdigest()
    return f"<!-- readme-translation-sha256: {digest} -->"


def anchor(title):
    return re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-")


def escape_markdown(text):
    return re.sub(r"([\\\[\]|<>*_~\x60])", r"\\\1", text)


def render_document(source, convert):
    """Translate only text segments, retaining original structure and targets."""
    lines = []
    opened = None

    def plain(text):
        if not any(c.isalpha() for c in text):
            return text
        body = text.strip()
        leading = text[:len(text) - len(text.lstrip())]
        trailing = text[len(text.rstrip()):]
        result = " ".join(convert(body).split())
        if not result:
            raise RuntimeError("Translator returned empty text")
        return leading + escape_markdown(result) + trailing

    for line in source.splitlines():
        fence = FENCE.match(line)
        if fence:
            marker = fence.group(1)
            if opened is None:
                opened = marker
            elif marker[0] == opened[0] and len(marker) >= len(opened):
                opened = None
            lines.append(line)
            continue
        if opened or not line.strip() or DIVIDER.fullmatch(line) or line.lstrip().startswith("<!--"):
            lines.append(line)
            continue
        prefix = LEADER.match(line).group(0)
        tail = line[len(prefix):]
        offset = 0
        parts = [prefix]
        for token in TOKEN.finditer(tail):
            parts.append(plain(tail[offset:token.start()]))
            parts.append(token.group())
            offset = token.end()
        parts.append(plain(tail[offset:]))
        translated = "".join(parts)
        heading = HEADING.match(line)
        translated_heading = HEADING.match(translated)
        if heading and translated_heading:
            old = anchor(heading.group(1))
            if old and old != anchor(translated_heading.group(1)):
                lines += [f'<a name="{html.escape(old, quote=True)}"></a>', ""]
        lines.append(translated)
    if opened:
        raise ValueError("Unclosed code fence in German README")
    return "\n".join(lines) + "\n"


def install_models(lang):
    from argostranslate import package
    package.update_package_index()
    index = package.get_available_packages()
    installed = {(p.from_code, p.to_code) for p in package.get_installed_packages()}
    steps = [("de", "en")]
    if lang != "en":
        steps.append(("en", lang))
    for src, dst in steps:
        if (src, dst) not in installed:
            model = next((p for p in index if (p.from_code, p.to_code) == (src, dst)), None)
            if model is None:
                raise RuntimeError(f"No Argos model for {src} -> {dst}")
            package.install_from_path(model.download())


def generate(lang):
    source = canonical()
    marker = signature(source)
    filename = f"README.{lang}.md"
    OUT.mkdir(exist_ok=True)
    old = ROOT / filename
    if old.exists() and old.read_text(encoding="utf-8").startswith(marker + "\n"):
        (OUT / filename).write_bytes(old.read_bytes())
        return
    if lang in OPUS_MODELS:
        import torch
        from transformers import MarianMTModel, MarianTokenizer
        torch.set_num_threads(2)
        model_id = OPUS_MODELS[lang]
        tokenizer = MarianTokenizer.from_pretrained(model_id)
        model = MarianMTModel.from_pretrained(model_id).eval()

        @lru_cache(maxsize=16384)
        def convert(text):
            inputs = tokenizer(text, return_tensors="pt", truncation=False)
            if inputs.input_ids.shape[-1] > model.config.max_position_embeddings:
                raise ValueError(f"Translation segment too long: {lang}")
            with torch.inference_mode():
                outputs = model.generate(**inputs, max_new_tokens=512, num_beams=4)
            return tokenizer.decode(outputs[0], skip_special_tokens=True)
    else:
        install_models(lang)
        from argostranslate.translate import translate

        @lru_cache(maxsize=16384)
        def convert(text):
            return translate(text, "de", lang)

    print(f"Translating README: {lang}", flush=True)
    body = render_document(source, convert)
    result = f"{marker}\n{NAVIGATION}\n\n> {NOTICE[lang]} [Deutsch](README.md).\n\n{body}"
    (OUT / filename).write_text(result, encoding="utf-8")


def publish():
    source = canonical()
    marker = signature(source)
    translations = {}
    for lang in LANGUAGES:
        if lang == "de":
            continue
        filename = f"README.{lang}.md"
        data = (OUT / filename).read_text(encoding="utf-8")
        if not data.startswith(marker + "\n"):
            raise RuntimeError(f"Stale translation: {filename}")
        if NAVIGATION not in data:
            raise RuntimeError(f"Missing language navigation: {filename}")
        translations[filename] = data
    # Validate all files before touching the canonical README or translations.
    for filename, data in translations.items():
        (ROOT / filename).write_text(data, encoding="utf-8")
    (ROOT / "README.md").write_text(NAVIGATION + "\n\n" + source, encoding="utf-8")
    # Retire the two formerly selected non-EU machine-generated files, if present.
    for lang in ("nb", "tr"):
        old = ROOT / f"README.{lang}.md"
        if old.exists() and old.read_text(encoding="utf-8").startswith("<!-- readme-translation-sha256:"):
            old.unlink()


def self_test():
    sample = (
        "# Funktionen\n\n- [Einrichtung](#funktionen)\n"
        "| Bereich | Inhalt |\n| --- | --- |\n"
        "> **Kosten**: Home Assistant\n"
        '[![Version](https://img.example/version)](https://example.com)\n'
        '<img src="docs/preview.svg" alt="Vorschau">\n'
        '<details>\n<summary>Beispiel</summary>\n'
        'Die Datei \x60gaskosten-manager.js\x60 und \x60/custom/path\x60.\n'
        '\x60\x60\x60yaml\ntype: custom:gaskosten-manager\n\x60\x60\x60\n'
        '</details>\n'
    )
    words = {"Funktionen": "Features", "Einrichtung": "Setup", "Bereich": "Area",
             "Inhalt": "Content", "Kosten": "Costs", "Beispiel": "Example"}
    result = render_document(sample, lambda text: words.get(text, text))
    assert '<a name="funktionen"></a>' in result
    assert '[Setup](#funktionen)' in result
    assert '| Area | Content |' in result and '| --- | --- |' in result
    assert '> **Costs**: Home Assistant' in result
    assert '[![Version](https://img.example/version)](https://example.com)' in result
    assert '<img src="docs/preview.svg" alt="Vorschau">' in result
    assert '<summary>Example</summary>' in result
    assert '\x60gaskosten-manager.js\x60' in result
    assert '\x60/custom/path\x60' in result
    assert '\x60\x60\x60yaml\ntype: custom:gaskosten-manager\n\x60\x60\x60' in result
    assert NAV_RE.sub("", NAVIGATION + "\n\n" + sample, count=1) == sample
    assert len(LANGUAGES) == 24 and set(LANGUAGES) == EU_CODES
    assert set(NOTICE) == EU_CODES - {"de"}
    assert set(OPUS_MODELS) == {"hr", "mt"}
    # Check that every real README code fence, badge and link target is retained.
    source = canonical()
    output = render_document(source, lambda text: text)
    assert FENCE.findall("") == []
    assert [line for line in source.splitlines() if FENCE.match(line)] == [line for line in output.splitlines() if FENCE.match(line)]
    for link in re.findall(r"\]\(([^)\n]+)\)", source):
        assert "](" + link + ")" in output, link
    assert "type: custom:gaskosten-manager" in output
    print("README structure and language checks passed.")


def check_translations():
    """Verify versioned translations without downloading any language models."""
    source = canonical()
    marker = signature(source)
    for lang in LANGUAGES:
        filename = "README.md" if lang == "de" else f"README.{lang}.md"
        doc = (ROOT / filename).read_text(encoding="utf-8")
        if NAVIGATION not in doc:
            raise RuntimeError(f"Missing complete language navigation: {filename}")
        if lang != "de" and not doc.startswith(marker + "\n"):
            raise RuntimeError(f"Translation requires review after German README or generator change: {filename}")
        if "type: custom:gaskosten-manager" not in doc or "show_forecast: true" not in doc:
            raise RuntimeError(f"Missing card configuration example: {filename}")
        if "docs/preview.svg" not in doc or "gaskosten-manager.js" not in doc:
            raise RuntimeError(f"Missing preview or download reference: {filename}")
        for linked in re.findall(r"\]\((README(?:\.[a-z]+)?\.md)\)", doc):
            if not (ROOT / linked).is_file():
                raise RuntimeError(f"Broken language link in {filename}: {linked}")
    print(f"All {len(LANGUAGES)} README language versions are current and linked.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group(required=True)
    action.add_argument("--lang", choices=[x for x in LANGUAGES if x != "de"])
    action.add_argument("--publish", action="store_true")
    action.add_argument("--self-test", action="store_true")
    action.add_argument("--check-translations", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        self_test()
    elif args.check_translations:
        check_translations()
    elif args.publish:
        publish()
    else:
        generate(args.lang)


if __name__ == "__main__":
    main()
