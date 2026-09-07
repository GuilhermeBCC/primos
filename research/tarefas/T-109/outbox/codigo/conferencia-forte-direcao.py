# -*- coding: utf-8 -*-
"""
T-109 -- conferencia FORTE da reconferencia de direcao (achado 3 de RC-T-109-r2).

O que este programa existe para fechar
--------------------------------------
`verificacao-direcao-classe-i.py` termina conferindo, para os 14 alvos que nao
sao `C3`, apenas o SINAL: em que balde (so sobe / so desce / ambos) cada mutante
cai. O valor exato so e conferido para `C3`. RC-T-109-r2 achado 3 mede que isso e
mais fraco do que precisa ser: um erro de retranscricao em, por exemplo, `V5`,
que mudasse `div` e `desce` e mantivesse `sobe = 0`, cairia no MESMO balde e o
programa imprimiria RECONFERE.

Este programa faz a conferencia forte que faltava, e nao remede nada: le os DOIS
artefatos ja congelados e os compara celula a celula.

  (A) outbox/tabelas/saida-verificacao-direcao.txt, bloco [3]
      -- rota independente: lado (A) por Legendre/soma de digitos, os 17
         mutantes retranscritos a mao;
  (B) outbox/tabelas/visibilidade-por-mutante.tsv
      -- passada principal: lado (A) por construcao do inteiro, os 66 mutantes
         importados do CATALOGO congelado de T-083.

Sao 17 alvos x 2 primos x 4 grandezas (`div`, `sobe`, `desce`, `estouro`) =
136 numeros. A conferencia e de VALOR, nao de sinal.

NAO altero `verificacao-direcao-classe-i.py`: o `sha256` dele esta publicado na
secao 0 do resultado e faixa autenticada nao se reescreve depois da medicao
(papel secao 9.1). A conferencia entra como artefato proprio, com digest proprio.

Ground truth deste programa (papel secao 3): o objeto aqui e um COMPARADOR, e a
tabela conhecida que ele tem de reproduzir e a sua propria capacidade de acusar.
O bloco [1] injeta, em memoria, exatamente a perturbacao que o achado 3 descreve
e exige que o comparador a pegue. Comparador que nao acusa a discrepancia
plantada nao vale para acusar a ausencia dela.
"""

import os
import re
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
DIRECAO = os.path.join(RAIZ, "tabelas", "saida-verificacao-direcao.txt")
TSV = os.path.join(RAIZ, "tabelas", "visibilidade-por-mutante.tsv")

GRANDEZAS = ("div", "sobe", "desce", "estouro")

# a linha do bloco [3]: id, p, div, sobe, desce, estouro, id_ok
LINHA_3 = re.compile(
    r"^\s*([A-Za-z]\w*)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(sim|nao)\s*$"
)


def ler_direcao(caminho):
    """Le o bloco [3] de saida-verificacao-direcao.txt -> {(id, p): {grandeza: valor}}."""
    linhas = open(caminho, encoding="utf-8").read().replace("\r\n", "\n").split("\n")
    dentro = False
    fora = {}
    for linha in linhas:
        if linha.startswith("[3]"):
            dentro = True
            continue
        if dentro and re.match(r"^\[\d+\]", linha):
            break
        if not dentro:
            continue
        m = LINHA_3.match(linha)
        if m:
            alvo, p, div, sobe, desce, estouro, _ = m.groups()
            fora[(alvo, int(p))] = {
                "div": int(div),
                "sobe": int(sobe),
                "desce": int(desce),
                "estouro": int(estouro),
            }
    return fora


def ler_tsv(caminho):
    """Le visibilidade-por-mutante.tsv -> {(id, p): {grandeza: valor}}."""
    linhas = open(caminho, encoding="utf-8").read().replace("\r\n", "\n").split("\n")
    cab = linhas[0].split("\t")
    idx = {nome: i for i, nome in enumerate(cab)}
    fora = {}
    for linha in linhas[1:]:
        if not linha.strip():
            continue
        campos = linha.split("\t")
        chave = (campos[idx["id"]], int(campos[idx["p"]]))
        fora[chave] = {g: int(campos[idx[g]]) for g in GRANDEZAS}
    return fora


def comparar(a, b):
    """Compara as chaves de `a` contra `b`. Devolve (divergencias, n_celulas)."""
    divergencias = []
    celulas = 0
    for chave in sorted(a):
        if chave not in b:
            divergencias.append((chave, "ausente", None, None))
            continue
        for g in GRANDEZAS:
            celulas += 1
            if a[chave][g] != b[chave][g]:
                divergencias.append((chave, g, a[chave][g], b[chave][g]))
    return divergencias, celulas


def main():
    direcao = ler_direcao(DIRECAO)
    tsv = ler_tsv(TSV)

    print("T-109 -- conferencia FORTE da direcao: valor a valor, nao sinal")
    print("  (A) rota independente : tabelas/saida-verificacao-direcao.txt, bloco [3]")
    print("  (B) passada principal : tabelas/visibilidade-por-mutante.tsv")
    print()

    print("[1] GROUND TRUTH DO COMPARADOR -- ele acusa a discrepancia que existe para acusar?")
    print("    O achado 3 de RC-T-109-r2 nomeia o cenario: erro de retranscricao em `V5`")
    print("    que mude `div` e `desce` e mantenha `sobe = 0`. Um comparador de SINAL nao")
    print("    o pega. Injeto exatamente isso, em memoria, e exijo que este pegue.")
    if ("V5", 7) not in direcao:
        print("    ERRO: alvo de controle V5/p=7 ausente do bloco [3].")
        return 1
    plantado = {k: dict(v) for k, v in direcao.items()}
    antes_desce = plantado[("V5", 7)]["desce"]
    antes_div = plantado[("V5", 7)]["div"]
    plantado[("V5", 7)]["desce"] = antes_desce - 1
    plantado[("V5", 7)]["div"] = antes_div - 1
    d_plantado, _ = comparar(plantado, tsv)
    pego = any(c == ("V5", 7) for c, _, _, _ in d_plantado)
    print("    perturbacao: V5/p=7  desce %d -> %d, div %d -> %d, `sobe` intacto em %d"
          % (antes_desce, antes_desce - 1, antes_div, antes_div - 1,
             plantado[("V5", 7)]["sobe"]))
    print("    o balde de V5 NAO muda (continua `so desce`): um comparador de sinal diria RECONFERE")
    print("    este comparador acusou: %s   (%d celula(s) divergente(s))"
          % ("SIM" if pego else "NAO", len(d_plantado)))
    if not pego:
        print("    -> FALHOU o ground truth. Nenhum resultado deste programa vale.")
        return 1
    print("    -> PASSOU. O comparador tem poder sobre o caso que o achado 3 descreve.")
    print()

    print("[2] COBERTURA -- o que esta sendo comparado")
    alvos = sorted({a for a, _ in direcao})
    print("    alvos no bloco [3] : %d  (%s)" % (len(alvos), " ".join(alvos)))
    primos = sorted({p for _, p in direcao})
    print("    primos             : %s" % " ".join("p=%d" % p for p in primos))
    print("    grandezas          : %s" % ", ".join(GRANDEZAS))
    print("    linhas             : %d" % len(direcao))
    print("    celulas esperadas  : %d x %d = %d"
          % (len(direcao), len(GRANDEZAS), len(direcao) * len(GRANDEZAS)))
    faltando = [c for c in direcao if c not in tsv]
    print("    linhas de (A) sem contraparte em (B): %d" % len(faltando))
    print()

    print("[3] CONFERENCIA VALOR A VALOR")
    divergencias, celulas = comparar(direcao, tsv)
    print("    celulas comparadas : %d" % celulas)
    print("    divergencias       : %d" % len(divergencias))
    if divergencias:
        for chave, g, va, vb in divergencias:
            print("      %-4s p=%-3d %-8s (A)=%s  (B)=%s" % (chave[0], chave[1], g, va, vb))
    else:
        print("      (nenhuma)")
    print()

    print("[4] VEREDITO")
    ok = (len(divergencias) == 0 and len(faltando) == 0
          and celulas == len(direcao) * len(GRANDEZAS))
    if ok:
        print("    as %d linhas conferem no VALOR EXATO nas %d grandezas: %d numeros, zero"
              % (len(direcao), len(GRANDEZAS), celulas))
        print("    divergencia. A reconferencia de direcao passa a provar, sozinha, o valor")
        print("    de todos os 17 alvos -- nao so o balde de 14 e o valor de C3.")
        print("    ESTADO: CONFERE")
    else:
        print("    ESTADO: NAO CONFERE")
    print()
    print("FIM.")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
