"""Baixa as fontes do Google (subset latin) para public/fonts e gera src/fonts.css."""
import re
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DESTINO = RAIZ / "public" / "fonts"
DESTINO.mkdir(parents=True, exist_ok=True)

URL = (
    "https://fonts.googleapis.com/css2"
    "?family=DM+Sans:wght@100..1000"
    "&family=DM+Mono:wght@400;500"
    "&family=Fraunces:ital,wght@0,400;1,400"
    "&display=swap"
)
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122 Safari/537.36"

pedido = urllib.request.Request(URL, headers={"User-Agent": UA})
css = urllib.request.urlopen(pedido, timeout=30).read().decode("utf-8")

blocos = re.findall(r"/\*\s*(\S+)\s*\*/\s*@font-face\s*\{([^}]+)\}", css)

saida = ["/* Fontes servidas do proprio site (subset latin), geradas por scripts/fontes-locais.py */"]
baixados = 0

for subset, corpo in blocos:
    if subset != "latin":
        continue
    familia = re.search(r"font-family:\s*'([^']+)'", corpo).group(1)
    estilo = re.search(r"font-style:\s*(\w+)", corpo).group(1)
    # DM Sans vem como fonte variavel: o peso aparece como faixa ("100 1000").
    peso = re.search(r"font-weight:\s*([\d ]+);", corpo).group(1).strip()
    url = re.search(r"url\((https://[^)]+\.woff2)\)", corpo).group(1)
    faixa = re.search(r"unicode-range:\s*([^;]+);", corpo).group(1).strip()

    sufixo = "var" if " " in peso else f"{peso}{'-italic' if estilo == 'italic' else ''}"
    nome = f"{familia.lower().replace(' ', '-')}-{sufixo}.woff2"
    destino = DESTINO / nome
    if not destino.exists():
        dados = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30).read()
        destino.write_bytes(dados)
        baixados += 1

    saida.append(
        "@font-face{\n"
        f"  font-family:'{familia}';\n"
        f"  font-style:{estilo};font-weight:{peso};\n"
        "  font-display:swap;\n"
        f"  src:url('/fonts/{nome}') format('woff2');\n"
        f"  unicode-range:{faixa};\n"
        "}"
    )

(RAIZ / "src" / "fonts.css").write_text("\n".join(saida) + "\n", encoding="utf-8")
print(f"{len(blocos)} blocos no CSS do Google, {len(saida) - 1} faces latin, {baixados} arquivos baixados")
for arquivo in sorted(DESTINO.glob("*.woff2")):
    print(f"  {arquivo.name}  {arquivo.stat().st_size // 1024} KB")
