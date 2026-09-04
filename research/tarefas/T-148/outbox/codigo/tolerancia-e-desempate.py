# -*- coding: utf-8 -*-
# research-meta
# id: research.tarefas.T-148.tolerancia-e-desempate
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
"""
T-148, ataque 2: quanto do placar e SEPARACAO e quanto e DESEMPATE.

A regra do gerador nao e "gamma/j casa com o pico". E "entre os j cujo alvo mais proximo esta a
menos de 0,15 largura, vence o de menor |erro|". Sao coisas diferentes sempre que dois alvos de
divisores distintos caem dentro da tolerancia do MESMO pico — e a montagem ja mediu 7 pares de
alvos colidentes nessa escala.

O criterio de morte 1 de OP-591 diz, literalmente: falha "se `gamma/2` casar com 1 ou mais dos 8
maiores picos em `k=3`". A palavra "casar" tem duas leituras, e este programa mede as duas:

  LEITURA A (a do codigo)   — casa com o divisor de MENOR |erro| dentro da tolerancia
  LEITURA B (a do texto)    — casa com QUALQUER divisor cujo alvo esteja dentro da tolerancia

Se as duas leituras derem placares diferentes para `gamma/2` em `k=3`, o criterio de morte 1 nao
esta bem definido, e isso tem de ser dito em vez de resolvido no sentido que salva a tese.

Entradas: os 8 maiores picos que `espectro-k-livre-gamma-sobre-k.py` imprimiu em N=1e9, lidos de
`outbox/tabelas/saida-k-livre-N1e9.txt` (4 casas decimais, como o gerador imprime; a incerteza de
arredondamento e +-0.00011 largura de lobulo e nao muda nenhuma conclusao abaixo).
"""
import numpy as np

GAMMA = np.array([14.134725142,21.022039639,25.010857580,30.424876126,32.935061588,
                  37.586178159,40.918719012,43.327073281,48.005150881,49.773832478,
                  52.970321478,56.446247697,59.347044003,60.831778525,65.112544048,
                  67.079810529,69.546401711,72.067157674,75.704690699,77.144840069])
LARG = 2*np.pi/(np.log(10**9) - np.log(10**3))

PICOS = {
    2: [7.0706, 10.5100, 12.4997, 15.2497, 16.4578, 18.7957, 26.4845, 28.2184],
    3: [4.7114, 7.0066, 8.3497, 10.0907, 11.0358, 16.3796, 17.6729, 27.9768],
    4: [5.2656, 6.2036, 7.8807, 9.4085, 10.3821, 12.1444, 16.6141, 27.8418],
}


def erros(f):
    """erro do alvo mais proximo, em larguras de lobulo, por divisor."""
    return {j: (f - (GAMMA/j)[int(np.argmin(np.abs(GAMMA/j - f)))])/LARG for j in (2, 3, 4)}


def placar_A(picos, tol):
    ac = {2: 0, 3: 0, 4: 0}
    for f in picos:
        e = erros(f)
        dentro = {j: v for j, v in e.items() if abs(v) < tol}
        if dentro:
            ac[min(dentro, key=lambda j: abs(dentro[j]))] += 1
    return ac


def placar_B(picos, tol):
    ac = {2: 0, 3: 0, 4: 0}
    for f in picos:
        for j, v in erros(f).items():
            if abs(v) < tol:
                ac[j] += 1
    return ac


print("largura de lobulo = %.6f ; tolerancia do gerador = 0.15 largura = %.6f\n" % (LARG, 0.15*LARG))

print("=== QUAIS ACERTOS SAO DECIDIDOS POR DESEMPATE (tolerancia 0.15) ===")
for k in (2, 3, 4):
    print("\nk = %d" % k)
    for f in PICOS[k]:
        e = erros(f)
        dentro = sorted((abs(v), j, v) for j, v in e.items() if abs(v) < 0.15)
        if not dentro:
            print("    f=%8.4f   nenhum divisor dentro da tolerancia" % f)
        elif len(dentro) == 1:
            print("    f=%8.4f   EXCLUSIVO  -> /%d (erro %+.3f)" % (f, dentro[0][1], dentro[0][2]))
        else:
            desc = "  ".join("/%d:%+.3f" % (j, v) for _, j, v in dentro)
            print("    f=%8.4f   DESEMPATE  -> /%d vence sobre %s   [%s]"
                  % (f, dentro[0][1], ", ".join("/%d" % j for _, j, _ in dentro[1:]), desc))

print("\n\n=== PLACAR CONTRA A TOLERANCIA, NAS DUAS LEITURAS ===")
print("  (A = 'melhor divisor dentro da tolerancia', o que o codigo faz)")
print("  (B = 'qualquer divisor dentro da tolerancia', o que o texto do criterio de morte diz)\n")
print("  tol  |        k=2  A(/2 /3 /4)  B(/2 /3 /4) |        k=3  A(/2 /3 /4)  B(/2 /3 /4) |        k=4  A(/2 /3 /4)  B(/2 /3 /4)")
for tol in (0.05, 0.08, 0.10, 0.12, 0.13, 0.14, 0.15, 0.18, 0.20, 0.25, 0.30, 0.40, 0.50):
    linha = "  %.2f |" % tol
    for k in (2, 3, 4):
        a, b = placar_A(PICOS[k], tol), placar_B(PICOS[k], tol)
        linha += "             %d  %d  %d       %d  %d  %d |" % (a[2], a[3], a[4], b[2], b[3], b[4])
    print(linha)

print("\n\n=== CRITERIO DE MORTE 1, ITEM POR ITEM, NA TOLERANCIA DECLARADA (0.15) ===")
a3, b3 = placar_A(PICOS[3], 0.15), placar_B(PICOS[3], 0.15)
print("  'gamma/2 casar com 1 ou mais dos 8 maiores picos em k=3'")
print("     leitura A (codigo):  gamma/2 -> %d   => criterio %s" % (a3[2], "NAO dispara" if a3[2] < 1 else "DISPARA"))
print("     leitura B (texto) :  gamma/2 -> %d   => criterio %s" % (b3[2], "NAO dispara" if b3[2] < 1 else "DISPARA"))
print("  'gamma/3 casar com menos de 4'")
print("     leitura A: gamma/3 -> %d   => criterio %s" % (a3[3], "NAO dispara" if a3[3] >= 4 else "DISPARA"))
print("     leitura B: gamma/3 -> %d   => criterio %s" % (b3[3], "NAO dispara" if b3[3] >= 4 else "DISPARA"))

print("\n=== CRITERIO DE MORTE 2, NA TOLERANCIA DECLARADA (0.15) ===")
a2, b2 = placar_A(PICOS[2], 0.15), placar_B(PICOS[2], 0.15)
print("  'menos de 7 dos 8 maiores picos casarem com gamma_n/2 em k=2'")
print("     leitura A: gamma/2 -> %d   => criterio %s" % (a2[2], "NAO dispara" if a2[2] >= 7 else "DISPARA"))
print("     leitura B: gamma/2 -> %d   => criterio %s" % (b2[2], "NAO dispara" if b2[2] >= 7 else "DISPARA"))

print("\n=== O PICO APERTADO DE k=3 ===")
f = 7.0066
e = erros(f)
print("  f = %.4f" % f)
for j in (2, 3, 4):
    alvo = (GAMMA/j)[int(np.argmin(np.abs(GAMMA/j - f)))]
    print("    alvo /%d mais proximo = %8.4f   erro = %+.4f  (%+.4f largura)  %s"
          % (j, alvo, f-alvo, e[j], "DENTRO da tolerancia 0.15" if abs(e[j]) < 0.15 else "fora"))
print("  distancia entre os dois alvos: |gamma_1/2 - gamma_2/3| = %.4f = %.4f largura"
      % (abs(GAMMA[0]/2 - GAMMA[1]/3), abs(GAMMA[0]/2 - GAMMA[1]/3)/LARG))
print("  => os dois alvos estao mais perto UM DO OUTRO (%.3f larg) do que a tolerancia (0.150 larg)."
      % (abs(GAMMA[0]/2 - GAMMA[1]/3)/LARG))
