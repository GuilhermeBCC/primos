#!/usr/bin/env python3
"""Extrai paginas escaneadas de PDFs antigos do lab.

Alguns PDFs locais nao contem texto OCR. Cada pagina e composta por varias
faixas de imagem. Este script reconstrui as paginas em PNGs para leitura visual.

Requer pypdf e PIL/Pillow. No ambiente Codex atual, usar o Python empacotado:
C:/Users/guilh/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe
"""

from __future__ import annotations

from pathlib import Path
import argparse

from PIL import Image
from pypdf import PdfReader
from pypdf.generic import ContentStream


LAB = Path("obsidian/labs/sato_tate_vertical_cliques")
DEFAULT_PDF = LAB / "referencias/carlitz_1956_number_solutions_particular_equation_finite_field.pdf"
DEFAULT_OUT_DIR = LAB / "referencias/carlitz_1956_scan_pages"


def image_draws(page, reader: PdfReader) -> list[tuple[str, list[float]]]:
    """Retorna pares (nome_da_imagem, matriz_cm) na ordem de desenho."""
    content = ContentStream(page.get_contents(), reader)
    draws: list[tuple[str, list[float]]] = []
    current_cm: list[float] | None = None
    global_scale = 1.0

    for operands, operator in content.operations:
        if operator == b"cm":
            values = [float(v) for v in operands]
            if current_cm is None and values[1] == values[2] == values[4] == values[5] == 0:
                # O PDF usa primeiro uma escala global 0.12.
                global_scale = values[0]
            else:
                current_cm = values
        elif operator == b"Do" and current_cm is not None:
            name = str(operands[0])
            draws.append((name, [v * global_scale for v in current_cm]))
            current_cm = None

    return draws


def reconstruct_page(page, reader: PdfReader) -> Image.Image:
    images = {"/" + image_file.name.rsplit(".", 1)[0]: image_file.image.convert("RGB") for image_file in page.images}
    draws = image_draws(page, reader)
    if not draws:
        raise ValueError("pagina sem imagens desenhadas")

    first_name, first_cm = draws[0]
    scale = images[first_name].width / first_cm[0]
    page_width = int(round(float(page.mediabox.width) * scale))
    page_height = int(round(float(page.mediabox.height) * scale))
    canvas = Image.new("RGB", (page_width, page_height), "white")

    for name, cm in draws:
        img = images[name]
        x = int(round(cm[4] * scale))
        y_top = int(round(page_height - (cm[5] + cm[3]) * scale))
        target_width = int(round(cm[0] * scale))
        target_height = int(round(cm[3] * scale))
        if img.size != (target_width, target_height):
            img = img.resize((target_width, target_height))
        canvas.paste(img, (x, y_top))

    return canvas


def run(pdf: Path, out_dir: Path) -> int:
    out_dir.mkdir(parents=True, exist_ok=True)
    reader = PdfReader(str(pdf))
    print("[EXTRACAO_SCAN_PAGES]")
    print(f"pdf: {pdf}")
    print(f"paginas: {len(reader.pages)}")
    print(f"saida: {out_dir}")
    print()

    for page_index, page in enumerate(reader.pages, start=1):
        stitched = reconstruct_page(page, reader)
        out_path = out_dir / f"{pdf.stem}_page_{page_index:02d}.png"
        stitched.save(out_path)
        print(
            f"pagina_{page_index}: imagens={len(page.images)} "
            f"dimensao={stitched.width}x{stitched.height} arquivo={out_path}"
        )

    print()
    print("status: PASSOU")
    print("limite: sem OCR; saida visual para leitura humana")
    return 0


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--pdf", type=Path, default=DEFAULT_PDF)
    parser.add_argument("--out-dir", type=Path, default=DEFAULT_OUT_DIR)
    args = parser.parse_args()
    raise SystemExit(run(args.pdf, args.out_dir))
