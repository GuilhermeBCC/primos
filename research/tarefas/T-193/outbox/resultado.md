---
id: RES-T-193
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa: T-193
papel: agente-cientifico
ator: agente-3
bundle_id: bundle:c1029941-7804-4a9f-bcb5-ccf4909612c9
criado_em: 2026-10-06
atualizado_em: 2026-10-06
estado_execucao: passou
rigor: R1
---

# T-193 — os quatro blobs saem do git byte a byte; C-083 fica em R1 e C-044 em R0, e o modo de C-044 não se decide como campo único

Toda hipótese, claim e artefato lido aqui é de Guilherme Farias Lima. Esta entrega propõe
campos de classificação para `T-127` e não promove, retrata nem classifica nada no canônico.

## 0. Estado de execução

`passou` no sentido estrito do papel §8: a execução cumpriu o critério pré-registrado em
`outbox/tabelas/pre-registro.txt`, escrito antes da extração e da leitura. Isso **não** quer
dizer que C-083 ou C-044 foram validados. Tentativas: 1.

| critério pré-registrado | resultado | onde |
|---|---|---|
| 4 de 4 cópias iguais ao blob e ao sha256 pinado | 4 de 4 | §1 |
| cada um dos quatro campos (rigor e modo de C-083 e de C-044) com linha citada ou declarado não decidível com motivo | 4 de 4: três com valor e linha, um (modo de C-044) não decidível com motivo | §3, §4, `tabelas/classificacao-derivada-t193.tsv` |
| morte (1): blob sem o sha256 registrado | não disparou | §1 |
| morte (2): valor sem linha citada | não disparou: cada valor cita `artefatos-recuperados/<nome>:L<n>` | §3, §4 |
| morte (3): escrita em `legacy/`, `obsidian/`, `fontes-legadas/`, `research/evidencias/` ou restauração no working tree | não disparou na leitura do evento `000005`; a leitura literal está em §2 | §2 |

## 1. Extração e prova de igualdade

O ato pedido pelo reescopo (evento `000005`, congelado no bundle) e nomeado antes do
congelamento no parágrafo ESCOPO VIGENTE de `bundle/instrucoes.md`: ler os quatro blobs por
`git cat-file blob` e gravar a cópia byte a byte na outbox. Nenhum outro objeto git foi lido.

Comando: `node research/tarefas/T-193/outbox/codigo/extrair.js` (saída integral em
`tabelas/extracao-saida.json`). O script usa `execFileSync("git", [...])` com argumentos
separados (papel §6.5), recebe Buffer e grava com `fs.writeFileSync(..., { flag: "wx" })`, sem
shell nem redirecionamento, e confere o pino **antes** de gravar. `git rev-parse 329f324e^` por
`execFileSync` devolveu `4dcad5c430476578a5aa6779f8776a7ff8592e62` (`pai_confere: true`).

| blob | bytes (`git cat-file -s`) | linhas (LF) | CR | sha256 do blob = da cópia | cópia em `outbox/artefatos-recuperados/` | caminho em `4dcad5c4` |
|---|---:|---:|---:|---|---|---|
| `ec1f4bb4485bb5a702b1bc8f556d3f11e7394d9e` | 14299 | 212 | 0 | `c7f9aa6ea6e5e73f2a0a83a709a65a1c5d98b4e42d4d9d1cff66135133ea6cd5` | `CONJECTURA_REPULSAO_FORMAL.md` | `legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md` |
| `f7f573ce8dc317e744af5008442aa483c247edd4` | 12642 | 293 | 0 | `77ca9e0fd73363e5b9af12d13150c76f2f17b1eaf7001416f9f25e5c69659067` | `entropia_salto_quadratico.js` | `legacy/brain/codigo/shared/algoritmos/em_validacao_3/entropia_salto_quadratico.js` |
| `78d31f3b2872a42a06b2e1992cab84e88aecf16a` | 3821 | 88 | 0 | `1df359904a13e7524907f5c4e0d923c006c80f18cb5e7d76d21919330a5a83c2` | `README.md` | `legacy/brain/objetivos/obj_5_fisica_termodinamica/README.md` |
| `d1ee4393665c1d1537c63a8a06b066323c0e1f8c` | 15040 | 348 | 0 | `68ca55d20084f378c6904bc1d7569557e9ee6161ec478dcb5943b10b79214d03` | `horizonte_eventos_primos.md` | `legacy/brain/objetivos/obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md` |

Veredito do script: `{"pai_confere":true,"blobs_conferem_pino":4,"copias_iguais_ao_blob":4,"de":4,"criterio_morte_1":"nao disparou"}`.
Prova independente do script, em `tabelas/cmp-sha256-saida.txt`: `git cat-file blob <blob> | cmp - <cópia>`
devolveu exit 0 nas quatro, e `sha256sum -b` das quatro cópias devolve os quatro valores da
tabela. As quatro são UTF-8 válido (`utf8Valido: true`) e não têm CR: o digest bruto já é o
digest LF do papel §6.

## 2. Leitura do critério de morte (3) frente à cópia na outbox

O texto do critério, inalterado, proíbe *"restaurar arquivo no working tree"*. `outbox/` está
no working tree, e esta entrega gravou ali quatro arquivos com os bytes dos blobs. Duas leituras:

- **literal, sem o evento `000005`:** a cópia na outbox é arquivo no working tree com os bytes
  de um arquivo histórico, e o item (3) dispararia. O próprio `tarefa.md` (seção Instruções,
  congelada como `bundle/tarefa.md`) ainda diz *"sem gravar cópia no working tree"*;
- **a do reescopo, que adotei:** o evento `000005` (diretor `agente-1`, congelado como
  `bundle/arquivos/research/tarefas/T-193/eventos/000005-tarefa-transicao.md`) diz que a
  proibição alcança *"o caminho original, legacy/, obsidian/, fontes-legadas/ e
  research/evidencias/; NAO alcanca outbox/artefatos-recuperados/ desta tarefa"*. Nessa
  leitura, "restaurar" é devolver o arquivo ao lugar de onde saiu ou a uma raiz que o faria
  passar por fonte viva, e a cópia em outbox é o artefato de proveniência, como em `T-211`
  (`outbox/codigo-recuperado/`) e `T-173`.

Conferido depois da extração: `git status --short legacy obsidian fontes-legadas research/evidencias | wc -l`
→ `0`; `test -e legacy` e `test -e obsidian` → ausentes. Nenhum dos quatro caminhos
originais foi recriado. O diretor apontou este risco e ele fica aberto ao crítico: se a
leitura literal prevalecer, a tarefa morre por (3), e nada nesta entrega o contorna.

> **Errata 2026-10-06 (§9.2):** "a leitura literal" acima superestima: a letra das Instruções proibiria a cópia; a letra do critério (3) não alcança cópia fora do caminho original.

## 3. C-083 — `rigor: R1`, `modo_sustentacao: [evidencia_computacional, argumento_teorico]`

Enunciado-alvo, `CONJECTURA_REPULSAO_FORMAL.md:L116-119`: existe `C > 0` tal que, para todo
primo `p ≡ 1 (mod 4)`, `C_V(M_1)^2 <= C·ω(P_p)`. É o mesmo da célula 132 do `REGISTRY`
congelado. Tipo: `conjectura_matematica`, herdado de `T-127` (não rederivado).

**rigor = R1.** Regra 3.1 do pré-registro: o maior `Rk` cujo significado mínimo
(`research/taxonomia/estados.md`, congelado) é mostrado por linha.

- o que as linhas mostram sobre o **enunciado**: valores de `C_V(M_1)^2` e `ω` em 31 primos de
  149 a 2381 com `k=0` (L72-102) e 10 linhas multiescala para p=509 e 613 (L189-198). É teste
  exploratório. O artefato nunca fixa `C` e nunca calcula `C_V^2/ω`; calculado por
  `conferir-anomalias.js` (saída em `tabelas/anomalias-saida.json`): de 0,0054 a 0,1089 nas 31
  linhas de `k=0`, com `ω` de 7 a 14. Dados finitos em faixa de `ω` de fator 2 são compatíveis
  com qualquer `C >= 0,1089` e não distinguem lei de crescimento; isso é R1, não "sinal
  substancial" (R2);
- **ground truth:** a checagem por duas rotas de L68 e L178 (`exc_pair` contra `exc_formula`,
  erro < 1e-15) confere a **identidade**, e é a única checagem cruzada do documento; não há
  conferência de `ω(P_p)` contra tabela. Tomo a checagem por duas rotas como o "quando
  aplicável" de R1. Se o crítico não a aceitar para o enunciado, a leitura conservadora é R0;
  **Errata 2026-10-06 (§9.1):** esta sustentação está substituída. A checagem por duas rotas é identidade algébrica (L35-60) e não é ground truth; o R1 passa a se apoiar na conferência independente de §9.1.
- **autodeclaração não adotada:** L167 (*"Nível de Rigor R3"*) e L169 (*"alcançando o nível de
  rigor R3"*) — a seção valida a identidade em várias escalas (L178), não a conjectura. R3 pede
  *"reproduzido conforme a norma"*: os scripts que o texto nomeia (L169, L211-212) estão fora
  do bundle, apontam para `obsidian/labs/...` e não foram executados. Prova de identidade
  auxiliar não eleva o rigor do enunciado (regra 3.1).

**modo_sustentacao.**

- `evidencia_computacional`: L72-102 e L189-198 (valores computados);
- `argumento_teorico`: L110-114 — a aproximação `excess_k ≈ 1 + C_V(M_1)^2` e o apelo à
  quasi-aleatoriedade do grafo de Paley, argumento não conclusivo; L162-163 listam a prova como
  *"próximos passos"*;
- `demonstracao_formal` **fica de fora do claim**: L23-62 provam a *Identidade da Variância de
  Extensão* (`excess_0` em função de `C_V(M_1)^2`, L32 e L60, `□` em L62). É cláusula auxiliar;
  se um dia virar enunciado próprio, o modo dela é `demonstracao_formal`, e isso não é desta
  tarefa.

Divergência a registrar para `T-127`: a célula 132 do `REGISTRY` marca C-083 como confirmado,
e o artefato que ela cita sustenta R1 para o enunciado.

## 4. C-044 — `rigor: R0` (as quatro leis), `modo_sustentacao`: não decidível como campo único

**Qual "4 leis".** As cópias trazem duas enumerações diferentes sob o mesmo nome:
`README.md:L15-20` (1ª entropia, 2ª temperatura, 3ª dualidade, 4ª `H·T`) e
`horizonte_eventos_primos.md:L274-294` (Lei Zero equilíbrio, Primeira conservação, Segunda
irreversibilidade, Terceira limite). A célula 167 do `REGISTRY` diz *"4ª lei corrigida
H·T~(ln ln X)²"*, que só existe na enumeração do README; uso essa. A associação dos três
arquivos a C-044 vem de P-015 e `RC-T-160` (`T-127` §3), e o texto a confirma: README L13-20
nomeia as 4 leis, `horizonte` L113-121 é a derivação da 4ª (P-015 L116, congelado, chama-a de
*"derivação-fonte"*), e o script imprime a conclusão da 2ª (L289).

Por lei (regra 3.3 do pré-registro):

| lei (README) | linhas | o que mostram | rigor | modos |
|---|---|---|---|---|
| 1ª `H ~ ln ln X / ln X → 0` | README:L17; horizonte:L23-29 (derivação), L40-44 (medido), L46-54 (projeção); JS:L109-110 | derivação heurística pelo PNT; no medido (saltos 1-3) H **sobe** 0 → 0,938 → 0,9539; a queda só aparece nas projeções, que o JS calcula da própria fórmula (L262-270); sem ground truth (JS L1-293) e a contagem de L44 falha contra π(X²) (§5) | R0 | `argumento_teorico`; conteúdo computacional presente que não a sustenta |
| 2ª `T ~ ln X · ln ln X` | README:L18; horizonte:L62-72, L80-85; JS:L120-125, L289 | `W(X)` de L64 entra sem derivação; T medido 0,55 e 1,67 contra teórico 2,38 e 7,18 (L82-83); L84-85 rotulam projeção na coluna *"T medido"*; JS imprime a conclusão como texto fixo (L289) | R0 | `argumento_teorico`; conteúdo computacional presente que diverge |
| 3ª dualidade | README:L19; horizonte:L91-111 | reformulação qualitativa da 1ª e 2ª | R0 | `argumento_teorico` |
| 4ª `H·T ~ (ln ln X)²` | README:L20; horizonte:L113-121 | álgebra heurística; a correção R-12 já está no blob (L121, README L20 *"era ³"*); o JS não calcula `H·T` | R0 | `argumento_teorico` |

**rigor = R0 para as quatro**, logo R0 para o pacote. R1 pede teste exploratório com ground
truth quando aplicável: aqui a ground truth é aplicável (contagem de primos), o script não a
tem, e o único número externamente conferível falha. `README.md:L53` declara o modelo
*"estritamente heurístico-físico ... não constitui derivação aritmética estrita"*. A marca
*"✅ Verificado"* de L17-18 e *"✅ Formalizado"* de L19 não é adotada como rigor, pela mesma
regra que tirou o R3 de C-083.

**modo_sustentacao = não decidível como campo único.** Pela regra 3.2, a 1ª e a 2ª têm linha
com conteúdo computacional (L40-44, L80-83; JS) e a 3ª e a 4ª não. Os modos divergem por lei;
escolher um conjunto para o pacote escolheria por elas. Se `T-127` decidir que C-044 é um
claim só, o que as linhas sustentam em comum é `argumento_teorico`, e nada mais. O que falta
para decidir é a mesma decisão de `T-127` §3, *"um claim ou quatro"*, que não é desta tarefa.

`tipo_enunciado` continua `-`, com `T-127`.

## 5. Anomalias (papel §7)

Ground truth do instrumento, impresso na saída: `pi(1e6)=78498`, `pi(1e7)=664579`, `confere: true`
(`conferir-anomalias.js`, crivo próprio; nenhum programa recuperado foi executado).

1. **`horizonte_eventos_primos.md:L44` publica 417.441 primos novos no domínio 4.879.681**;
   `pi(4879681) = 340621` e `pi(4879681) - pi(2209) = 340292`. O publicado excede o número de
   primos do domínio. Esperado: no máximo 340621. Teste que distingue bug de leitura: executar o
   script recuperado e conferir a contagem contra π — não feito (pré-registro). Proposta de
   oportunidade em `outbox/propostas.md`.
   **Errata 2026-10-06 (§9.3):** a linha do salto 2 (L43) e o T medido de L82 também saem do crivo defeituoso.
2. **Segunda Lei da enumeração de `horizonte`** (`H_{k+1} < H_k`, L288) contra a tabela do
   mesmo arquivo (L42-44): 0 → 0,938 → 0,9539. Recalculei a entropia binária das três `p` da
   tabela (1,0; 0,6455; 0,3743) e ela reproduz os três H publicados (`b.recalculo` na saída):
   a tabela é coerente com si mesma e contradiz a lei.
3. **`CONJECTURA_REPULSAO_FORMAL.md`**: L104 diz que p=1217 foi omitido por `c_{0,1}=1`, e L97 o
   lista com `c_{0,1}=273`; L159 diz que o excess ratio fica *"entre 1.04 e 1.70"*, e a tabela
   da seção 2 vai de 1.0323 (L77) a 2.5234 (L100). Proposta em `outbox/propostas.md`.
4. L127 e L155 do mesmo arquivo trocam `ω` por `log p` sem linha que o sustente; registro como
   leitura, sem medir.

## 6. O que medi, o que não medi, e o limite

Medi: igualdade byte a byte dos quatro blobs com as cópias (`extrair.js`, `cmp`, `sha256sum`);
ausência de escrita nos caminhos proibidos (`git status --short`, `test -e`); a razão
`C_V^2/ω` nas linhas do artefato e as três checagens de §5 (`conferir-anomalias.js`); a
ausência de cálculo de `H·T` no JS: `grep -nE "H_bit ?\* ?T|H \* T|\* T_temp|H\*T"` sobre o
arquivo de 293 linhas devolveu exit 1 (GNU grep 3.0; controle positivo no mesmo arquivo e
mesmo motor: `grep -c binaryEntropy` → 3, `grep -c totalMarkings` → 4); a ausência de nível
`R0-R4` declarado nos três artefatos de C-044: `grep -cE "R[0-4]\b"` → 0, 0, 0 (controle:
o mesmo padrão em `CONJECTURA_REPULSAO_FORMAL.md` → 2).

Não medi: não executei nenhum dos programas recuperados nem os scripts que eles citam; não
conferi `ω(P_p)` contra tabela; não li `RATIO_REPULSAO.md`, `SEGUNDO_MOMENTO.md`, os outros
arquivos de `obj_5` (README L76-80) nem `RC-T-127-r2`; não li outros blobs.
> **Errata 2026-10-06 (§9.1):** `ω(P_p)`, `c_{0,1}` e `C_V^2` foram conferidos depois, por `codigo/conferir-paley-c083.js`; o que segue sem execução são os programas recuperados.

Limite: os campos são **propostas** para `T-127`, derivadas só destes quatro textos e da
regra pré-registrada. R1 de C-083 depende de aceitar a checagem por duas rotas como ground
truth; R0 de C-044 depende da enumeração do README. Nenhum campo vira canônico por esta
entrega. A entrega não move `OP-768` nem `OP-742`.
> **Errata 2026-10-06 (§9.1):** o R1 de C-083 deixou de depender da checagem por duas rotas; passa a se apoiar na conferência independente de ω, `c_{0,1}` e `C_V^2` (31 de 31 linhas).

## 7. A estrutura abstrata se aplica a outra frente?

Sim, como hipótese de processo, não de matemática: *autodeclaração de rigor dentro do artefato
refere-se a uma cláusula auxiliar e não ao enunciado que o claim carrega* (R3 da identidade
lido como R3 da conjectura). Frente candidata: os demais claims que `T-127` e `T-160` derivam
de célula ou de artefato com seção "Nível de Rigor". Custo: uma leitura por artefato com a
regra 3.1. Risco de falsa analogia: documentos em que a seção de rigor de fato trata do
enunciado; a regra só vale onde a cláusula validada for distinguível.

## 8. Arquivos da entrega

- `resultado.md` (este);
- `artefatos-recuperados/CONJECTURA_REPULSAO_FORMAL.md`, `entropia_salto_quadratico.js`,
  `README.md`, `horizonte_eventos_primos.md` (cópias byte a byte, §1);
- `codigo/extrair.js`, `codigo/conferir-anomalias.js` (`module.exports` + `require.main`);
- `tabelas/pre-registro.txt`, `tabelas/extracao-saida.json`, `tabelas/cmp-sha256-saida.txt`,
  `tabelas/anomalias-saida.json`, `tabelas/classificacao-derivada-t193.tsv`;
- `propostas.md` (duas oportunidades, para quem revisar decidir).

## 9. Errata de 2026-10-06 — devolução do evento `000013` (integrador `agente-2`), achados de `RC-T-193`

Tentativa 2. O texto das §§0-8 fica como foi entregue; as marcas *"Errata 2026-10-06"* inseridas
nele apontam para esta seção, que prevalece onde as duas divergem. Nenhum valor de campo muda:
C-083 continua `R1`, C-044 continua `R0`. Muda o que sustenta o R1 de C-083.

### 9.1 O R1 de C-083 passa a se apoiar em conferência independente de ω, `c_{0,1}` e `C_V^2` (defeito vinculante, `RC-T-193` A1)

**O defeito, conferido por leitura antes de editar:** a §3 (L97-100) e a §6 (L192-193 do texto
original) tomavam a concordância `exc_pair` × `exc_formula` (L68, L178 da cópia) como o *"quando
aplicável"* de R1. As duas colunas saem da mesma enumeração de cliques, e L35-60 da cópia mostram
que coincidem para qualquer família de conjuntos: erro zero ali confere álgebra, não aritmética.
Pela regra que a própria entrega aplicou a C-044 (§4), o artefato sozinho sustentaria R0.

**A conferência que substitui.** Programa novo, regenerável a partir da outbox:
`node research/tarefas/T-193/outbox/codigo/conferir-paley-c083.js` (`module.exports` +
`require.main`; lê as linhas L72-102 da cópia; não executa nenhum programa recuperado e não usa as
colunas `exc_pair`/`exc_formula`). Saída integral em `tabelas/conferencia-c083-saida.txt`, uma
linha JSON por registro. Método, por primo:

- `P_p` com `x ~ y` sse `x - y` é resíduo quadrático não nulo; `Γ` = vizinhos comuns de 0 e 1,
  `b0 = |Γ|` conferido contra `(p-5)/4`;
- `P_p` é arco-transitivo (`x ↦ a·x + b`, `a` resíduo quadrático), então todo clique com pelo
  menos 2 vértices é levado a um que contém `{0,1}`, e `ω(P_p) = 2 + ω(G[Γ])`;
- com `T = ω_tabela - 2`, branch-and-bound com cota por coloração gulosa enumera **todos** os
  `T`-cliques de `G[Γ]` e, no mesmo percurso, detecta se algum se estende a `T+1`. Existe
  `T`-clique e nenhum `(T+1)`-clique ⇒ `ω(P_p) = ω_tabela`, exato. `c_{0,1} = M_0` é o número de
  `T`-cliques; `M_1(x)` é quantos contêm `x`; `C_V^2` pela definição de L26-28;
- para `p <= 449` há uma segunda rota de ω, sem usar transitividade: clique máximo no grafo
  inteiro (campo `omega_grafo_inteiro`, 25 linhas).

**Ground truth impresso antes da tabela** (primeira linha da saída): `ω(P_5) = 2`, `ω(P_13) = 3`,
`ω(P_17) = 3`, cada um pelas duas rotas, `"confere":true`. `P_17` é o grafo de Greenwood-Gleason
da cota `R(4,4) > 17` e `P_5` é o pentágono [NÃO LIDO — fato clássico citado de memória; as
duas rotas do programa o recalculam].

**Resultado** (`tabelas/conferencia-c083-saida.txt`, última linha):
`{"registro":"resumo","linhas_pedidas":31,"conferem":31,"ground_truth_confere":true}`, exit 0.
Nas 31 linhas de `k=0` (L72-102, p de 149 a 2381): ω exato confirmado e igual ao da tabela,
`c_{0,1}` igual ao da tabela, `C_V^2` igual ao da tabela dentro do arredondamento de 4 casas
(tolerância 5·10⁻⁵), `b0 = (p-5)/4`, e `ΣM_1 = (ω-2)·M_0`. As colunas `meanOL` e `exc_formula`
recalculadas a partir das contagens também batem com as 4 casas publicadas (campos `*_medido` ×
`*_tabela` da saída). Contagem na saída: `grep -c '"confere":true,"segundos"'
tabelas/conferencia-c083-saida.txt` → `31`; rota do grafo inteiro presente:
`grep -o '"omega_grafo_inteiro":[0-9]*' tabelas/conferencia-c083-saida.txt | wc -l` → `25`.

**Linhas não reconferidas: nenhuma das 31 de `k=0`.** As cinco que `RC-T-193` deixou de fora
(p = 1381, 1597, 1997, 2029, 2381; L98-102) foram rodadas primeiro em processos separados, com
log em `scratchpad/agente-3-T-193/linha-<p>.jsonl` (fora do repositório), e depois na corrida
única que gerou a saída da outbox (`time` → 2 min 35 s). Linha mais cara, p = 2381, na corrida
da outbox: campo `segundos` = 99,59, `nos_busca` = 32 508 259. O campo `segundos` varia entre
corridas e é o único campo não determinístico da saída. **Fora desta conferência:** as 10 linhas
multiescala de L189-198 (`k >= 1`, p = 509 e 613), que o enunciado L116-119 não usa (`k = 0`), e
a coluna `exc_pair`, que é identidade.

**p = 1217:** `c_{0,1} = 273` medido (L97 certa); a nota de L104 (*"omitido por `c_{0,1}=1`"*) é
a errada. Concorda com `RC-T-193` e com `OP-858`.

**O que isto sustenta e o que não sustenta.** Sustenta R1 pela letra de `estados.md`: teste
exploratório com ground truth aplicável — os valores de ω, `c_{0,1}` e `C_V^2` que o artefato
publica nas 31 linhas existem e estão certos. Não sustenta R2: a razão `C_V^2/ω` de 0,0054 a
0,1089, com ω de 7 a 14 (§3, inalterado), continua compatível com qualquer `C >= 0,1089` e não
distingue lei de crescimento. A conferência é de **dado**, não do enunciado para todo `p`.

**Linha 2 de `tabelas/classificacao-derivada-t193.tsv`**, coluna `fonte_da_derivacao`: trocada
pela justificativa acima. Texto anterior, preservado aqui na íntegra:

> enunciado-alvo artefatos-recuperados/CONJECTURA_REPULSAO_FORMAL.md:L116-119 (C_V(M_1)^2 <= C*omega(P_p), C nao fixado); R1 por L70-102 e L187-198 (valores de C_V^2 em 31 primos p de 149 a 2381, k=0, e 10 linhas multiescala p=509,613) com checagem por duas rotas so da identidade (L68, L178); autodeclaracao R3 em L167/L169 nao adotada: refere-se a validacao da IDENTIDADE (L23-62), scripts L169/L211-212 fora do bundle e nao executados; argumento_teorico por L110-114 (heuristica assintotica e quasi-randomness); demonstracao_formal so da clausula auxiliar Identidade da Variancia de Extensao (L23-62), nao do enunciado; tipo herdado de T-127

### 9.2 Critério de morte (3) — `RC-T-193` A2 (sugestão não vinculante, aplicada)

A §2 dizia que, *"pela letra"*, a cópia na outbox faria o critério (3) disparar. Isso
superestima: quem proíbe *"gravar cópia no working tree"* é a seção **Instruções** de
`bundle/tarefa.md`, matéria de escopo que o evento `000005` reescopou antes da execução; a letra
do **critério (3)** proíbe *"restaurar arquivo no working tree"*, e uma cópia sob
`outbox/artefatos-recuperados/` não repõe nenhum dos quatro caminhos originais. Leitura
corrigida: a letra das Instruções proibiria; a do critério (3) não alcança cópia fora do caminho
original. O critério (3) **não disparou** pela letra dele, e não só pelo evento `000005`.
Rodado de novo nesta tentativa: `git status --short legacy obsidian fontes-legadas
research/evidencias | wc -l` → `0`; `test -e legacy` e `test -e obsidian` → exit 1 (ausentes).

### 9.3 Anomalia 1 de §5 tem causa, e alcança o salto 2 — `RC-T-193` A3 (sugestão não vinculante, aplicada)

Por leitura de `artefatos-recuperados/entropia_salto_quadratico.js`: L39 (`if (val > 1)
universe.push(val)`) tira o candidato 1 do universo, e L64 (`idx = q * SPOKES.length + s_idx`)
continua contando-o na posição — lendo, o índice das marcações fica deslocado de uma posição.
Execução que confirma a causa: a de `RC-T-193` (`exec-corrigido.js` no scratchpad do revisor,
não persistente); **esta entrega continua sem executar programa recuperado** (pré-registro).

Medido nesta tentativa, com o crivo da outbox:
`node -e "const m=require('./research/tarefas/T-193/outbox/codigo/conferir-anomalias.js');const c=m.crivo(3000);console.log(m.pi(c,49)-m.pi(c,7),m.pi(c,2209)-m.pi(c,49),m.pi(c,2209))"`
→ `11 314 329`. O salto 1 (L42, 11 primos novos) confere; o **salto 2** (L43) publica 326
primos novos contra `π(2209) - π(49) = 314`. Portanto L43 e o *"T medido"* 0,55 e 1,67 de
L82-83 também são saída do crivo defeituoso, não só o salto 3 (L44). Reforça o R0 de C-044 e não
muda nenhum campo. Causa registrada em `OP-857`.

Observação do crítico, mantida como dele: a subida de H nos saltos 1-3 (anomalia 2) tem
explicação mais simples que defeito — a entropia binária cresce enquanto `p(primo)` desce de 1
para 0,5 —, e a contradição com a Segunda Lei não é evidência do bug.

### 9.4 Arquivos acrescentados ou alterados nesta tentativa

- `codigo/conferir-paley-c083.js` (novo);
- `tabelas/conferencia-c083-saida.txt` (novo; saída de `node codigo/conferir-paley-c083.js`
  rodado de dentro de `outbox/`);
- `tabelas/classificacao-derivada-t193.tsv` linha 2 (C-083), coluna `fonte_da_derivacao`
  (alterada; texto anterior em §9.1);
- este `resultado.md`: cinco marcas de errata inseridas e esta seção (nada apagado).
