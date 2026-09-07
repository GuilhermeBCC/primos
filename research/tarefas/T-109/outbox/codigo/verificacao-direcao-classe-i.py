# T-109 - reconferencia INDEPENDENTE da DIRECAO da divergencia (sobe/desce) dos 15 mutantes
# da classe I. Escrito na reentrega apos devolucao formal de agente-1 (evento 000017).
#
# Comando exato:
#
#   cd research/tarefas/T-109
#   python outbox/codigo/verificacao-direcao-classe-i.py \
#       > outbox/tabelas/saida-verificacao-direcao.txt 2>&1
#
# POR QUE ESTE PROGRAMA EXISTE. A devolucao formal mediu um defeito real no texto entregue:
# `verificacao-independente-classe-i.py` publica a matriz 2x2 do suporte e `div`, e NAO
# computa `sobe` nem `desce` em lugar nenhum -- a unica ocorrencia dos dois termos naquele
# arquivo esta num comentario (linha 14). Reconferido por mim antes de editar, com
# grep -n sobre o arquivo: unico hit, linha 14, dentro de comentario. E o cabecalho de [3]
# em outbox/tabelas/saida-verificacao-independente.txt:33 declara as colunas
# '(a=0,M=0) (a=0,M>0) (a>0,M=0) (a>0,M>0) | fora_da_diagonal | div', sem sobe/desce.
#
# A anomalia da secao 5 do resultado tem DUAS metades:
#   (i)  os 15 tem suporte_dif = 0 -- ja reconferido por rota independente;
#   (ii) 12 dos 15 NAO sao estritamente unilaterais (11 so descem, C3 nos dois sentidos)
#        -- e esta metade e sobre a DIRECAO, que so a passada principal tinha medido.
# A identidade sobe + desce = div prende a SOMA, nunca a divisao entre as duas parcelas:
# um bug que trocasse os dois lados manteria `div` intacto. Logo (ii) nao estava
# reconferida, e a frase "a anomalia e fenomeno medido, nao artefato do contador" afirmava
# mais do que o artefato citado sustentava. Este programa mede (ii).
#
# O QUE E INDEPENDENTE AQUI, e o que nao e:
#
#   - o lado (A) NAO usa math.comb e NAO divide o inteiro por p. Usa Legendre por soma de
#     digitos, v_p(C(n,k)) = (s_p(k) + s_p(n-k) - s_p(n)) / (p - 1). Rota aritmetica
#     distinta da `val_de_inteiro` da passada principal;
#   - os 15 mutantes sao RETRANSCRITOS a mao a partir da coluna `edicao` da tabela por
#     mutante, e NAO importados de enumeracao-mutantes.py;
#   - `sobe` e `desce` sao contados aqui, sobre pares TERMINANTES, com a mesma definicao
#     declarada na passada principal: sobe = (r > a), desce = (r < a);
#   - o que NAO e independente: a faixa, os primos e a lista dos 15, que vem da passada
#     principal. Isto e reconferencia da MEDICAO, nao da escolha do objeto.
#
# CAP: mesmo teto 64 de T-083. Nenhum dos 15 e da classe N; se algum estourar, o programa
# reclama.

import sys
import time

PRIMOS = (7, 11)
N_LO, N_HI = 201, 2000
CAP = 64


def s_p(m, p):
    """Soma dos digitos de m na base p."""
    s = 0
    while m:
        s += m % p
        m //= p
    return s


def val_por_legendre(n, k, p):
    """v_p(C(n,k)) = (s_p(k) + s_p(n-k) - s_p(n)) / (p-1). Nao constroi o inteiro."""
    return (s_p(k, p) + s_p(n - k, p) - s_p(n, p)) // (p - 1)


def _laco(n, k, p, f_val, f_thr, f_carry_sim, f_carry_nao):
    x, y = k, n - k
    carries = carry = it = 0
    while x > 0 or y > 0 or carry > 0:
        it += 1
        if it > CAP:
            return None
        rx, ry = x % p, y % p
        val = f_val(rx, ry, carry, p)
        if f_thr(val, p, rx, ry, carry):
            carries += 1
            carry = f_carry_sim(val, p)
        else:
            carry = f_carry_nao(val, p)
        x //= p
        y //= p
    return carries


VAL0 = lambda rx, ry, c, p: rx + ry + c                    # noqa: E731
THR0 = lambda v, p, rx, ry, c: v >= p                      # noqa: E731
CSIM0 = lambda v, p: v // p                                # noqa: E731
CNAO0 = lambda v, p: 0                                     # noqa: E731

MUTANTES = {
    "V1":  ("val = rx + ry",
            lambda rx, ry, c, p: rx + ry, THR0, CSIM0, CNAO0),
    "V5":  ("val = rx + ry - carry",
            lambda rx, ry, c, p: rx + ry - c, THR0, CSIM0, CNAO0),
    "E6":  ("val = rx + ry + 2*carry",
            lambda rx, ry, c, p: rx + ry + 2 * c, THR0, CSIM0, CNAO0),
    "T10": ("if val >= p and val < 2*p - 1",
            VAL0, lambda v, p, rx, ry, c: p <= v < 2 * p - 1, CSIM0, CNAO0),
    "T11": ("if val >= p and rx > 0",
            VAL0, lambda v, p, rx, ry, c: v >= p and rx > 0, CSIM0, CNAO0),
    "T12": ("if val >= p and carry == 0",
            VAL0, lambda v, p, rx, ry, c: v >= p and c == 0, CSIM0, CNAO0),
    "E3":  ("if rx + ry >= p",
            VAL0, lambda v, p, rx, ry, c: rx + ry >= p, CSIM0, CNAO0),
    "C2":  ("carry = 0",
            VAL0, THR0, lambda v, p: 0, CNAO0),
    "C3":  ("carry = val % p",
            VAL0, THR0, lambda v, p: v % p, CNAO0),
    "C4":  ("carry = val // p + 1",
            VAL0, THR0, lambda v, p: v // p + 1, CNAO0),
    "C9":  ("carry = val // p if val < 2*p-1 else 0",
            VAL0, THR0, lambda v, p: v // p if v < 2 * p - 1 else 0, CNAO0),
    "C10": ("carry = 1 - val // p",
            VAL0, THR0, lambda v, p: 1 - v // p, CNAO0),
    "E9":  ("carry = val // (p + 1)",
            VAL0, THR0, lambda v, p: v // (p + 1), CNAO0),
    "E10": ("carry = val // (p - 1)",
            VAL0, THR0, lambda v, p: v // (p - 1), CNAO0),
    "E11": ("carry = val % 2",
            VAL0, THR0, lambda v, p: v % 2, CNAO0),
}

# CONTROLES DE DIRECAO, retranscritos. O controle positivo aqui tem de obrigar o contador
# `sobe` a se mexer: se `sobe` estivesse morto, "11 so descem" nao distinguiria fenomeno de
# contador quebrado, exatamente como "tudo na diagonal" nao distinguia no programa anterior.
#   - E2 ("if val > 0") conta carry onde nao ha, e superestima;
#   - E4 ("if val < p") inverte o gatilho, e superestima.
# O outro lado ja e aferido dentro da propria classe medida: C4 soma 1 ao carry (sobe) e C2
# zera o carry (desce), e os dois estao entre os 15.
CONTROLES = {
    "E2": ("if val > 0",
           VAL0, lambda v, p, rx, ry, c: v > 0, CSIM0, CNAO0),
    "E4": ("if val < p",
           VAL0, lambda v, p, rx, ry, c: v < p, CSIM0, CNAO0),
}

# Particao de direcao publicada na secao 5 do resultado, medida pela passada principal.
# Este programa a RECONFERE; nao a assume em ponto nenhum do calculo.
ESPERADO_SO_SOBE = {"C4", "E6", "E10"}
ESPERADO_SO_DESCE = {"V1", "V5", "T10", "T11", "T12", "C2", "C9", "C10", "E3", "E9", "E11"}
ESPERADO_AMBOS = {"C3"}
# Valores nominais de C3 publicados na secao 5, para conferencia numerica exata.
C3_ESPERADO = {7: (402318, 59535), 11: (311731, 25619)}


def main():
    print("=" * 78)
    print("T-109 -- reconferencia independente da DIRECAO (sobe/desce) dos 15 da classe I")
    print("=" * 78)
    print("Python %s" % sys.version.split()[0])
    print("lado (A) por Legendre/soma de digitos, SEM math.comb e SEM divisao repetida")
    print("mutantes RETRANSCRITOS a mao, NAO importados de enumeracao-mutantes.py")
    print("sobe = (r > a), desce = (r < a), contados so sobre pares TERMINANTES")
    print("faixa n de %d a %d, todo k, primos %s, CAP = %d"
          % (N_LO, N_HI, list(PRIMOS), CAP))
    print()

    print("[1] GROUND TRUTH -- Legendre/digitos contra math.comb + divisao repetida")
    import math
    falhas = 0
    for (n, k) in [(200, 100), (243, 6), (240, 10), (1000, 500), (2000, 1000), (1729, 42)]:
        c = math.comb(n, k)
        for p in PRIMOS:
            v = c
            e = 0
            while v % p == 0:
                v //= p
                e += 1
            g = val_por_legendre(n, k, p)
            ok = g == e
            falhas += 0 if ok else 1
            print("    v_%-2d(C(%4d,%4d)): Legendre %2d, divisao %2d  %s"
                  % (p, n, k, g, e, "CONFERE" if ok else "NAO CONFERE"))
    if falhas:
        raise SystemExit("ERRO: as duas rotas do lado (A) divergem; nada abaixo vale.")
    print("    -> as duas rotas concordam")
    print()

    alvos = list(MUTANTES.items()) + list(CONTROLES.items())
    nomes = [m for m, _ in alvos]
    fns = [(v[1], v[2], v[3], v[4]) for _, v in alvos]
    NA, NP = len(alvos), len(PRIMOS)

    div = [[0] * NP for _ in range(NA)]
    sobe = [[0] * NP for _ in range(NA)]
    desce = [[0] * NP for _ in range(NA)]
    est = [[0] * NP for _ in range(NA)]
    term = [[0] * NP for _ in range(NA)]
    pares = [0] * NP

    print("[2] PASSADA -- %d alvos x %d primos" % (NA, NP), flush=True)
    t0 = time.perf_counter()
    for n in range(N_LO, N_HI + 1):
        for k in range(n + 1):
            for pi in range(NP):
                p = PRIMOS[pi]
                a = val_por_legendre(n, k, p)
                pares[pi] += 1
                for ai in range(NA):
                    fv, ft, fs, fc = fns[ai]
                    r = _laco(n, k, p, fv, ft, fs, fc)
                    if r is None:
                        est[ai][pi] += 1
                        div[ai][pi] += 1
                        continue
                    term[ai][pi] += 1
                    if r != a:
                        div[ai][pi] += 1
                        if r > a:
                            sobe[ai][pi] += 1
                        else:
                            desce[ai][pi] += 1
        if n % 400 == 0:
            print("    ... n = %4d  (%.1f s)" % (n, time.perf_counter() - t0), flush=True)
    parede = time.perf_counter() - t0
    print("    tempo de parede: %.1f s" % parede)
    print("    pares por primo: %d" % pares[0])
    print()

    print("[3] DIRECAO DA DIVERGENCIA, por alvo e por primo")
    print("    sobe = pares em que o mutante SUPERESTIMA (r > a)")
    print("    desce = pares em que o mutante SUBESTIMA  (r < a)")
    print("    a identidade sobe + desce + estouro = div e conferida linha a linha")
    print()
    cab = "    %-5s %-3s %11s %11s %11s %11s %8s" % (
        "id", "p", "div", "sobe", "desce", "estouro", "id_ok")
    print(cab)
    print("    " + "-" * (len(cab) - 4))
    id_falhas = 0
    for ai, nome in enumerate(nomes):
        for pi, p in enumerate(PRIMOS):
            s, d, dv, e = sobe[ai][pi], desce[ai][pi], div[ai][pi], est[ai][pi]
            ok = (s + d + e) == dv
            id_falhas += 0 if ok else 1
            print("    %-5s %-3d %11d %11d %11d %11d %8s"
                  % (nome, p, dv, s, d, e, "sim" if ok else "NAO"))
    print()
    if id_falhas:
        raise SystemExit("ERRO: sobe + desce + estouro != div em %d linhas." % id_falhas)
    print("    -> identidade sobe + desce + estouro = div: confere nas %d linhas"
          % (NA * NP))
    print()

    print("[4] CONTROLES DE DIRECAO -- o contador `sobe` esta vivo?")
    ctrl_ok = True
    for nome in CONTROLES:
        ai = nomes.index(nome)
        for pi, p in enumerate(PRIMOS):
            v = sobe[ai][pi]
            if v <= 0:
                ctrl_ok = False
            print("    %-3s p=%-3d sobe = %-9d %s"
                  % (nome, p, v, "(>0, contador vivo)" if v > 0 else "(ZERO -- suspeito)"))
    for nome in ("C4", "C2"):
        ai = nomes.index(nome)
        for pi, p in enumerate(PRIMOS):
            print("    %-3s p=%-3d sobe = %-9d desce = %d"
                  % (nome, p, sobe[ai][pi], desce[ai][pi]))
    print("    -> os dois contadores se mexem: %s"
          % ("SIM" if ctrl_ok else "NAO -- nao interprete a particao abaixo"))
    print()

    print("[5] PARTICAO DE DIRECAO DOS 15 -- reconferida contra a secao 5 do resultado")
    so_sobe, so_desce, ambos, nenhum = set(), set(), set(), set()
    for nome in MUTANTES:
        ai = nomes.index(nome)
        s = sum(sobe[ai][pi] for pi in range(NP))
        d = sum(desce[ai][pi] for pi in range(NP))
        if s > 0 and d == 0:
            so_sobe.add(nome)
        elif d > 0 and s == 0:
            so_desce.add(nome)
        elif s > 0 and d > 0:
            ambos.add(nome)
        else:
            nenhum.add(nome)
    print("    so sobe  (%2d): %s" % (len(so_sobe), " ".join(sorted(so_sobe))))
    print("    so desce (%2d): %s" % (len(so_desce), " ".join(sorted(so_desce))))
    print("    ambos    (%2d): %s" % (len(ambos), " ".join(sorted(ambos))))
    print("    nenhum   (%2d): %s" % (len(nenhum), " ".join(sorted(nenhum)) or "-"))
    print()
    bate = (so_sobe == ESPERADO_SO_SOBE and so_desce == ESPERADO_SO_DESCE
            and ambos == ESPERADO_AMBOS and not nenhum)
    print("    particao publicada na secao 5 (3 / 11 / 1): %s"
          % ("RECONFERE por rota independente" if bate else "DIVERGE -- ver acima"))
    ai_c3 = nomes.index("C3")
    c3_ok = True
    for pi, p in enumerate(PRIMOS):
        esp = C3_ESPERADO[p]
        got = (sobe[ai_c3][pi], desce[ai_c3][pi])
        if got != esp:
            c3_ok = False
        print("    C3 p=%-3d sobe/desce medido %s, publicado %s  %s"
              % (p, got, esp, "CONFERE" if got == esp else "NAO CONFERE"))
    print()

    print("[6] VEREDITO")
    est_tot = sum(sum(l) for l in est)
    print("    estouros do teto entre os %d alvos: %d (esperado 0)" % (NA, est_tot))
    if bate and c3_ok and ctrl_ok and est_tot == 0:
        print()
        print("    -> a DIRECAO tambem reconfere por rota independente. 12 dos 15 nao sao")
        print("       estritamente unilaterais tambem sob Legendre e sob os mutantes")
        print("       retranscritos a mao. Somada a reconferencia de suporte_dif e div em")
        print("       saida-verificacao-independente.txt, as DUAS metades da anomalia da")
        print("       secao 5 estao medidas por rota independente.")
    else:
        print()
        print("    -> RECONFERENCIA DA DIRECAO FALHOU. Nao interprete a anomalia.")
        raise SystemExit(1)
    print()
    print("FIM.")


if __name__ == "__main__":
    main()
