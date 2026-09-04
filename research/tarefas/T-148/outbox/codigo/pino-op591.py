# -*- coding: utf-8 -*-
# research-meta
# id: research.tarefas.T-148.pino-op591
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
"""
T-148: `OP-591` publica `sha256` (16 primeiros digitos) dos dois geradores, como pino de
reproducao. Este programa recalcula o digest a partir dos bytes CONGELADOS no bundle (extraidos
do ANEXO A para `outbox/codigo/`) e testa se algum modo de serializacao razoavel reproduz os
valores publicados.

Um pino que nao reproduz nao autentica nada — quem for repetir a medicao nao consegue confirmar
que esta rodando o mesmo programa.
"""
import hashlib, os

DECL = {
    "espectro-squarefree-gamma-meio.py": "dd93150e60c09ac0",
    "espectro-k-livre-gamma-sobre-k.py": "aa90d070883d600a",
}
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)))


def h(b):
    return hashlib.sha256(b).hexdigest()


print("PINOS DECLARADOS EM OP-591 (secao 'Custo estimado') CONTRA OS BYTES DO BUNDLE\n")
for nome, pino in DECL.items():
    raw = open(os.path.join(BASE, nome), "rb").read()
    lf = raw.replace(b"\r\n", b"\n")
    formas = {
        "bytes do bundle (LF)":            raw,
        "CRLF":                            lf.replace(b"\n", b"\r\n"),
        "sem quebra de linha final":       lf.rstrip(b"\n"),
        "com quebra de linha extra":       lf + b"\n",
        "com BOM UTF-8":                   b"\xef\xbb\xbf" + lf,
        "CRLF + BOM":                      b"\xef\xbb\xbf" + lf.replace(b"\n", b"\r\n"),
        "UTF-16LE com BOM":                lf.decode("utf-8").encode("utf-16-le"),
    }
    print("  %s" % nome)
    print("    declarado em OP-591 : %s..." % pino)
    achou = False
    for rot, b in formas.items():
        d = h(b)
        bate = d.startswith(pino)
        achou = achou or bate
        print("    %-28s %s...  %d bytes  %s" % (rot, d[:16], len(b), "<== BATE" if bate else ""))
    print("    VEREDITO: %s\n" % ("pino reproduz" if achou else "PINO NAO REPRODUZ em nenhuma das %d formas testadas" % len(formas)))
