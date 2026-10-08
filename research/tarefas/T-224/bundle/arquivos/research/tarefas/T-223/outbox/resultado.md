---
id: RES-T-223
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-223
ator: agente-1
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
bundle_id: bundle:a720d2eb-f8af-4278-bf86-8687320e29b4
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# RES-T-223 — c4(Γ_p) contra o módulo de T-222 acrescido do terceiro momento torcido M3

**Estado de execução: `falhou`, pelo critério de morte pré-registrado.** O sistema com o
invariante novo continua NÃO FECHA em todo `d ≤ 5` nos 120 primos — ramo 1 do critério de morte
de `tarefa.md`. Isto é **resultado** (o efeito procurado não está lá), não erro: ground truth,
conferências internas, controles positivos e nulos passaram. Não promovo nada; nenhuma fórmula de
`c6` é declarada.

**Rigor alcançado: R2.** Contagem exata recontada, álgebra linear exata em racionais, tudo
regenerável por `como-regenerar.md`. Sem prova formal.

A hipótese de fundo é de Guilherme Farias Lima (`preparacao_c6_w3_bloqueada.md`, "Hipótese
futura"). O que esta tarefa testa é um único gerador escolhido no pré-registro.

Fonte de todo número abaixo: `tabelas/saida-t223.txt`, gerado por
`node t223.js --bundle ../../bundle/arquivos/research/tarefas/T-222/outbox --saida ../tabelas`
(comando em `como-regenerar.md` §2), salvo indicação.

---

## 1. Uma frase

`M3(p) = Σ_{x=2}^{p−1} χ(x)χ(x−1)a_x³` é linearmente independente de `p^i·{1, u, u², T5}` em
todo `d = 0..5` (posto sobe exatamente `d+1`), mas `c4(Γ_p)` **NÃO FECHA** no módulo
`N_d = p^i·{1, u, u², T5, M3}` para nenhum `d = 0..5`: `posto([A|y]) = posto(A) + 1` em todos.

---

## 2. Pré-registro e o que foi feito com ele

O invariante, sua definição, o cálculo, a razão da escolha, as predições, o veredito, os
controles e o gate foram escritos na etapa 0 e estão congelados em `bundle/instrucoes.md`
§§2–4 (sha256 do arquivo `cd031beb5ba7e776...`, conferido por `sha256sum -c` dos 62 arquivos
antes de `contexto_pronto`: 62 OK). Nada foi trocado depois de medir.

| predição (pré-registrada) | medido |
|---|---|
| (a) `M3` independente: `posto(A_d) = 5(d+1)` | confirmada em `d = 0..5` (bloco `[4]`) |
| (b) `c4` NÃO FECHA em `N_d`, `d = 0..5` | confirmada (bloco `[5]`) |

**Desvio declarado (falha da minha montagem).** `T-222/outbox/tabelas/c4_gamma.csv`, nomeado em
`instrucoes.md` como fonte das contagens de T-222, **não entrou no bundle**: a linha do manifesto
de montagem tinha `|S|` na coluna de finalidade, e `montar-contexto.js build` a descartou sem
erro (63 linhas declaradas, 62 congeladas; `grep -c "c4_gamma.csv" bundle/prova-contexto.md` =
0). Não reabri o repositório. Usei o arquivo congelado equivalente
`T-222/outbox/tabelas/c4cpp_primos.csv` (as mesmas contagens `|S|, c3, c4, T5` da implementação
C++ de T-222, que RES-T-222 §4 declara iguais às do JS em 290/290), e a comparação G1/G2/I4
passou a ser contra ele. `u` é recalculado aqui. Como as contagens usadas no ajuste são as
**minhas** e batem 120/120 com essa tabela, o veredito não depende do desvio. O defeito da
ferramenta vai como proposta de oportunidade em `propostas.md`.

---

## 3. O invariante e por que ele

`a_x = −Σ_t χ(t(t−1)(t−x))` (N-001 legado, itens 10–12), tabela inteira em `O(p²)`;
`M3 = Σ_{x=2}^{p−1} χ(x)χ(x−1)a_x³` somado em BigInt. No gate, igual em `Z/qZ` com Jacobi.

Razão escrita antes de medir (instruções §2), repetida em resumo: na expansão por caracteres de
`24·2^14·c4(Γ_p)`, o termo do grafo de 11 arestas — um vértice livre `x` ligado a `0` e `1`, os
outros três ligados cada um exatamente a `{0, 1, x}` — reduz a `−M3` mais somas de menos
variáveis. É o degrau acima do papel de `T5` em `c3(Γ)`. Argumento do executor, não verificado.
Não é função de `(p, u, T5)` por construção, e por isso não repete as sondas de OP-867.

Amostra (`contagens_t223.csv`, bloco `[2]`, formato `p:u:T5:M3:c4`):
`97:65:474:−22024:70`, `101:−99:−1570:49176:0`, `401:−399:13130:953592:43680`,
`1601:−1599:18746:14449656:15087051`.

---

## 4. Ground truth e conferências, impressos antes de qualquer ajuste

| | conferência | resultado |
|---|---|---|
| G1 | lista dos 120 primos `p ≡ 1 mod 4` em `[5,1601]` = a de T-222 | OK |
| G2 | recontagem própria (`|S|`, `c3`, `c4`, `T5`) = `c4cpp_primos.csv` de T-222 | 120/120 |
| G3 | `3072·c3(Γ_p) = S_512` com `u`, `T5` próprios | 120/120 |
| G4 | `c4(Γ_97) = 70`, `c4 = 0` para `p < 97` (10 primos) | OK |
| I1 | Hasse `a_x² ≤ 4p`, `x = 2..p−1`, 120 primos | 0 falhas |
| I2 | `a_x ≡ 2 mod 4` | 0 falhas |
| I3 | `s(x) = s(1/x) = s(1−x)` para a parcela de `M3` | 0 falhas |
| gate | recontagem própria em `q` composto: `|S_q|`, `T5(q)` nos 170; `c3`, `c4` em 165 (os 5 com `|S_q| > 260` — `q = 361, 529, 625, 841, 961` — herdam a contagem de T-222, JS = C++) contra `gate_contagens.csv` e `c4cpp_compostos.csv` | 0 divergências |

A contagem própria de `c4` é um quarto algoritmo (triângulos `i<j<k` por listas de vizinhos
superiores com marcação, e pares adjacentes dentro do conjunto comum), distinto dos três de
T-222/RC-T-222. O que cada âncora exercita (OP-447): G2–G4 exercitam `c3`, `c4`, `u`, `T5` e
`Γ`; **nenhuma exercita `M3`**. `M3` é ancorado só por I1–I3 e pelo controle positivo 2 (§6).
O pré-registro pedia `c4` recontado em ≥ 20 `q`; foram 165.

---

## 5. P0 e ajuste exato (`p0_posto.csv`, `ajuste_t223.csv`)

`ajuste.js` é a cópia byte a byte do ajustador de T-222 (sha256 `b0883776...`, autoteste
impresso por `node ajuste.js`). FECHA sse `posto(A) = posto([A|y])` e excesso `≥ 10`.

| d | parâmetros | equações | excesso | posto(B) sem M3 | posto(A) com M3 | posto([A\|y]) | equações − posto | veredito |
|---|---|---|---|---|---|---|---|---|
| 0 | 5 | 120 | 115 | 4 | 5 | 6 | 115 | **NÃO FECHA** |
| 1 | 10 | 120 | 110 | 8 | 10 | 11 | 110 | **NÃO FECHA** |
| 2 | 15 | 120 | 105 | 12 | 15 | 16 | 105 | **NÃO FECHA** |
| 3 | 20 | 120 | 100 | 16 | 20 | 21 | 100 | **NÃO FECHA** |
| 4 | 25 | 120 | 95 | 20 | 25 | 26 | 95 | **NÃO FECHA** |
| 5 | 30 | 120 | 90 | 24 | 30 | 31 | 90 | **NÃO FECHA** |

**Colinearidades:** núcleo de `A_d` vazio em todo `d`; `M3` acrescenta exatamente `d+1` ao posto.
O invariante não foi gasto em colinearidade: ele entrou e não bastou.

**Sensibilidade `p ≥ 101`** (109 primos): NÃO FECHA em `d = 0..5`.

---

## 6. Controles

- **Positivo 1 (`y = c3(Γ_p)` em `N_d`):** NÃO FECHA em `d = 0,1,2`; FECHA em `d = 3, 4, 5` com
  os coeficientes de `S_512/3072` (`p³/3072 − 9p²/512 + 433p/1536 − 1193/1024 + up/256 −
  19u/256 + 5·T5/1024`) [relato: linhas `d=3..5` do bloco `[6]` de `saida-t223.txt`, que imprimem
  `-1193/1024*1 + -19/256*u + 5/1024*T5 + 433/1536*p^1*1 + 1/256*p^1*u + -9/512*p^2*1 +
  1/3072*p^3*1`] e **todos os coeficientes de `p^i·M3` nulos**. O ajustador reconhece o
  fechamento conhecido e não usa `M3` onde ele não é necessário.
- **Positivo 2 (plantado, `y = p·M3 − 5u + T5`):** NÃO FECHA em `d = 0` (não contém `p·M3`);
  FECHA em `d = 1..5` recuperando exatamente `1·p·M3 − 5·u + 1·T5`. A coluna `M3` entra no
  ajuste como definida.
- **Nulo 1 (`c4` embaralhado entre primos, 20 seeds):** 0/20 fecham em cada `d = 0..5`.
- **Nulo 2 (coluna `M3` embaralhada, 20 seeds, `y = c4`):** 0/20 em cada `d` (`nulo_t223.csv`).

---

## 7. Gate em `q` composto (`gate_m3.csv`, `gate_formas_t223.csv`)

170 `q ≡ 1 mod 4` compostos em `[9, 1001]`, 72 avaliáveis (com representação `A²+B²`, `A`
ímpar, `B` par). `M3(q) ≠ 0` em 51 dos 170 (`awk -F, 'NR>1 && $6!=0' gate_m3.csv | wc -l`).

- **`c4`:** nenhuma forma fechou; o gate não tem objeto para `c4`.
- **Controle `c3` (`d = 3, 4, 5`):** vale em 0/72 — não é identidade formal vazia (igual a T-222).
- **Controle plantado (`d = 1..5`):** vale em 72/72 → **identidade formal vazia**, como deve: a
  forma plantada é, por construção, uma identidade entre as próprias colunas. Serve de controle
  positivo do gate (o instrumento detecta tautologia quando ela existe).

---

## 8. Critério de morte — ramo a ramo

1. "NÃO FECHA em todo `d ≤ 5` com os 120 primos": **disparou** (§5).
2. "FECHA de `c4` que vale em todo `q` composto avaliável": não se aplica, não há FECHA de `c4`.

O pré-registro dizia que, disparando, a transição seria `falhou --por-criterio-de-morte`. No
grafo (`ciclo-tarefa`), `falhou` vem depois da revisão; esta entrega segue para
`resultado_entregue` e declara `falhou` como estado de execução, para o crítico julgar.

---

## 9. O que foi medido, o que não foi, o limite

**Medido:** recontagem própria de `c3`, `c4`, `u`, `T5` em 120 primos e 165 compostos; `M3` em
290 valores de `n`; posto e núcleo antes do ajuste; vereditos exatos `d = 0..5`; sensibilidade;
dois controles positivos; dois nulos; gate.

**Não medido:** qualquer outro gerador (por pré-registro, um só); somas de duas variáveis da
expansão; relação de `M3` com coeficientes de formas modulares (nenhuma forma foi computada,
nenhum rótulo LMFDB citado); `W3`, `3F2`, `20.3.d.a` (fora do escopo).

**Limite:** "NÃO FECHA" afirma que nenhum vetor racional de coeficientes sobre
`p^i·{1,u,u²,T5,M3}`, `i ≤ 5`, reproduz os 120 valores; nada sobre outro módulo. O argumento de
que `−M3` é o termo de 11 arestas da expansão é do executor e não foi verificado.

**Tempo (informativo, OP-440):** 20–22 s de parede por execução completa (três execuções:
21,9 s; 20,4 s; 20,5 s, linha `[fim]`); `segundos_cpu/parede` não medido.

---

## 10. Transferência

**A estrutura abstrata se aplica a outra frente? Sim.** "Um gerador pré-registrado, posto
medido antes de olhar `y`, controle positivo plantado que prova que a coluna nova entra no ajuste
e nulo que embaralha a própria coluna nova." Frente candidata: a mesma escada com `c5(Γ_p)`.
Custo: segundos. Risco de falsa analogia: nenhum específico; o controle plantado é que torna o
NÃO FECHA informativo, e ele não depende da frente.

---

## 11. Artefatos

| arquivo | sha256 (LF) |
|---|---|
| `codigo/t223.js` | ver motivo da transição |
| `codigo/ajuste.js` | `b0883776836507c8cd46c66887d67f6af1446202a9758f75d42275f1fb360177` |

Digests das tabelas e deste arquivo estão no motivo da transição para `resultado_entregue`.
