# T-109 - quantos mutantes do CATALOGO de T-083 sao INVISIVEIS a um comparador que so
# afere o predicado de suporte `v > 0`, em p = 7 e p = 11, n de 201 a 2000, todo k.
#
# Comando exato que gerou cada numero deste programa (papel agente-cientifico secao 6):
#
#   cd research/tarefas/T-109
#   python outbox/codigo/visibilidade-suporte-mutantes.py \
#       > outbox/tabelas/saida-visibilidade.txt 2>&1
#
# O programa nao aceita argumento e nao le nada fora do bundle congelado de T-109. As duas
# unicas entradas sao arquivos do bundle, ambos IMPORTADOS ou PARSEADOS e nunca transcritos:
#
#   bundle/arquivos/research/tarefas/T-083/outbox/enumeracao-mutantes.py
#       -> CATALOGO (66 mutantes), val_de_inteiro, CAP. Importado como modulo; o arquivo
#          tem guarda `if __name__ == "__main__"`, entao importa-lo NAO dispara a passada
#          de 23 min de T-083.
#   bundle/arquivos/research/tarefas/T-083/outbox/resultado.md
#       -> tabela 5.1, colunas de divergencias e de estouros, lidas por parser desta fonte
#          congelada. Sao a ancora (d) do portao de calibracao. Parsear em vez de digitar e
#          o que impede erro de transcricao em 66 x 2 x 2 = 264 celulas.
#
# Lado (A), a referencia exata: a = val_de_inteiro(math.comb(n, k), p). math.comb e caro e
# e computado UMA vez por par e compartilhado pelos dois primos (forma de
# verificacao-kummer-estendida.py, passada_principal).
#
# A ARMADILHA DO SENTINELA. As funcoes do catalogo devolvem None ao estourar CAP = 64. Em
# Python `None != a` e True e `None == 0` e False, entao um mutante que NAO TERMINA seria
# contado como divergente em todo par E como discordante de suporte em todo par com a == 0,
# sem que nada disso seja propriedade aritmetica do mutante. Por isso:
#   - `div` INCLUI os nao terminantes, porque e assim que a tabela 5.1 de T-083 define a
#     coluna que serve de ancora ("A divergencia soma resposta errada e nao-terminacao",
#     secao 5.1 do resultado de T-083). Comparar com outra definicao invalidaria a ancora;
#   - `sobe`, `desce` e `suporte_dif` sao contados SOMENTE sobre pares terminantes;
#   - `estouro` e coluna propria, e mutante com estouro > 0 cai na classe N.
#
# CLASSES publicadas (somam 66, sem sobra):
#   N - nao terminante: estouro > 0 em p = 7 ou p = 11;
#   0 - nao acusa:      terminante e div == 0 nos dois primos;
#   I - invisivel:      terminante, div > 0 em ao menos um primo, suporte_dif == 0 nos DOIS;
#   V - visivel:        terminante, div > 0, e suporte_dif > 0 em p = 7 ou em p = 11.
#
# Ambiente declarado no proprio output: versao do Python, plataforma, tempo de parede,
# segundos de CPU do processo, razao cpu/parede e estado da maquina (%CPU e memoria livre)
# amostrado no inicio e no fim (OP-440: tempo de parede de outra sessao nao e denominador
# nesta maquina, que roda tres agendas concorrentes).

import hashlib
import importlib.util
import math
import os
import platform
import re
import subprocess
import sys
import time

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ_TAREFA = os.path.dirname(os.path.dirname(AQUI))          # research/tarefas/T-109
BUNDLE = os.path.join(RAIZ_TAREFA, "bundle", "arquivos",
                      "research", "tarefas", "T-083", "outbox")
FONTE_CATALOGO = os.path.join(BUNDLE, "enumeracao-mutantes.py")
FONTE_TABELA = os.path.join(BUNDLE, "resultado.md")

PRIMOS = (7, 11)
N_LO, N_HI = 201, 2000

# Posicao de p=7 e p=11 nas cinco colunas (p=2,3,5,7,11) da tabela 5.1 de T-083.
COL_T083 = {7: 3, 11: 4}

# Controles POSITIVOS do contador de suporte, nomeados ANTES de rodar, com a razao
# aritmetica escrita (instrucoes.md, "LIMITE DO ANCORAMENTO"):
#   E2 = `if val > 0`  -> incrementa `carries` em pares onde o original nunca incrementa,
#                         logo leva a == 0 para M > 0 e MOVE o suporte;
#   E4 = `if val < p`  -> mesmo mecanismo com o ramo invertido.
# Um contador que devolve suporte_dif = 0 para TODOS os mutantes esta quebrado; estes dois
# sao o unico teste que separa isso de um achado.
CONTROLES_POSITIVOS = ("E2", "E4")
# Controle NEGATIVO: E10, suporte_dif = 0 nos dois primos (celulas (a) e (b) do portao).
CONTROLE_NEGATIVO = "E10"


def sha256_lf(caminho):
    """sha256 com CRLF normalizado para LF (papel secao 6: digest de artefato textual)."""
    with open(caminho, "rb") as fh:
        return hashlib.sha256(fh.read().replace(b"\r\n", b"\n")).hexdigest()


def importar_catalogo():
    spec = importlib.util.spec_from_file_location("t083_enumeracao", FONTE_CATALOGO)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def parsear_tabela_51(caminho):
    """Le a tabela 5.1 da copia congelada de RES-T-083.

    Formato de linha: `| id | d2,d3,d5,d7,d11 | saidas | estouros |`, com negrito markdown
    (`**...**`) em algumas celulas. Devolve {id: {"div": [5], "estouro": [5]}}.
    """
    with open(caminho, "r", encoding="utf-8") as fh:
        texto = fh.read()
    inicio = texto.index("### 5.1")
    fim = texto.index("\n## 6.", inicio)
    bloco = texto[inicio:fim]
    fora = {}
    for linha in bloco.splitlines():
        if not linha.startswith("|"):
            continue
        celulas = [c.strip() for c in linha.strip().strip("|").split("|")]
        if len(celulas) != 4:
            continue
        ident = celulas[0].replace("*", "").strip()
        if not re.fullmatch(r"[A-Z]+\d+", ident):
            continue
        div = [int(x) for x in celulas[1].replace("*", "").split(",")]
        est = [int(x) for x in celulas[3].replace("*", "").split(",")]
        if len(div) != 5 or len(est) != 5:
            raise SystemExit("tabela 5.1: linha %r nao tem 5 colunas por primo" % ident)
        fora[ident] = {"div": div, "estouro": est}
    return fora


def estado_da_maquina():
    """%CPU em uso e memoria livre, sem instrumentacao nova (papel secao 5, OP-440)."""
    ps = (
        "$c=(Get-CimInstance Win32_Processor|Measure-Object -Property LoadPercentage "
        "-Average).Average; "
        "$o=Get-CimInstance Win32_OperatingSystem; "
        "'{0};{1};{2}' -f $c,$o.FreePhysicalMemory,$o.TotalVisibleMemorySize"
    )
    try:
        saida = subprocess.run(
            ["powershell", "-NoProfile", "-NonInteractive", "-Command", ps],
            capture_output=True, text=True, timeout=90,
        )
        cpu, livre_kb, total_kb = saida.stdout.strip().split(";")
        return "CPU em uso %s%%, memoria livre %.2f GiB de %.2f GiB" % (
            cpu, int(livre_kb) / 1048576.0, int(total_kb) / 1048576.0)
    except Exception as exc:                                   # noqa: BLE001
        return "indisponivel (%s: %s)" % (type(exc).__name__, exc)


def legendre(m, p):
    """v_p(m!) por Legendre. Via independente do lado (A), que divide o inteiro exato."""
    s, q = 0, p
    while q <= m:
        s += m // q
        q *= p
    return s


def main():
    t_abs0 = time.perf_counter()
    print("=" * 78)
    print("T-109 -- visibilidade dos 66 mutantes de T-083 a um comparador de suporte")
    print("=" * 78)
    print()

    # ---------------------------------------------------------------- [0] cabecalho
    print("[0] CABECALHO -- entradas, ambiente e denominador")
    print("    Python %s" % sys.version.split()[0])
    print("    plataforma: %s" % platform.platform())
    print("    executavel: %s" % sys.executable)
    print("    catalogo importado de:")
    print("        %s" % os.path.relpath(FONTE_CATALOGO, RAIZ_TAREFA).replace("\\", "/"))
    print("        sha256 (CRLF->LF) = %s" % sha256_lf(FONTE_CATALOGO))
    print("    ancora (d) parseada de:")
    print("        %s" % os.path.relpath(FONTE_TABELA, RAIZ_TAREFA).replace("\\", "/"))
    print("        sha256 (CRLF->LF) = %s" % sha256_lf(FONTE_TABELA))

    t083 = importar_catalogo()
    CATALOGO = t083.CATALOGO
    val_de_inteiro = t083.val_de_inteiro
    CAP = t083.CAP
    NM = len(CATALOGO)
    ids = [m[0] for m in CATALOGO]
    familias = {m[0]: m[1] for m in CATALOGO}
    textos = {m[0]: m[2] for m in CATALOGO}
    fns = [m[4] for m in CATALOGO]

    pares_por_primo = sum(n + 1 for n in range(N_LO, N_HI + 1))
    print("    mutantes no CATALOGO importado: %d" % NM)
    print("    teto de iteracoes importado: CAP = %d" % CAP)
    print("    faixa: n de %d a %d, todo k de 0 a n, primos %s" % (N_LO, N_HI, list(PRIMOS)))
    print("    pares por primo = sum_(n=%d)^(%d) (n+1) = %d  [recomputado no output]"
          % (N_LO, N_HI, pares_por_primo))
    print("    comparacoes = %d pares x %d mutantes x %d primos = %d"
          % (pares_por_primo, NM, len(PRIMOS), pares_por_primo * NM * len(PRIMOS)))
    if NM != 66:
        raise SystemExit("ERRO: o catalogo importado tem %d mutantes, esperado 66" % NM)
    maq_ini = estado_da_maquina()
    print("    estado da maquina no INICIO: %s" % maq_ini)
    print()

    # ------------------------------------------------- [1] ground truth do lado (A)
    # O papel secao 3 exige que todo programa novo COMECE conferindo tabela conhecida, no
    # proprio output. As ancoras de pi(x) do papel nao se aplicam: este programa nao conta
    # primos. O que ele precisa ancorar e o lado (A), v_p(binom(n,k)), e a via independente
    # e Legendre -- que nao constroi o inteiro e nao divide por p, ao contrario do lado (A).
    print("[1] GROUND TRUTH -- lado (A) contra Legendre, via independente")
    falhas_gt = 0
    casos_gt = [(200, 100), (243, 6), (240, 10), (1000, 500), (2000, 1000),
                (2000, 1), (1729, 42), (201, 0)]
    for (n, k) in casos_gt:
        c = math.comb(n, k)
        for p in PRIMOS:
            obtido = val_de_inteiro(c, p)
            esperado = legendre(n, p) - legendre(k, p) - legendre(n - k, p)
            ok = obtido == esperado
            falhas_gt += 0 if ok else 1
            print("    v_%-2d(C(%4d,%4d)) = %2d   Legendre = %2d   %s"
                  % (p, n, k, obtido, esperado, "CONFERE" if ok else "NAO CONFERE"))
    print("    -> %d de %d celulas conferem" % (len(casos_gt) * len(PRIMOS) - falhas_gt,
                                                len(casos_gt) * len(PRIMOS)))
    if falhas_gt:
        raise SystemExit("ERRO: ground truth do lado (A) falhou; nenhum resultado vale.")
    print()

    # --------------------------------------------------------- [2] passada principal
    print("[2] PASSADA PRINCIPAL", flush=True)
    NP = len(PRIMOS)
    div = [[0] * NP for _ in range(NM)]
    sobe = [[0] * NP for _ in range(NM)]
    desce = [[0] * NP for _ in range(NM)]
    supdif = [[0] * NP for _ in range(NM)]
    estouro = [[0] * NP for _ in range(NM)]
    term = [[0] * NP for _ in range(NM)]
    primeiro_div = [[None] * NP for _ in range(NM)]
    pares_contados = [0] * NP

    t0 = time.perf_counter()
    cpu0 = time.process_time()
    marco = t0
    for n in range(N_LO, N_HI + 1):
        for k in range(n + 1):
            c = math.comb(n, k)
            for pi in range(NP):
                p = PRIMOS[pi]
                a = val_de_inteiro(c, p)
                a_zero = a == 0
                pares_contados[pi] += 1
                for mi in range(NM):
                    r = fns[mi](n, k, p)
                    if r is None:
                        estouro[mi][pi] += 1
                        div[mi][pi] += 1
                        if primeiro_div[mi][pi] is None:
                            primeiro_div[mi][pi] = (n, k, a, None)
                        continue
                    term[mi][pi] += 1
                    if r != a:
                        div[mi][pi] += 1
                        if r > a:
                            sobe[mi][pi] += 1
                        else:
                            desce[mi][pi] += 1
                        if primeiro_div[mi][pi] is None:
                            primeiro_div[mi][pi] = (n, k, a, r)
                    if a_zero != (r == 0):
                        supdif[mi][pi] += 1
        if n % 200 == 0:
            agora = time.perf_counter()
            print("    ... n = %4d  (%.1f s acumulados, +%.1f s desde o marco anterior)"
                  % (n, agora - t0, agora - marco), flush=True)
            marco = agora
    parede = time.perf_counter() - t0
    cpu = time.process_time() - cpu0
    maq_fim = estado_da_maquina()

    print("    pares efetivamente comparados, por primo:")
    for pi, p in enumerate(PRIMOS):
        confere = pares_contados[pi] == pares_por_primo
        print("        p = %-3d %d pares  (esperado %d -> %s)"
              % (p, pares_contados[pi], pares_por_primo,
                 "CONFERE" if confere else "NAO CONFERE"))
    print()

    # --------------------------------------------------- [3] portao de calibracao (valor)
    print("[3] PORTAO DE CALIBRACAO -- VALOR, pass/fail, ANTES do resultado principal")
    print("    O tempo NAO e condicao deste portao; ele e reportado a parte em [8].")
    print()
    idx = {mid: i for i, mid in enumerate(ids)}
    falhas = []

    def celula(rotulo, obtido, esperado):
        ok = obtido == esperado
        if not ok:
            falhas.append(rotulo)
        print("      %-42s obtido %-16s esperado %-16s %s"
              % (rotulo, obtido, esperado, "PASS" if ok else "FAIL"))
        return ok

    esperado_e10 = {7: (13320, 13320, 0, 0, (243, 6, 1, 2)),
                    11: (3690, 3690, 0, 0, (240, 10, 1, 2))}
    for letra, p in (("a", 7), ("b", 11)):
        pi = PRIMOS.index(p)
        mi = idx[CONTROLE_NEGATIVO]
        esp = esperado_e10[p]
        print("    (%s) %s em p = %d -- ancora INDEPENDENTE: RC-T-086-r2 recomputou estes"
              % (letra, CONTROLE_NEGATIVO, p))
        print("        numeros por terceira via, e nao releu a entrega de T-086.")
        celula("(%s) div" % letra, div[mi][pi], esp[0])
        celula("(%s) sobe" % letra, sobe[mi][pi], esp[1])
        celula("(%s) desce" % letra, desce[mi][pi], esp[2])
        celula("(%s) suporte_dif" % letra, supdif[mi][pi], esp[3])
        celula("(%s) menor par div (n,k,a,M)" % letra, primeiro_div[mi][pi], esp[4])
        print()

    print("    (c) denominador recomputado no output")
    celula("(c) pares p=7", pares_contados[0], pares_por_primo)
    celula("(c) pares p=11", pares_contados[1], pares_por_primo)
    celula("(c) sum(n+1, n=201..2000)", pares_por_primo, 1982700)
    print()

    tab = parsear_tabela_51(FONTE_TABELA)
    print("    (d) os 66 div e os 66 estouro em p=7 e p=11 contra a tabela 5.1 de RES-T-083")
    print("        FORCA DA ANCORA: execucao UNICA. RC-T-086-r2 achado 1 mede que RC-T-083")
    print("        NAO executou enumeracao-mutantes.py, logo a tabela 5.1 e uma corrida so.")
    print("        Reproduzi-la e conferencia contra si mesma de outra sessao, NAO segunda")
    print("        via independente. Nao leia o placar abaixo como validacao independente.")
    faltando = [mid for mid in ids if mid not in tab]
    if faltando:
        raise SystemExit("ERRO: tabela 5.1 nao traz %s" % faltando)
    d_ok = d_tot = 0
    d_falhas = []
    for mid in ids:
        mi = idx[mid]
        for pi, p in enumerate(PRIMOS):
            col = COL_T083[p]
            for nome, obtido in (("div", div[mi][pi]), ("estouro", estouro[mi][pi])):
                esperado = tab[mid][nome][col]
                d_tot += 1
                if obtido == esperado:
                    d_ok += 1
                else:
                    d_falhas.append((mid, p, nome, obtido, esperado))
    print("        placar: %d de %d celulas conferem" % (d_ok, d_tot))
    for (mid, p, nome, obtido, esperado) in d_falhas:
        print("        FAIL %s p=%d %s: obtido %d, esperado %d"
              % (mid, p, nome, obtido, esperado))
    if d_falhas:
        falhas.append("(d) %d celulas divergem" % len(d_falhas))
    print()

    if falhas:
        print("    PORTAO DE CALIBRACAO: FAIL -- %s" % "; ".join(falhas))
        print("    Nenhum numero da passada principal vale. Parando antes do resultado.")
        raise SystemExit(1)
    print("    PORTAO DE CALIBRACAO: PASS em todas as celulas (a), (b), (c) e (d).")
    print()

    # -------------------------- [4] portao proprio do contador de suporte (grandeza nova)
    print("[4] PORTAO PROPRIO DO CONTADOR DE SUPORTE -- grandeza NOVA (OP-447)")
    print("    div e estouro sao grandezas ANTIGAS, publicadas por T-083. suporte_dif e")
    print("    NOVA: nenhuma tarefa desta linha a mediu para o catalogo inteiro. Reproduzir")
    print("    os 66 div NAO valida o contador de suporte -- existe perturbacao que troca")
    print("    QUAIS pares divergem preservando QUANTOS, movendo suporte_dif e deixando div")
    print("    fixo. Por isso o contador tem portao proprio, com os dois sinais.")
    print()
    print("    controle NEGATIVO: %s -- suporte_dif deve ser 0 nos dois primos"
          % CONTROLE_NEGATIVO)
    mi = idx[CONTROLE_NEGATIVO]
    neg_ok = True
    for pi, p in enumerate(PRIMOS):
        ok = supdif[mi][pi] == 0
        neg_ok = neg_ok and ok
        print("        p = %-3d suporte_dif = %d  %s"
              % (p, supdif[mi][pi], "PASS" if ok else "FAIL"))
    print()
    print("    controle POSITIVO: %s -- nomeados ANTES de rodar. Mecanismo: ambos mudam o"
          % ", ".join(CONTROLES_POSITIVOS))
    print("    ramo que incrementa `carries` em pares onde o original nao incrementa")
    print("    nenhuma vez, logo levam a == 0 a M > 0 e OBRIGAM o suporte a se mover.")
    print("    A TAXA vai reportada porque 'acusa e nao e constante' nao basta (OP-284):")
    print("    um controle que dispara em 100% dos pares prova pouco.")
    pos_ok = True
    for mid in CONTROLES_POSITIVOS:
        mi = idx[mid]
        for pi, p in enumerate(PRIMOS):
            t = term[mi][pi]
            s = supdif[mi][pi]
            ok = s > 0
            pos_ok = pos_ok and ok
            print("        %-4s p = %-3d suporte_dif = %8d de %d terminantes = %.6f  %s"
                  % (mid, p, s, t, (s / t if t else float("nan")),
                     "PASS" if ok else "FAIL"))
    if not (neg_ok and pos_ok):
        print("    PORTAO DO CONTADOR DE SUPORTE: FAIL. O contador nao esta demonstrado.")
        raise SystemExit(1)
    print("    PORTAO DO CONTADOR DE SUPORTE: PASS nos dois sinais.")
    print()

    # ------------------------------------------------ [5] tabela por mutante e por primo
    print("[5] TABELA POR MUTANTE E POR PRIMO -- as classes sao recomputaveis daqui")
    print()
    cab = ("%-5s %-7s %-3s %10s %10s %10s %10s %12s %9s"
           % ("id", "familia", "p", "pares", "div", "sobe", "desce", "suporte_dif",
              "estouro"))
    print("    " + cab)
    print("    " + "-" * len(cab))
    linhas_tsv = ["id\tfamilia\tedicao\tp\tpares\tdiv\tsobe\tdesce\tsuporte_dif\testouro"]
    for mid in ids:
        mi = idx[mid]
        for pi, p in enumerate(PRIMOS):
            print("    %-5s %-7s %-3d %10d %10d %10d %10d %12d %9d"
                  % (mid, familias[mid], p, pares_contados[pi], div[mi][pi],
                     sobe[mi][pi], desce[mi][pi], supdif[mi][pi], estouro[mi][pi]))
            linhas_tsv.append("%s\t%s\t%s\t%d\t%d\t%d\t%d\t%d\t%d\t%d"
                              % (mid, familias[mid], textos[mid], p, pares_contados[pi],
                                 div[mi][pi], sobe[mi][pi], desce[mi][pi],
                                 supdif[mi][pi], estouro[mi][pi]))
    print()

    classes = {"N": [], "0": [], "I": [], "V": []}
    for mid in ids:
        mi = idx[mid]
        if any(estouro[mi][pi] > 0 for pi in range(NP)):
            classes["N"].append(mid)
        elif all(div[mi][pi] == 0 for pi in range(NP)):
            classes["0"].append(mid)
        elif any(supdif[mi][pi] > 0 for pi in range(NP)):
            classes["V"].append(mid)
        else:
            classes["I"].append(mid)

    print("[6] CONTAGEM POR CLASSE")
    rot = {"N": "NAO TERMINANTE (estouro > 0 em p=7 ou p=11)",
           "0": "NAO ACUSA      (terminante, div == 0 nos dois primos)",
           "I": "INVISIVEL      (terminante, div > 0, suporte_dif == 0 nos DOIS)",
           "V": "VISIVEL        (terminante, div > 0, suporte_dif > 0 em algum)"}
    soma = 0
    for c in ("N", "0", "I", "V"):
        soma += len(classes[c])
        print("    classe %s  %-56s  %2d" % (c, rot[c], len(classes[c])))
        print("              %s" % (", ".join(classes[c]) if classes[c] else "(vazia)"))
    print("    soma = %d (esperado %d -> %s)"
          % (soma, NM, "CONFERE" if soma == NM else "NAO CONFERE"))
    print()

    # --------------------------------------- [7] as duas leituras do criterio de morte
    classe_I = classes["I"]
    classe_I_sem_e10 = [m for m in classe_I if m != "E10"]
    print("[7] AS DUAS LEITURAS DO CRITERIO DE MORTE, LADO A LADO, PRE-REGISTRADAS")
    print("    |classe I|         = %d  -> %s"
          % (len(classe_I), ", ".join(classe_I) if classe_I else "(vazia)"))
    print("    |classe I sem E10| = %d  -> %s"
          % (len(classe_I_sem_e10),
             ", ".join(classe_I_sem_e10) if classe_I_sem_e10 else "(vazia)"))
    print()
    print("    Leitura A (LITERAL): o 'todo' quantifica sobre TODOS os divergentes, E10")
    print("      inclusive. E10 diverge e nao discorda de v > 0, logo o antecedente e falso")
    print("      e o criterio NAO dispara -- e nao podia disparar, antes de a tarefa comecar.")
    print("      veredito sob A: NAO DISPARA (antecedente falso por E10)")
    print("    Leitura B (CONSEQUENTE): o 'todo' quantifica sobre os divergentes EXCETO E10,")
    print("      unica leitura sob a qual a oracao 'nesse caso E10 e caso isolado' faz")
    print("      sentido. Dispara se e somente se a classe I tiver E10 como unico membro.")
    print("      veredito sob B: %s"
          % ("DISPARA (classe I sem E10 e vazia; E10 e caso isolado)"
             if not classe_I_sem_e10 else
             "NAO DISPARA (classe I sem E10 tem %d membro(s))" % len(classe_I_sem_e10)))
    print()

    # ------------------------------------------------- [8] custo, fora do portao
    print("[8] CUSTO -- numero informativo, FORA do portao de calibracao")
    print("    tempo de parede da passada principal: %.1f s" % parede)
    print("    segundos de CPU do processo:          %.1f s" % cpu)
    print("    razao cpu_somada / parede:            %.4f" % (cpu / parede))
    print("      (processo de thread unica; razao bem abaixo de 1 e sinal de maquina")
    print("       disputada, nao de codigo lento -- OP-440)")
    print("    estado da maquina no INICIO: %s" % maq_ini)
    print("    estado da maquina no FIM:    %s" % maq_fim)
    print("    TETO declarado na montagem: 2/5 de 1379,5 s = 552 s, e TETO e nao estimativa")
    print("      central -- os tres primos descartados contem os estouros mais caros.")
    print("    LIMITE DE PARADA (papel secao 5): acima de 1379,5 s, procurar erro de")
    print("      implementacao antes de documentar.")
    print("    -> %s" % ("ACIMA do limite de parada de 1379,5 s: INVESTIGAR"
                         if parede > 1379.5 else
                         "dentro do limite de parada de 1379,5 s"))
    print("    tempo total do programa (inclui [1] e o parser): %.1f s"
          % (time.perf_counter() - t_abs0))
    print()

    caminho_tsv = os.path.join(RAIZ_TAREFA, "outbox", "tabelas",
                               "visibilidade-por-mutante.tsv")
    with open(caminho_tsv, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(linhas_tsv) + "\n")
    print("    tabela por mutante gravada em outbox/tabelas/visibilidade-por-mutante.tsv")
    print("    sha256 (CRLF->LF) = %s" % sha256_lf(caminho_tsv))
    print()
    print("FIM.")


if __name__ == "__main__":
    main()
