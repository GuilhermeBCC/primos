---
id: RES-T-224
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-224
ator: agente-5
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
bundle_id: bundle:772c174b-0895-46d8-9c04-e43b301a37ca
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# RES-T-224 — c4(Γ_p) contra três geradores pré-fixados: B2, b2 de η(2z)^4η(4z)^4, b3 de η(2z)^12

**Estado de execução: `falhou`, pelo critério de morte pré-registrado (ramo 1).** `c4(Γ_p)` NÃO
FECHA em nenhum `d = 0..5` com nenhum dos três geradores sozinho nem com os três juntos, nos 120
primos. Isto é **resultado**, não erro: ground truth, conferências dos geradores, controles
positivos e nulos passaram. Nada é promovido; nenhuma fórmula de `c6` é declarada.

**Rigor alcançado: R2.** Contagens herdadas de duas implementações que concordam 120/120,
geradores por duas rotas cada, álgebra linear exata em racionais. Sem prova formal.

A hipótese de fundo é de Guilherme Farias Lima (`preparacao_c6_w3_bloqueada.md`, "Hipótese
futura", passo 5 do "Teste mínimo futuro"). Os três geradores foram fixados pelo diretor antes de
qualquer dado; quem montou e executou (`agente-5`) foi esse diretor, e isso está declarado em
`bundle/instrucoes.md` §1.

Fonte de todo número abaixo: `tabelas/saida-t224.txt`, gerado por `node t224.js --t223 ... --t222
... --saida ../tabelas` (comando exato em `como-regenerar.md` §2), salvo indicação.

---

## 1. Uma frase

B2 e b3 são linearmente independentes de `p^i·{1, u, u², T5}` (acréscimo de posto `d+1`), mas
`c4(Γ_p)` NÃO FECHA com nenhum deles nem com os três juntos em `d = 0..5`; e **b2 não é gerador
novo**: nos 120 primos, `b2(p) = −4 − T5(p)` exatamente (P0, núcleo de `A_d`), relação que falha
em 170 de 170 `q` compostos.

---

## 2. Pré-registro e o que foi feito com ele

Geradores, rotas de cálculo, conferências, predições, veredito, controles e gate estão congelados
em `bundle/instrucoes.md` §§2–4 (sha256 `ca33d24c08c64ef1...`, conferido junto com os 68
`frozen_sha256` de `bundle/prova-contexto.md` antes de `contexto_pronto`: 68 OK). Nada foi trocado
depois de medir.

| predição (pré-registrada) | medido |
|---|---|
| (a) cada gerador independente (acréscimo `d+1`; o conjunto, `3(d+1)`) | **refutada para G2**: acréscimo 0 em todo `d`; G1 e G3 confirmadas; o conjunto sobe `2(d+1)` (bloco `[4]`) |
| (b) `c4` NÃO FECHA nos quatro módulos em todo `d` | confirmada (bloco `[5]`) |

Nenhum desvio de entrada: as 68 linhas de `## Arquivos` do manifesto entraram no bundle (OP-868
conferida na montagem). Único desvio de montagem: `T-223/bundle/instrucoes.md` foi recusado pelo
`build` (fora de `outbox/`, sem entidade) e ficou em Exclusões; o pré-registro herdado foi reescrito
nas §§2–4 das instruções.

---

## 3. Os geradores

| | definição | cálculo | conferência |
|---|---|---|---|
| G1 | `B2(n) = Σ_{x,y} χ(x(x−1)y(y−1)(x−y))·a_x·a_y` | tabela `a_x` de `t223.js` e soma dupla `O(n²)` | rota 2 por definição pura `O(p⁴)`, χ por Euler, sem tabela: 10/10 primos `p ≤ 89` (`[I2]`) |
| G2 | `b2(n)`, coeficiente de `q^n` em `η(2z)^4η(4z)^4` | produto direto dos fatores, BigInt até `q^1601` | rota pentagonal: 0 divergências em 801 coeficientes ímpares; pares nulos (`[I3]`) |
| G3 | `b3(n)`, coeficiente de `q^n` em `η(2z)^12` | idem | idem |

`[I4]`: `b2(1,3,5) = 1, −4, −2` e `b3(1,3,5) = 1, −12, 54`, iguais aos contados à mão na montagem.
`[I5]` (informativo): multiplicatividade 0 falhas em 758 pares coprimos, `b(p²) = b(p)² − p^{k−1}`
0 falhas em 11 primos, cota de Deligne `b(p)² ≤ 4p^{k−1}` 0 falhas em 251 primos ímpares, para
G2 (`k = 4`) e G3 (`k = 6`). Os dois produtos eta se comportam como autoformas de Hecke em
`n ≤ 1601`; isso é medida, não prova.

**Identificação com 4F3/quíntuplo de Ahlgren: NÃO VERIFICADA.** `[LIDO — só os títulos das refs.
1 e 2 da lista de Dawsey–McCarthy 2020, l.2357–2360; corpo dos trabalhos de Ahlgren e Ahlgren–Ono
não lido]`. O teste usou a definição por produto eta, como `tarefa.md` manda.

Amostra (`tabelas/geradores_t224.csv`, formato `p:u:T5:B2:b2:b3:c4`): `97:65:474:−1720:−478:−122398:70`,
`401:−399:13130:5000:−13134:764370:43680`, `1601:−1599:18746:89608:−18750:−94625982:15087051`.

---

## 4. Ground truth e conferências, impressos antes de qualquer ajuste

| | conferência | resultado |
|---|---|---|
| G1 | lista dos 120 primos `p ≡ 1 mod 4` em `[5,1601]` = `contagens_t223.csv` | OK |
| G2 | `S, c3, c4, T5` de `contagens_t223.csv` (T-223) = `c4cpp_primos.csv` (T-222); `u` recalculado | 120/120; 120/120 |
| G3 | `3072·c3 = S_512` com `u`, `T5` próprios | 120/120 |
| G4 | `c4(Γ_97) = 70`, `c4 = 0` para `p < 97` (10 primos) | OK |
| I1 | `a_x`: Hasse, `a_x ≡ 2 mod 4`, `T5` recalculado = coluna | 0, 0 falhas; 120/120 |
| gate | contagens de `gate_m3.csv` (T-223) = `gate_contagens.csv` e `c4cpp_compostos.csv` (T-222), `T5(q)` próprio | 0 divergências em 170 |

O que cada âncora exercita (OP-447): G1–G4 exercitam `c3`, `c4`, `u`, `T5`; **nenhuma exercita
B2, b2 ou b3**, ancorados só por I2–I5 e pelo controle positivo 2. As contagens `c3`, `c4` não
foram recontadas aqui: vêm de T-223 e são conferidas contra T-222 (duas implementações distintas).

---

## 5. P0 (`tabelas/p0_posto_t224.csv`)

`posto(B_d) = 4(d+1)` em todo `d`, como em T-223.

| módulo | acréscimo de posto por `d = 0..5` | núcleo de `A_d` |
|---|---|---|
| G1 | 1, 2, 3, 4, 5, 6 (cheio) | vazio |
| G2 | **0 em todo `d`** | `p^i·(4·1 + T5 + G2)`, `i = 0..d` |
| G3 | 1, 2, 3, 4, 5, 6 (cheio) | vazio |
| todos | 2, 4, 6, 8, 10, 12 (de `3(d+1)`) | o mesmo de G2 |

**Anomalia, relatada antes de interpretar.** Esperado (predição a): G2 independente. Observado:
`b2(p) + T5(p) + 4 = 0` nos 120 primos (também por `awk` sobre `geradores_t224.csv`: 120 de 120).
Por que é estranho: `T5` é uma soma de caracteres sobre `a_x`, e `b2` é coeficiente de uma série
eta; nada no pré-registro previa igualdade exata. Teste que separa bug de fenômeno: (i) as duas
colunas vêm de códigos sem nada em comum (`T5` da tabela `a_x` de `t223.js`, conferida contra T-222
em 120/120; `b2` de série de potências por duas rotas que concordam); (ii) a relação **falha em
170 de 170 `q` compostos** (`awk` sobre `gate_geradores_t224.csv`; o controle plantado de G2 vale em
0/72 no gate), então não é identidade formal entre colunas. Leitura: é uma relação aritmética nos
primos, compatível com a suposição do diretor de que b2 se liga a uma soma hipergeométrica finita
(não lida). Consequência para a tarefa: **G2 está gasto por colinearidade** — o módulo `N_d(G2)` é
`p^i·{1, u, u², T5}`, o mesmo de T-222. Nenhuma prova da relação foi tentada.

---

## 6. Ajuste exato (`tabelas/ajuste_t224.csv`)

`ajuste.js` é a cópia byte a byte do ajustador de T-222 (sha256 `b0883776...`, autoteste impresso
por `node ajuste.js`: `FECHA 4 21 14 -1 0` e `NAO FECHA`). FECHA sse `posto(A) = posto([A|y])` e
excesso `≥ 10`.

| módulo | d | parâmetros | excesso | posto(A) | posto([A\|y]) | equações − posto | veredito |
|---|---|---|---|---|---|---|---|
| G1 | 0..5 | 5..30 | 115..90 | 5(d+1) | 5(d+1)+1 | 115..90 | **NÃO FECHA** em todos |
| G2 | 0..5 | 5..30 | 115..90 | 4(d+1) | 4(d+1)+1 | 116..96 | **NÃO FECHA** em todos |
| G3 | 0..5 | 5..30 | 115..90 | 5(d+1) | 5(d+1)+1 | 115..90 | **NÃO FECHA** em todos |
| todos | 0..5 | 7..42 | 113..78 | 6(d+1) | 6(d+1)+1 | 114..84 | **NÃO FECHA** em todos |

**Sensibilidade `p ≥ 101`** (109 primos): NÃO FECHA nos quatro módulos em `d = 0..5`.

---

## 7. Controles

- **Positivo 1 (`y = c3`):** nos quatro módulos, NÃO FECHA em `d = 0,1,2` e FECHA em `d = 3,4,5`
  com os coeficientes de `S_512/3072` (linha impressa: `-1193/1024*1 + -19/256*u + 5/1024*T5 +
  433/1536*p^1*1 + 1/256*p^1*u + -9/512*p^2*1 + 1/3072*p^3*1`) e **todos os coeficientes dos
  geradores nulos**.
- **Positivo 2 (plantado):** FECHA em `d = 1..5` e NÃO FECHA em `d = 0` nos quatro módulos. Em G1 e
  G3 recupera exatamente `1·p·G − 5u + 1·T5`. Em G2 e no conjunto, a solução impressa troca `p·G2`
  por `−4p − p·T5` (e `G2` por `−4 − T5`): **o pré-registro pedia "esses coeficientes", e isso não
  se cumpre literalmente** — com núcleo não vazio a solução não é única, e o ajustador zera as
  variáveis livres. A solução impressa é equivalente módulo o núcleo do §5. O controle cumpre o que
  ele mede (a coluna entra no ajuste como definida); a não unicidade é consequência da colinearidade,
  declarada aqui.
- **Nulo 1 (`c4` embaralhado, 20 seeds):** 0/20 em cada módulo e `d` (`tabelas/nulo_t224.csv`).
- **Nulo 2 (coluna do gerador embaralhada, 20 seeds; no conjunto, cada coluna com permutação
  própria, seed `10·s' + j`):** 0/20 em cada módulo e `d`.

---

## 8. Gate em `q` composto (`tabelas/gate_formas_t224.csv`, `gate_geradores_t224.csv`)

170 `q ≡ 1 mod 4` compostos em `[9, 1001]`, 72 avaliáveis. 32 formas fecharam, nenhuma de `c4`.

- **`c4`:** sem forma; o gate não tem objeto.
- **Controle `c3`:** 0/72 nos quatro módulos — não é identidade formal (igual a T-222 e T-223).
- **Plantado G1 e G3:** 72/72 → identidade formal vazia, como deve (forma plantada é identidade
  entre as próprias colunas); controle positivo do gate.
- **Plantado G2 e conjunto:** 0/72. Não é defeito do gate: a solução usa `−4 − T5` no lugar de
  `b2`, e essa troca só vale nos primos (§5). É a mesma medição da anomalia, vista pelo gate.

---

## 9. Critério de morte — ramo a ramo

1. "NÃO FECHA em todo `d ≤ 5` com cada um dos três geradores sozinho e com os três juntos":
   **disparou** (§6).
2. "Todo FECHA obtido vale em todo `q` composto avaliável": não se aplica, não há FECHA de `c4`.

No grafo, `falhou` vem depois da revisão; esta entrega segue para `resultado_entregue` e declara
`falhou` como estado de execução, para o crítico julgar.

---

## 10. O que foi medido, o que não foi, o limite

**Medido:** três geradores por duas rotas cada; P0 com núcleo; 24 ajustes de `c4` e 24 de
sensibilidade; dois controles positivos e dois nulos por módulo; gate; a relação `b2 = −4 − T5`
nos 120 primos e sua falha nos 170 compostos.

**Não medido:** a relação `b2 = −4 − T5` em primos `p ≡ 3 mod 4` ou acima de 1601, e qualquer
prova dela; a identificação de G2, G3 com somas hipergeométricas (literatura não lida); recontagem
própria de `c3`, `c4` (herdadas, conferidas entre T-222 e T-223); qualquer gerador fora dos três.

**Limite:** "NÃO FECHA" afirma que nenhum vetor racional sobre aquele módulo, `i ≤ 5`, reproduz os
120 valores de `c4`; nada sobre outro módulo. Com G2 colinear, o teste efetivo foi com dois
geradores novos (B2, b3), não três.

**Tempo (informativo, OP-440):** `parede 79.9 s` (linha `[fim]` da primeira execução); `segundos_cpu/parede` e `%CPU`
não medidos; máquina compartilhada com outras sessões.

---

## 11. Transferência

**A estrutura abstrata se aplica a outra frente? Sim.** "P0 antes de olhar `y` como detector de
gerador gasto": aqui ele achou que um gerador escolhido por razão externa (forma modular) já estava
no módulo, o que um ajuste direto teria mascarado como mais um NÃO FECHA. Frente candidata: toda
escada de ajuste com gerador pré-registrado (`c5(Γ_p)`, camadas de Paley). Custo: segundos. Risco
de falsa analogia: baixo; o P0 não depende da frente.

---

## 12. Artefatos

| arquivo | papel |
|---|---|
| `codigo/t224.js` | experimento inteiro |
| `codigo/t223.js`, `codigo/ajuste.js` | cópias byte a byte dos congelados de T-223 (sha256 `6b650408...`, `b0883776...`) |
| `tabelas/*.csv`, `tabelas/saida-t224.txt` | saídas descritas em `como-regenerar.md` |

Digests LF (16 hex) estão no motivo da transição para `resultado_entregue`.
