---
id: bundle:1a819cf1-6130-4112-94ad-81e1546e9971:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:1a819cf1-6130-4112-94ad-81e1546e9971
---

# Contexto — T-062

## research/revisoes/RC-T-062-o-acordo-de-60-903-pares-reproduz-e-sobrevive-ao-gate-de-tau.md

---
id: RC-T-062
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-062
severidade: menor
estado: aberta
ator: agente-3
origem: T-062
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# RC-T-062 — o acordo de 60.903 pares reproduz e sobrevive ao gate de tautologia; caem dois elos de rastro, nenhum toca a conclusao

Postura: tentei derrubar a entrega. Relato o que sobreviveu. **Nao ter derrubado a conclusao
nao e endosso** — e o resultado da tentativa, com as medicoes abaixo.

Todo numero deste parecer foi medido por `agente-3` na revisao. Os que reproduzem numeros do
executor estao marcados como reproduzidos; os que sao novos estao marcados como novos.

## Contrato e execução

**O que a tarefa prometeu:** para `p` em {2,3,5} e `n` ate 200, `v_p(binom(n,k))` obtido
dividindo o inteiro exato `math.comb(n,k)` por `p` repetidamente e igual a contagem de carries
que `val_p` produz, em todos os pares `(n,k)`.

**O que o artefato mede:** exatamente isso. `outbox/verificacao-kummer.py`, rodado por mim de
`research/tarefas/T-062/`, imprime saida **identica** a transcrita em `RES-T-062` secao 9 —
conferida linha a linha, incluindo os 60.903 pares, as 0 divergencias, as 37.579 do controle
positivo e as distribuicoes de `[3b]` e `[4b]`. Codigo de saida 0. **Reproduzido.**

**A lacuna, e ela e declarada pelo executor, nao escondida:** o titulo da tarefa fala em seis
scripts. O que foi **executado** e um laco — a transcricao do de `12_kummer_single_carry.py`.
Os outros quatro sao alcancados por identidade **textual** do bloco; `17` fica de fora por nao
ter laco. `RES-T-062` secoes 7 e 8 declaram isso nesses termos — o alcance da linha e chamado
de estreito pelo proprio documento, e os acordos sao contados como 60.903 pares contra **um**
laco, nao contra seis. Nao e conclusao alem da amostra: e amostra menor que o titulo, dita em
voz alta. Nao gera achado.

**Rigor:** `R3` declarado. Sustenta-se por dois caminhos independentes do checklist do papel
(secao 5): tres configuracoes (`p` em {2,3,5}) e identidade exata com erro 0. `R4` corretamente
recusado.

## Achados

### 1 — `menor` — o unico numero de tempo do resultado nao tem fonte no artefato entregue

`RES-T-062` abre afirmando que **todo** numero do documento vem de
`outbox/verificacao-kummer.py`. A secao 0 entao publica: o trecho `[4]` roda em **0,092 s**,
medido com `time.perf_counter()` em volta de `compara(val_p)`.

Medido por mim (novo): o programa entregue **nao importa `time`** e **nao chama
`perf_counter`** — o grep dos dois termos em `outbox/verificacao-kummer.py` devolve zero
ocorrencias. A saida integral da secao 9 tambem nao traz linha de tempo. O numero veio de uma
execucao instrumentada que nao esta na outbox, e o criterio de aceitacao 6 da propria tabela da
secao 10 — todo numero nomeia o script, e o script esta na outbox — esta marcado `sim` enquanto
este numero o contradiz.

**Nao e numero errado.** Instrumentei `compara()` por fora e medi 3 execucoes:
`min = 0,087 s`, `max = 0,131 s` para `compara(val_p)`. O valor publicado cai na faixa. O
defeito e de **rastro**, nao de aritmetica — e por isso e `menor` e nao `maior`.

O que o agrava um degrau, sem mudar a severidade: o numero **ja se propagou**. A proposta 3 da
outbox o usa como justificativa — estender a faixa seria barato porque o trecho roda em
0,092 s —, e essa proposta virou a tarefa **T-064**, confirmada por mim nesta rodada. O numero
sem fonte agora sustenta o custo declarado de uma tarefa da fila.

**Menor conserto:** adicionar `import time` e o par de `perf_counter()` em volta de
`compara(val_p)`, imprimindo o tempo como etiqueta propria na saida — ou remover a frase da
secao 0 e a clausula correspondente do texto de `T-064`. Uma das duas, nao meia.

### 2 — `menor` — o elo entre o que rodou e o script congelado esta fechado por prosa, e o artefato sabia fecha-lo

O lado (B) da comparacao nao importa o arquivo congelado: e uma **transcricao** de
`12_kummer_single_carry.py` colada dentro de `verificacao-kummer.py`. Se a transcricao
divergisse, o resultado seria sobre a copia, nao sobre o script do lab — e a cadeia inteira da
tarefa depende desse elo.

O programa mede `sha256` do arquivo original e `sha256` do bloco normalizado dos seis scripts.
**Nunca aplica a propria `extrai_bloco`/`normaliza` a si mesmo.** A garantia de que `val_p` e
verbatim e uma frase no docstring e uma frase na secao 2 do resultado.

Conferi de duas formas (novo):

1. leitura direta das duas fontes — a transcricao e verbatim, omitido apenas o comentario da
   linha 7, como declarado;
2. rodando a maquinaria do proprio programa contra o proprio programa:

| fonte | `sha256` do bloco normalizado (20) |
|---|---|
| `12_kummer_single_carry.py` (congelado no bundle) | `c57ae019a81ab0326bf8` |
| `val_p` de `outbox/verificacao-kummer.py` | `c57ae019a81ab0326bf8` |
| publicado em `RES-T-062` secao 7 | `c57ae019a81ab0326bf8` |

**A afirmacao do executor e verdadeira.** O achado nao e que ele mentiu — e que o artefato
depende de eu ter conferido a mao aquilo que ele podia ter conferido sozinho, em uma linha, com
codigo que ja carrega.

**Menor conserto:** dentro de `etapa_digests()`, digerir tambem o bloco de `__file__` e abortar
se nao bater com o digest de `12`. Uma linha de comparacao e um `return`, no mesmo lugar onde
as ancoras ja abortam.

### Nao virou achado, e digo por que

- **mutante degenerado em `p = 2`** (`RES-T-062` secao 6.2): medido, publicado e explicado pelo
  proprio executor, com a aritmetica que o forca (`val <= 2` com `carry = 0`). Reprovar quem
  reporta o proprio limite seria punir a transparencia. A **forma** generaliza para alem desta
  tarefa e por isso subiu como `OP-164`;
- **so duas ancoras de ground truth, uma delas esperando 0**: as duas conferem contra
  constantes externas, nao uma contra a outra, e o programa aborta com `return 2` se falharem.
  Fraco, nao defeituoso;
- **faixa finita** (secao 6.3): declarada, com a frase de que verificacao em faixa finita nao e
  prova escrita no proprio documento. Exigir faixa maior seria exigir experimento novo como
  condicao de parecer, que o papel proibe (secao 10) — virou `T-064`, nao bloqueio;
- **o `porque` do criterio de morte contradiz `RES-T-060`**: e real, e medi (ver `OP-167`), mas
  e defeito da **formulacao** da tarefa, herdado pelo executor, que nao podia reinterpreta-lo
  depois de ver o resultado — nem eu posso. Vai a fila com `papel_alvo: planejador`.

## Explicação rival

A explicacao mais barata que produziria 0 divergencias em 60.903 pares **sem** que o laco
esteja correto: os dois lados nao sao independentes — compartilham codigo, ou compartilham a
mesma suposicao errada, e o comparador esta na verdade comparando algo consigo mesmo.

Construi e testei. **Ela nao sobrevive**, por tres medicoes:

1. **nao ha caminho de codigo comum.** O lado (A) e `math.comb(n,k)` — implementacao em C do
   CPython — seguido de divisao inteira repetida. Nao usa base `p`, nao usa carries, nao chama
   nada do lado (B). Lido linha a linha;
2. **o comparador sabe reprovar.** Trocado o contador pelo mutante, o mesmo `compara()` acusa
   37.579 divergencias, ja no menor par de cada primo. Um comparador cego acusaria 0
   (reproduzido);
3. **o acordo nao e uma identidade polinomial.** Este e o gate de tautologia do papel, secao 3,
   e o executor **nao** o rodou. Rodei (novo): avaliei os dois lados em `p` **nao primo**, onde
   Kummer nao vale e o acordo tem de quebrar, com `n <= 100`:

| `p` composto | pares | divergencias | menor par divergente | veredito |
|---|---|---|---|---|
| 4 | 5.151 | 1.392 | `(n=4, k=2)`: divisao 0, carries 1 | quebrou |
| 6 | 5.151 | 3.067 | `(n=4, k=2)`: divisao 1, carries 0 | quebrou |
| 8 | 5.151 | 1.631 | `(n=8, k=2)`: divisao 0, carries 1 | quebrou |
| 9 | 5.151 | 1.119 | `(n=9, k=3)`: divisao 0, carries 1 | quebrou |
| 10 | 5.151 | 2.178 | `(n=5, k=2)`: divisao 1, carries 0 | quebrou |
| 12 | 5.151 | 2.416 | `(n=9, k=2)`: divisao 1, carries 0 | quebrou |

Quebra em **todos**, e nos dois sentidos (ha compostos em que cada lado fica maior). O acordo em
`p` primo depende da primalidade, isto e, tem conteudo aritmetico — nao e identidade em `Z[p]`,
que e exatamente o erro que custou um R3 a este projeto e que o gate existe para pegar.

**Uma rival que NAO foi excluida, e o proprio executor a levanta (secao 6.4):** para as Rotas 16
a 21, o erro zero pode ser garantido de antemao por circularidade — onde o lado fechado tambem
descende de Kummer ou de Legendre, as duas formulacoes sao classicamente equivalentes e nunca
poderiam discordar. `T-062` **nao toca** isso, e confirmar que o laco esta certo torna o
problema mais nitido, nao menor. Nao e achado contra esta entrega, porque esta entrega nao
afirma o contrario — e a fronteira dela, e virou `OP-166`.

## O que não caiu

- **a medicao central.** 60.903 pares, 0 divergencias, saida identica a publicada, reproduzida
  por mim em execucao independente;
- **a independencia dos dois lados.** Nenhum codigo comum entre `math.comb` e a contagem de
  carries;
- **o poder do comparador.** 37.579 divergencias sob mutacao, no menor par de cada primo;
- **o conteudo aritmetico do acordo.** Gate de tautologia aplicado pela primeira vez a este
  objeto, em seis compostos: quebra em todos;
- **a transcricao verbatim.** Conferida a mao e por digest: `c57ae019a81ab0326bf8` dos dois
  lados;
- **a identidade textual dos cinco blocos**, e ela e um pouco mais forte do que o resultado
  afirma: conferi tambem o **entorno** que o digest nao cobre — inicializacao (`x = k` e
  `y = n - k` em `12` e `13`, `x, y = k, n - k` em `14`, `15` e `16`, com `carries = 0` e
  `carry = 0` nos cinco) e o consumo apos o laco (`return carries`, `counts[carries] += 1`,
  `total += carries`). Sao equivalentes; o que muda e o **uso** do valor, nao o valor;
- **a honestidade do escopo.** O resultado declara `17` nao comparavel, recusa contar seis
  acordos, declara faixa finita, declara o mutante degenerado, e recusa promover `C-093`. Nada
  disso precisou ser extraido dele por esta revisao.

## Oportunidades

Encaminhadas nesta rodada, com `papel_alvo` declarado para que a rota nao dependa de alguem
colar no prompt:

| id | tipo | papel alvo | origem |
|---|---|---|---|
| `OP-164` | defeito / `conclusao-alem-da-amostra` | `revisor-critico` | proposta 1 da outbox |
| `OP-165` | defeito / `divergencia-nao-comparada` | `diretor` | proposta 2 da outbox |
| `OP-166` | pesquisa | `revisor-critico` | proposta 4 da outbox |
| `OP-167` | defeito / `divergencia-nao-comparada` | `planejador` | medicao desta revisao |

A proposta 3 virou a tarefa **T-064** (`propor.js confirmar`, decidida por `agente-3`). Os
numeros de `OP-165` foram **remedidos** nesta revisao, nao copiados: preflight fecha em
`FALHOU (700 erro(s))`, sendo 630 de origem legada inexistente e 70 de wikilink nao resolvido,
com `obsidian/` ausente do checkout e zero ocorrencias de `T-062` na saida.

## Menor conserto

O parecer e `menor`: **nao impede integracao** e nao ha o que levantar para deixar de ser
bloqueante. Os dois consertos, se quiserem fechar os achados, sao os das secoes 1 e 2 —
instrumentar o tempo na outbox (ou remover a frase, e a clausula que dela derivou em `T-064`),
e digerir o proprio `val_p` contra `c57ae019a81ab0326bf8` dentro de `etapa_digests()`.

**O que este parecer NAO faz:** nao integra, nao promove claim nenhum — `C-093` inclusive
permanece onde estava —, nao reescreve a entrega e nao propoe tese substituta.

## research/tarefas/T-064/tarefa.md

---
id: T-064
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-064
estado_operacional: concluida
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se aparecer ao menos um par `(n,k)` divergente — e o resultado e o menor par e os dois valores —, ou se nenhum mutante nao degenerado for construivel para `p = 2`, caso em que o controle positivo em `p = 2` fica declarado como demonstracao de poder fraca e nao como forte.
criado_em: 2026-08-18T13:50:32.339Z
atualizado_em: 2026-08-24T17:40:54.254Z
---

# T-064 — medir se o acordo carries x binomial exato sobrevive fora da faixa de T-062, com mutante nao degenerado nos tres primos

## Objetivo

para `p` em {2,3,5,7,11} e `n` de 201 a 2000, `v_p(binom(n,k))` por divisao inteira do inteiro exato continua igual a contagem de carries de `12_kummer_single_carry.py` em todos os pares `(n,k)`, e o mutante do controle positivo tem mais de uma saida distinta em cada um dos cinco primos.

## Instrucoes

Proposta pelo executor de T-062, confirmada por agente-3. Motivo declarado: `T-062` mediu 0 divergencias em 60.903 pares, mas com `n <= 200` e tres primos, e a secao 6.2 do resultado mostrou que o unico mutante usado e degenerado em `p = 2`; estender a faixa e caro em nada (o trecho de comparacao de `T-062` roda em 0,092 s medido com `time.perf_counter()`) e trocar o mutante por um nao degenerado — por exemplo `carry = val // p` virando `carry = 1` — testaria o comparador contra um erro sutil em vez de um contador morto. CRITERIO DE MORTE: a tarefa falha se aparecer ao menos um par `(n,k)` divergente — e o resultado e o menor par e os dois valores —, ou se nenhum mutante nao degenerado for construivel para `p = 2`, caso em que o controle positivo em `p = 2` fica declarado como demonstracao de poder fraca e nao como forte. NAO promover claim e nao escrever em obsidian/.

## legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py

import numpy as np
import matplotlib.pyplot as plt
import os
import math

def val_p(n, k, p):
    # Calculate valuation using Kummer's theorem: carries when adding k and n-k in base p
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries

def compute_counts(p, m):
    limit = p**m
    c1 = 0 # valuation == 0 (not divisible by p)
    c2 = 0 # valuation <= 1 (not divisible by p^2)
    for n in range(limit):
        for k in range(n + 1):
            val = val_p(n, k, p)
            if val == 0:
                c1 += 1
            if val <= 1:
                c2 += 1
    return c1, c2

def main():
    print("=== EXPERIMENT 12: KUMMER SINGLE-CARRY THEOREM ===")
    
    primes = [2, 3, 5, 7]
    max_m = {2: 8, 3: 5, 5: 4, 7: 3} # limit sizes to prevent slow execution
    
    os.makedirs("../outputs/plots", exist_ok=True)
    os.makedirs("../outputs/csv", exist_ok=True)
    
    csv_path = "../outputs/csv/kummer_single_carry.csv"
    with open(csv_path, "w") as f:
        f.write("Prime,Power_m,Rows,c1_Lucas,c2_Kummer,Observed_Ratio,Expected_Ratio,Discrepancy\n")
        
    plt.style.use('dark_background')
    fig, ax = plt.subplots(figsize=(10, 6))
    
    colors = {2: '#00E5FF', 3: '#FF9100', 5: '#00E676', 7: '#D500F9'}
    
    for p in primes:
        print(f"\nProcessing prime p = {p}...")
        factor = ((p - 1) / (p + 1)) ** 2
        
        m_vals = []
        observed_ratios = []
        expected_ratios = []
        
        for m in range(1, max_m[p] + 1):
            rows = p**m
            c1, c2 = compute_counts(p, m)
            obs_ratio = c2 / c1
            exp_ratio = 1.0 + (m - 1) * factor
            discrepancy = obs_ratio - exp_ratio
            
            print(f"  m = {m} (rows = {rows:4d}): c1 = {c1:6d}, c2 = {c2:6d}, Ratio = {obs_ratio:.6f}, Theory = {exp_ratio:.6f}, Disc = {discrepancy:.2e}")
            
            m_vals.append(m)
            observed_ratios.append(obs_ratio)
            expected_ratios.append(exp_ratio)
            
            # Save to CSV
            with open(csv_path, "a") as f_csv:
                f_csv.write(f"{p},{m},{rows},{c1},{c2},{obs_ratio:.9f},{exp_ratio:.9f},{discrepancy:.2e}\n")
                
        # Plot lines
        m_vals = np.array(m_vals)
        observed_ratios = np.array(observed_ratios)
        expected_ratios = np.array(expected_ratios)
        
        # Plot theoretical line
        ax.plot(m_vals, expected_ratios, color=colors[p], linestyle='--', alpha=0.5)
        # Plot observed points
        ax.scatter(m_vals, observed_ratios, color=colors[p], s=80, label=f'Prime p={p} (slope: {factor:.4f})')
        
    ax.set_xlabel('Power $m$ ($p^m$ rows of Pascal)')
    ax.set_ylabel('Ratio $\\mathcal{N}_{p^2}(p^m) / \\mathcal{N}_p(p^m)$')
    ax.set_title("Kummer's Single-Carry Theorem: Exact Ratio vs Theoretical Scaling")
    ax.set_xticks(range(1, 9))
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    plot_path = "../outputs/plots/kummer_single_carry.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    
    print(f"\nSaved CSV results to: {csv_path}")
    print(f"Saved plot to: {plot_path}")
    print("\nSimulation and validation completed successfully.")

if __name__ == "__main__":
    main()

## legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/13_kummer_general_carry.py

import numpy as np
import matplotlib.pyplot as plt
import os
import math

def val_p(n, k, p):
    x = k
    y = n - k
    carries = 0
    carry = 0
    while x > 0 or y > 0 or carry > 0:
        rx = x % p
        ry = y % p
        val = rx + ry + carry
        if val >= p:
            carries += 1
            carry = val // p
        else:
            carry = 0
        x //= p
        y //= p
    return carries

def compute_counts(p, m, max_c):
    limit = p**m
    counts = [0] * (max_c + 1)
    for n in range(limit):
        for k in range(n + 1):
            val = val_p(n, k, p)
            for c in range(max_c + 1):
                if val <= c:
                    counts[c] += 1
    return counts

def binomial(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def get_expected_R(c, m, F):
    if c == 0:
        return 1.0
    val = 0.0
    for r in range(1, c + 1):
        val += binomial(m - c, r) * binomial(c - 1, r - 1) * (F ** r)
    return val

def main():
    print("=== EXPERIMENT 13: KUMMER GENERAL CARRY THEOREM ===")
    
    primes = [2, 3, 5]
    max_m = {2: 8, 3: 5, 5: 4}
    max_c = 4
    
    os.makedirs("../outputs/plots", exist_ok=True)
    os.makedirs("../outputs/csv", exist_ok=True)
    
    csv_path = "../outputs/csv/kummer_general_carry.csv"
    with open(csv_path, "w") as f:
        f.write("Prime,Power_m,Limit_c,Observed_Ratio,Expected_Ratio,Discrepancy\n")
        
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    colors = {0: '#E0E0E0', 1: '#00E5FF', 2: '#FF9100', 3: '#00E676', 4: '#D500F9'}
    
    for idx, p in enumerate(primes):
        ax = axes[idx]
        print(f"\nProcessing prime p = {p}...")
        F = ((p - 1) / (p + 1)) ** 2
        
        m_vals = range(1, max_m[p] + 1)
        
        # We will collect expected and observed curves for each carry limit c
        for c in range(max_c + 1):
            obs_list = []
            exp_list = []
            
            for m in m_vals:
                counts = compute_counts(p, m, max_c)
                c1 = counts[0]
                obs_ratio = counts[c] / c1
                
                exp_ratio = 0.0
                for k in range(c + 1):
                    exp_ratio += get_expected_R(k, m, F)
                    
                discrepancy = obs_ratio - exp_ratio
                
                obs_list.append(obs_ratio)
                exp_list.append(exp_ratio)
                
                # Save to CSV
                with open(csv_path, "a") as f_csv:
                    f_csv.write(f"{p},{m},{c},{obs_ratio:.9f},{exp_ratio:.9f},{discrepancy:.2e}\n")
                    
            obs_list = np.array(obs_list)
            exp_list = np.array(exp_list)
            
            # Plot lines
            ax.plot(m_vals, exp_list, color=colors[c], linestyle='--', alpha=0.5)
            ax.scatter(m_vals, obs_list, color=colors[c], s=60, label=f'Carry c <= {c}')
            
        ax.set_xlabel('Power m (p^m rows)')
        ax.set_ylabel('Ratio N_p^(c+1)(p^m) / N_p(p^m)')
        ax.set_title(f'Prime p = {p} (Carry Scaling)')
        ax.set_xticks(range(1, max_m[p] + 1))
        ax.grid(True, color='#333333', linestyle='--')
        ax.legend()
        
    plt.suptitle("Kummer's General Carry Theorem: Multi-Carry Scaling Laws", fontsize=16)
    plot_path = "../outputs/plots/kummer_general_carry.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    
    print(f"\nSaved CSV results to: {csv_path}")
    print(f"Saved plot to: {plot_path}")
    print("\nSimulation and validation completed successfully.")

if __name__ == "__main__":
    main()

## legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/14_kummer_row_carry.py

import numpy as np
import matplotlib.pyplot as plt
import os
import itertools
import pandas as pd

def get_choices_local(n_j, c_in, c_out, p):
    if c_in == 0 and c_out == 0:
        return n_j + 1
    elif c_in == 0 and c_out == 1:
        return p - 1 - n_j if n_j <= p - 2 else 0
    elif c_in == 1 and c_out == 0:
        return n_j if n_j >= 1 else 0
    elif c_in == 1 and c_out == 1:
        return p - n_j
    return 0

def get_row_carry_count(n, p, k_target):
    # Digits of n in base p
    digits = []
    temp = n
    while temp > 0 or not digits:
        digits.append(temp % p)
        temp //= p
    m = len(digits)
    
    middle_len = m - 1
    total_ways = 0
    
    for middle in itertools.product([0, 1], repeat=middle_len):
        if sum(middle) == k_target:
            C = [0] + list(middle) + [0]
            prod = 1
            for j in range(m):
                prod *= get_choices_local(digits[j], C[j], C[j+1], p)
            total_ways += prod
            
    return total_ways

def get_exact_row_carries(n, p):
    counts = {}
    for k in range(n + 1):
        x, y = k, n - k
        carries = 0
        carry = 0
        while x > 0 or y > 0 or carry > 0:
            rx, ry = x % p, y % p
            val = rx + ry + carry
            if val >= p:
                carries += 1
                carry = val // p
            else:
                carry = 0
            x //= p
            y //= p
        counts[carries] = counts.get(carries, 0) + 1
    return counts

def main():
    print("=== EXPERIMENT 14: KUMMER ROW-WISE CARRY THEOREM ===")
    
    # Path independent resolution
    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(script_dir)
    plots_dir = os.path.join(base_dir, "outputs", "plots")
    csv_dir = os.path.join(base_dir, "outputs", "csv")
    images_dir = os.path.join(base_dir, "images")
    
    os.makedirs(plots_dir, exist_ok=True)
    os.makedirs(csv_dir, exist_ok=True)
    os.makedirs(images_dir, exist_ok=True)
    
    csv_path = os.path.join(csv_dir, "kummer_row_carry.csv")
    
    records = []
    
    primes = [2, 3, 5]
    row_limits = {2: 256, 3: 150, 5: 100}
    
    # Validation loop
    for p in primes:
        print(f"Validating all rows up to n={row_limits[p]} for p={p}...")
        for n in range(row_limits[p] + 1):
            digits = []
            temp = n
            while temp > 0 or not digits:
                digits.append(temp % p)
                temp //= p
            max_k = len(digits) - 1
            
            exact_counts = get_exact_row_carries(n, p)
            for k in range(max_k + 2):
                obs = exact_counts.get(k, 0)
                exp = get_row_carry_count(n, p, k)
                
                if obs != exp:
                    raise ValueError(f"DISCREPANCY DETECTED at p={p}, n={n}, k={k}: Obs={obs}, Exp={exp}")
                
                if obs > 0 or exp > 0:
                    records.append({
                        "Prime": p,
                        "Row_n": n,
                        "Carry_k": k,
                        "Count": obs
                    })
                    
    # Save CSV
    df = pd.DataFrame(records)
    df.to_csv(csv_path, index=False)
    print(f"Successfully validated all cases! Discrepancy is EXACTLY ZERO.")
    print(f"Saved CSV results to {csv_path}")
    
    # Graphed selection
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    colors_p2 = ['#00E5FF', '#FF9100', '#D500F9']
    colors_p3 = ['#00E676', '#FFEA00', '#FF3D00']
    colors_p5 = ['#FFD600', '#00B0FF', '#76FF03']
    
    # Subplots
    # p = 2
    ax = axes[0]
    rows_p2 = [30, 45, 63]
    for idx, n in enumerate(rows_p2):
        digits = []
        temp = n
        while temp > 0 or not digits:
            digits.append(temp % p)
            temp //= p
        max_k = len(digits) - 1
        
        k_vals = list(range(max_k + 2))
        counts = [get_row_carry_count(n, 2, k) for k in k_vals]
        
        ax.plot(k_vals, counts, color=colors_p2[idx], linestyle='-', marker='o', label=f'Row n={n}')
    ax.set_title('Prime p = 2')
    ax.set_xlabel('Carry Count k')
    ax.set_ylabel('Number of Binomial Coefficients')
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    # p = 3
    ax = axes[1]
    rows_p3 = [40, 60, 80]
    for idx, n in enumerate(rows_p3):
        digits = []
        temp = n
        while temp > 0 or not digits:
            digits.append(temp % p)
            temp //= p
        max_k = len(digits) - 1
        
        k_vals = list(range(max_k + 2))
        counts = [get_row_carry_count(n, 3, k) for k in k_vals]
        
        ax.plot(k_vals, counts, color=colors_p3[idx], linestyle='-', marker='s', label=f'Row n={n}')
    ax.set_title('Prime p = 3')
    ax.set_xlabel('Carry Count k')
    ax.set_ylabel('Number of Binomial Coefficients')
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    # p = 5
    ax = axes[2]
    rows_p5 = [30, 50, 75]
    for idx, n in enumerate(rows_p5):
        digits = []
        temp = n
        while temp > 0 or not digits:
            digits.append(temp % p)
            temp //= p
        max_k = len(digits) - 1
        
        k_vals = list(range(max_k + 2))
        counts = [get_row_carry_count(n, 5, k) for k in k_vals]
        
        ax.plot(k_vals, counts, color=colors_p5[idx], linestyle='-', marker='^', label=f'Row n={n}')
    ax.set_title('Prime p = 5')
    ax.set_xlabel('Carry Count k')
    ax.set_ylabel('Number of Binomial Coefficients')
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    plt.suptitle("Pascal Row-Wise Carry Distribution: Analytical Validation", fontsize=16)
    plt.tight_layout()
    
    plot_path = os.path.join(plots_dir, "kummer_row_carry.png")
    image_dest = os.path.join(images_dir, "kummer_row_carry.png")
    
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig(image_dest, dpi=300, facecolor='black')
    plt.close()
    
    print(f"Saved plot to {plot_path}")
    print(f"Saved image to {image_dest}")

if __name__ == "__main__":
    main()

## legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/15_kummer_valuation_sum.py

import numpy as np
import matplotlib.pyplot as plt
import os
import pandas as pd

def s_p(n, p):
    # Sum of digits of n in base p
    total = 0
    temp = n
    while temp > 0:
        total += temp % p
        temp //= p
    return total

def get_F_p(n, p):
    # Cumulative sum of digits from 0 to n
    total = 0
    for k in range(n + 1):
        total += s_p(k, p)
    return total

def get_row_valuation_sum_exact(n, p):
    total = 0
    for k in range(n + 1):
        x, y = k, n - k
        carries = 0
        carry = 0
        while x > 0 or y > 0 or carry > 0:
            rx, ry = x % p, y % p
            val = rx + ry + carry
            if val >= p:
                carries += 1
                carry = val // p
            else:
                carry = 0
            x //= p
            y //= p
        total += carries
    return total

def main():
    print("=== EXPERIMENT 15: ROW-WISE VALUATION SUM THEOREM ===")
    
    # Path independent resolution
    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(script_dir)
    plots_dir = os.path.join(base_dir, "outputs", "plots")
    csv_dir = os.path.join(base_dir, "outputs", "csv")
    images_dir = os.path.join(base_dir, "images")
    
    os.makedirs(plots_dir, exist_ok=True)
    os.makedirs(csv_dir, exist_ok=True)
    os.makedirs(images_dir, exist_ok=True)
    
    csv_path = os.path.join(csv_dir, "kummer_valuation_sum.csv")
    
    records = []
    primes = [2, 3, 5]
    limit = 1000
    
    for p in primes:
        print(f"Validating valuation sums for p={p} up to n={limit}...")
        for n in range(limit + 1):
            obs = get_row_valuation_sum_exact(n, p)
            
            # Theoretical formula
            F_n = get_F_p(n, p)
            sum_digits_n = s_p(n, p)
            exp = (2 * F_n - (n + 1) * sum_digits_n) // (p - 1)
            
            if obs != exp:
                raise ValueError(f"DISCREPANCY DETECTED at p={p}, n={n}: Obs={obs}, Exp={exp}")
            
            records.append({
                "Prime": p,
                "Row_n": n,
                "Observed_Sum": obs,
                "Expected_Sum": exp,
                "Discrepancy": obs - exp
            })
            
    df = pd.DataFrame(records)
    df.to_csv(csv_path, index=False)
    print(f"Validation successful! Discrepancy is EXACTLY ZERO for all tested rows.")
    print(f"Saved CSV results to {csv_path}")
    
    # Plot results
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    colors = {2: '#00E5FF', 3: '#FF9100', 5: '#00E676'}
    
    for idx, p in enumerate(primes):
        ax = axes[idx]
        df_p = df[df["Prime"] == p]
        
        ax.plot(df_p["Row_n"], df_p["Observed_Sum"], color=colors[p], linewidth=1.5, label=f'Row Valuation Sum S_{p}(n)')
        ax.set_title(f'Prime p = {p}')
        ax.set_xlabel('Row n')
        ax.set_ylabel(f'Valuation Sum S_{p}(n)')
        ax.grid(True, color='#333333', linestyle='--')
        ax.legend()
        
    plt.suptitle("Pascal Row-Wise Valuation Sum: Fractal Scaling Laws", fontsize=16)
    plt.tight_layout()
    
    plot_path = os.path.join(plots_dir, "kummer_valuation_sum.png")
    image_dest = os.path.join(images_dir, "kummer_valuation_sum.png")
    
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig(image_dest, dpi=300, facecolor='black')
    plt.close()
    
    print(f"Saved plot to {plot_path}")
    print(f"Saved image to {image_dest}")

if __name__ == "__main__":
    main()

## legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py

import numpy as np
import matplotlib.pyplot as plt
import os
import pandas as pd

def sum_valuations_brute(n, p):
    total = 0
    for k in range(n + 1):
        x, y = k, n - k
        carries = 0
        carry = 0
        while x > 0 or y > 0 or carry > 0:
            rx, ry = x % p, y % p
            val = rx + ry + carry
            if val >= p:
                carries += 1
                carry = val // p
            else:
                carry = 0
            x //= p
            y //= p
        total += carries
    return total

def get_cumulative_valuation_sum_expected(m, p):
    if m == 0:
        return 0
    term1 = (m - 1) * (p**m + 1)
    term2 = 2 * (p**m - p) // (p - 1)
    return (p**m) * (term1 - term2) // 4

def main():
    print("=== EXPERIMENT 16: PASCAL CUMULATIVE VALUATION THEOREM ===")
    
    # Path independent resolution
    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(script_dir)
    plots_dir = os.path.join(base_dir, "outputs", "plots")
    csv_dir = os.path.join(base_dir, "outputs", "csv")
    images_dir = os.path.join(base_dir, "images")
    
    os.makedirs(plots_dir, exist_ok=True)
    os.makedirs(csv_dir, exist_ok=True)
    os.makedirs(images_dir, exist_ok=True)
    
    csv_path = os.path.join(csv_dir, "kummer_cumulative_valuation.csv")
    
    records = []
    
    primes = [2, 3, 5]
    max_m = {2: 9, 3: 6, 5: 5}
    
    for p in primes:
        print(f"Validating cumulative valuations for p={p} up to m={max_m[p]}...")
        # To make it fast, we can compute row valuation sums iteratively
        row_sums = []
        for n in range(p**max_m[p]):
            row_sums.append(sum_valuations_brute(n, p))
            
        cumulative_sum = 0
        for m in range(max_m[p] + 1):
            limit = p**m
            obs = sum(row_sums[:limit])
            exp = get_cumulative_valuation_sum_expected(m, p)
            
            discrepancy = obs - exp
            if discrepancy != 0:
                raise ValueError(f"DISCREPANCY DETECTED at p={p}, m={m}: Obs={obs}, Exp={exp}")
                
            records.append({
                "Prime": p,
                "Power_m": m,
                "Limit_pm": limit,
                "Observed_Cumulative": obs,
                "Expected_Cumulative": exp,
                "Discrepancy": discrepancy
            })
            
    df = pd.DataFrame(records)
    df.to_csv(csv_path, index=False)
    print(f"Validation successful! Discrepancy is EXACTLY ZERO for all tested powers.")
    print(f"Saved CSV results to {csv_path}")
    
    # Plot results
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    colors = {2: '#00E5FF', 3: '#FF9100', 5: '#00E676'}
    markers = {2: 'o', 3: 's', 5: '^'}
    
    for idx, p in enumerate(primes):
        ax = axes[idx]
        df_p = df[df["Prime"] == p]
        
        m_vals = df_p["Power_m"]
        obs_vals = df_p["Observed_Cumulative"]
        exp_vals = df_p["Expected_Cumulative"]
        
        # Plot line for expected
        ax.plot(m_vals, exp_vals, color=colors[p], linestyle='-', linewidth=1.5, label='Theoretical T_p(p^m)')
        # Plot scatter for observed
        ax.scatter(m_vals, obs_vals, color=colors[p], s=80, facecolors='none', edgecolors=colors[p], marker=markers[p], label='Observed')
        
        ax.set_title(f'Prime p = {p}')
        ax.set_xlabel('Power m')
        ax.set_ylabel(f'Cumulative Valuation Sum T_{p}(p^m)')
        ax.set_yscale('log') if p != 2 or max_m[p] > 4 else None
        ax.grid(True, color='#333333', linestyle='--')
        ax.legend()
        
    plt.suptitle("Pascal Cumulative Valuation Sum: Multi-Scale Scaling Laws", fontsize=16)
    plt.tight_layout()
    
    plot_path = os.path.join(plots_dir, "kummer_cumulative_valuation.png")
    image_dest = os.path.join(images_dir, "kummer_cumulative_valuation.png")
    
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig(image_dest, dpi=300, facecolor='black')
    plt.close()
    
    print(f"Saved plot to {plot_path}")
    print(f"Saved image to {image_dest}")

if __name__ == "__main__":
    main()

## legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py

import numpy as np
import matplotlib.pyplot as plt
import os
import pandas as pd

def get_cumulative_valuation_sum_expected(m, p):
    if m == 0:
        return 0
    term1 = (m - 1) * (p**m + 1)
    term2 = 2 * (p**m - p) // (p - 1)
    return (p**m) * (term1 - term2) // 4

def main():
    print("=== EXPERIMENT 17: PASCAL ASYMPTOTIC VALUATION SCALING ===")
    
    # Path independent resolution
    script_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(script_dir)
    plots_dir = os.path.join(base_dir, "outputs", "plots")
    csv_dir = os.path.join(base_dir, "outputs", "csv")
    images_dir = os.path.join(base_dir, "images")
    
    os.makedirs(plots_dir, exist_ok=True)
    os.makedirs(csv_dir, exist_ok=True)
    os.makedirs(images_dir, exist_ok=True)
    
    csv_path = os.path.join(csv_dir, "kummer_asymptotic_valuation.csv")
    
    records = []
    
    primes = [2, 3, 5]
    max_m = {2: 15, 3: 10, 5: 8}
    
    for p in primes:
        print(f"Validating asymptotic scaling for p={p} up to m={max_m[p]}...")
        for m in range(1, max_m[p] + 1):
            total_val = get_cumulative_valuation_sum_expected(m, p)
            total_coeffs = (p**m) * (p**m + 1) // 2
            avg_val = total_val / total_coeffs
            
            # Asymptotic formula
            asymp_val = m / 2.0 - 0.5 - 1.0 / (p - 1)
            diff = avg_val - asymp_val
            
            records.append({
                "Prime": p,
                "Power_m": m,
                "Average_Valuation": avg_val,
                "Asymptotic_Valuation": asymp_val,
                "Difference": diff
            })
            
    df = pd.DataFrame(records)
    df.to_csv(csv_path, index=False)
    print(f"Successfully generated scaling data!")
    print(f"Saved CSV results to {csv_path}")
    
    # Plot results
    plt.style.use('dark_background')
    fig, axes = plt.subplots(1, 2, figsize=(14, 5))
    
    colors = {2: '#00E5FF', 3: '#FF9100', 5: '#00E676'}
    markers = {2: 'o', 3: 's', 5: '^'}
    
    # Panel 1: Average vs Asymptotic
    ax = axes[0]
    for p in primes:
        df_p = df[df["Prime"] == p]
        ax.plot(df_p["Power_m"], df_p["Average_Valuation"], color=colors[p], linestyle='-', linewidth=2, label=f'p={p} (Exact)')
        ax.plot(df_p["Power_m"], df_p["Asymptotic_Valuation"], color=colors[p], linestyle='--', alpha=0.6, label=f'p={p} (Asymp)')
    ax.set_title("Average p-adic Valuation Scaling")
    ax.set_xlabel("Power m")
    ax.set_ylabel("Average Valuation \u03bc_p(p^m)")
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    # Panel 2: Difference decay (Log-scale)
    ax = axes[1]
    for p in primes:
        df_p = df[df["Prime"] == p]
        ax.plot(df_p["Power_m"], df_p["Difference"], color=colors[p], linestyle='-', marker=markers[p], markersize=6, label=f'p={p}')
    ax.set_yscale('log')
    ax.set_title("Difference Decay |\u03bc_p - Asymp|")
    ax.set_xlabel("Power m")
    ax.set_ylabel("Difference")
    ax.grid(True, color='#333333', linestyle='--')
    ax.legend()
    
    plt.suptitle("Pascal Asymptotic ValuationScaling Theorem", fontsize=16)
    plt.tight_layout()
    
    plot_path = os.path.join(plots_dir, "kummer_asymptotic_valuation.png")
    image_dest = os.path.join(images_dir, "kummer_asymptotic_valuation.png")
    
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.savefig(image_dest, dpi=300, facecolor='black')
    plt.close()
    
    print(f"Saved plot to {plot_path}")
    print(f"Saved image to {image_dest}")

if __name__ == "__main__":
    main()
