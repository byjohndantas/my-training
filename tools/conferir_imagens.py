"""Confere as imagens da biblioteca de exercícios, para nunca embaralhar.

Regra: cada exercício tem um id fixo, e a imagem dele é sempre assets/exercicios/<id>.webp.

  python3 tools/conferir_imagens.py                 -> lista o que falta e o que sobra
  python3 tools/conferir_imagens.py --folha         -> também gera uma folha com cada foto e o nome embaixo
  python3 tools/conferir_imagens.py --salvar ID ARQ -> salva a foto ARQ como imagem do exercício ID
                                                       (recusa id desconhecido e não troca uma foto existente
                                                        sem --trocar)
"""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LIB = json.loads((ROOT / "tools" / "biblioteca_exercicios.json").read_text(encoding="utf-8"))["exercicios"]
PASTA = ROOT / "assets" / "exercicios"
BY_ID = {e["id"]: e for e in LIB}


def conferir():
    PASTA.mkdir(parents=True, exist_ok=True)
    faltam = [e for e in LIB if not (PASTA / f"{e['id']}.webp").exists()]
    sobram = [p.name for p in sorted(PASTA.glob("*.webp")) if p.stem not in BY_ID]
    print(f"{len(LIB) - len(faltam)} de {len(LIB)} exercícios com imagem")
    for e in faltam:
        print(f"  falta: {e['id']:32} {e['nome']}")
    for n in sobram:
        print(f"  SOBRANDO (sem exercício): {n}")
    return not sobram


def salvar(ex_id, arquivo, trocar=False):
    from PIL import Image
    if ex_id not in BY_ID:
        sys.exit(f"id desconhecido: {ex_id}")
    destino = PASTA / f"{ex_id}.webp"
    if destino.exists() and not trocar:
        sys.exit(f"{destino.name} já existe; use --trocar para substituir")
    PASTA.mkdir(parents=True, exist_ok=True)
    im = Image.open(arquivo).convert("RGB")
    im.thumbnail((1600, 1600))
    im.save(destino, "WEBP", quality=86)
    print(f"ok: {BY_ID[ex_id]['nome']} -> assets/exercicios/{destino.name} {im.size}")


def folha(saida):
    from PIL import Image, ImageDraw, ImageFont
    fonte = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 18)
    tem = [e for e in LIB if (PASTA / f"{e['id']}.webp").exists()]
    if not tem:
        print("nenhuma imagem ainda"); return
    W, H, cols = 400, 225, 4
    linhas = (len(tem) + cols - 1) // cols
    out = Image.new("RGB", (cols * W, linhas * (H + 52)), (14, 10, 8))
    d = ImageDraw.Draw(out)
    for i, e in enumerate(tem):
        im = Image.open(PASTA / f"{e['id']}.webp").convert("RGB")
        im.thumbnail((W, H))
        x, y = (i % cols) * W, (i // cols) * (H + 52)
        out.paste(im, (x + (W - im.width) // 2, y))
        d.text((x + 8, y + H + 4), e["nome"][:36], fill=(232, 173, 99), font=fonte)
        d.text((x + 8, y + H + 26), e["id"][:40], fill=(150, 140, 130), font=fonte)
    out.save(saida, quality=85)
    print("folha:", saida)


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["--salvar"]:
        salvar(a[1], a[2], "--trocar" in a)
    else:
        ok = conferir()
        if "--folha" in a:
            folha(ROOT / "folha-exercicios.jpg")
        sys.exit(0 if ok else 1)
