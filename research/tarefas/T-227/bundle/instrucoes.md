---
id: bundle:0b0c7116-e2f5-4677-9898-9b38a89a3cfe:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:0b0c7116-e2f5-4677-9898-9b38a89a3cfe
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09 ('pode seguir' sobre a lista de pendencias da T-225); urgente. Origem: OP-877 (ler inteira). Entradas: research/tarefas/T-225/outbox/resultado.md, RC-T-225, fontes-t225/openai-math (021a), research/evidencias/brain/C-020/, fontes-legadas/brain/REGISTRY.md e os RESUMO.md citados. Registro historico nao se reescreve (AGENTS.md 2.4): nota datada. Nao promover nem retratar claim; se a mudanca exigir edicao de entidade canonica, propor (outbox/propostas.md) e deixar a barra 2.5 decidir. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T227-s1`, 2026-10-09, etapa 0)

Tarefa de registro, nao experimento: ler os textos que carregam `K_crit ≈ 0.43·π(B)²`, decidir pelo
criterio de morte se a escala ja estava declarada como ajuste em faixa finita, e produzir o TEXTO
PRONTO de uma nota datada que a reclassifica, com o lugar exato onde cada copia deve ser aplicada.
O executor NAO aplica a nota: escreve so em `research/tarefas/T-227/outbox/`. Quem aplica na
superficie de escrita e o `revisor-integrador`, depois da barra §2.5.

Obrigatorias: `resultado.md` (veredito do criterio de morte, com trechos verbatim e linha),
`nota-datada.md` (texto pronto da nota, uma secao por superficie-alvo, com o ponto de insercao e a
entrada de historico `.log.md` correspondente) e `como-regenerar.md`. Opcionais: `codigo/*.js`
(conferencia verbatim dos trechos, contas), `tabelas/*.txt`, `propostas.md` (via
`node research/ferramentas/propor.js`).

### 2. SUPERFICIE DE ESCRITA (resolvida na montagem; nao se re-resolve na etapa 1)

`FONTES-E-ESCRITA.md` §2 (congelado): a superficie `legado` e "registro historico | sem reescrita;
apenas overlay/relacao". `MANIFESTO.md` §2 item 2 (congelado): documento historico "pode receber
anotacao ou relacao posterior". Por isso nenhuma copia da nota vai para `fontes-legadas/`.
Propriedade (lida em `research/migracao/propriedade.md` na montagem, congelado tambem):

| texto da OP-877 | entidade | fase | origem autoritativa | lado `research/` (overlay onde a nota se aplica) |
|---|---|---|---|---|
| `complexidade_np_bacias_crt/RESUMO.md:22,37` | PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | validada | `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md` | `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md` |
| `primos_gaps/RESUMO.md:22` | PSQ-PRIMOS-GAPS-RESUMO | validada | `fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md` | `research/linhagens/psq/PSQ-primos-gaps-resumo.md` |
| celula de C-020 (`REGISTRY.md:116`) | C-020 | preparada | `fontes-legadas/brain/REGISTRY.md` | `research/evidencias/brain/C-020/evidencia.md` (congelado) |

Os dois documentos PSQ do lado `research/` NAO entram no bundle (guarda de dual-write: a entidade
esta em `validada`, a origem legada e a autoritativa e ja esta congelada). Estrutura deles, lida na
montagem e transcrita aqui para o executor localizar o ponto de insercao: front matter; um bloco de
citacao (`>`) com "Documento migrado — fase `preparada`", origem legada e digest, seguido de um
segundo paragrafo de citacao "Classificação proposta — pendente de confirmação do revisor" (inserido
em 2026-08-31 pelo arquiteto) com cinco campos; uma linha `---`; e o corpo legado VERBATIM. O corpo
verbatim nao se toca. A nota entra como novo bloco de citacao datado entre o bloco "Classificação
proposta" e a linha `---`. Cada documento tem `.log.md` companheiro (tabela append-only `# | data |
papel | origem | tipo_mudanca | motivo | digest_depois`, formato igual ao de
`research/evidencias/brain/C-020/evidencia.log.md`, congelado), com 2 entradas cada hoje.

### 3. FONTES DE `0.43` NO ACERVO (censo da montagem, para citacao)

`node research/ferramentas/busca-literal.js buscar --termo "0.43" --termo "0,43" --em fontes-legadas
--em artigos --controle "0.43 × π(B)²::fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md"`
(motor `rg-harness`, ripgrep 14.1.1 embutido; 778 arquivos varridos, 82 ilegiveis — PDF e PNG de
`labs/sato_tate_vertical_cliques/referencias/` e similares; 92 ocorrencias). Das 92, seis estao em
contexto de `K_crit`/Jacobsthal (filtro por regex `K_?{?crit|π(B)|pi(B)|π²|Jacobsthal|Iwaniec` sobre
o trecho devolvido): `complexidade_np_bacias_crt/RESUMO.md:22`, `primos_gaps/RESUMO.md:22`,
`REGISTRY.md:116`, `brain/ROADMAP.md:152`,
`brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md:72` e a
copia `labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md:70`. As
cinco primeiras estao congeladas; a sexta e excluida como duplicata (ver Exclusoes). A linha `:37`
do RESUMO de complexidade (`Iwaniec (1978)`) nao contem `0.43` e entra pelo mesmo arquivo.

O denominador declarado e "estas consultas, nestas raizes": o censo nao cobre o historico git nem
`research/`. O executor pode refazer a varredura sobre `bundle/arquivos/` e deve tentar refutar a
lista de seis (ex.: grafia `0,43`, `.43`, `0.43π`, em prosa e em LaTeX) antes de usa-la.

### 4. TEXTOS DO MESMO DOSSIE FORA DE `fontes-legadas/` (dados transcritos)

A pasta legada `complexidade_np_bacias_crt/` tinha `LOG_PESQUISA.md`, `ROADMAP_PROXIMOS_PASSOS.md`
e `draft_artigo_fase1.tex`, nomeados como arquivos-chave no proprio RESUMO (linhas 56-59). Nenhum
deles e origem declarada em `fontes-legadas/`. O draft vive em
`artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex` e esta
congelado. Os outros dois so existem no historico git e vao transcritos aqui, verbatim, da ultima
revisao antes da exclusao de `legacy/` (`329f324e^` = `4dcad5c430476578a5aa6779f8776a7ff8592e62`):

- `git show 329f324e^:legacy/brain/pesquisas/complexidade_np_bacias_crt/LOG_PESQUISA.md` (blob
  `5e3d1573b1b432d61f4e480641c3b675eded890b`, 12 linhas). Linhas 5 e 6, verbatim:

  > | 2026-05-13 | **Início da Pesquisa e Fase 1:** Estruturação da pasta `complexidade_np_bacias_crt`. Coleta dos dados do pico de dificuldade. Transição de Fase termodinâmica mapeada com sucesso (explosão de nós no CP-SAT) para os limites até B=97. | Concluído |
  > | 2026-05-13 | **Fase 2 (A Constante de Colapso):** Consolidação dos dados dos CSVs. Descoberta espetacular de que o limite de Jacobsthal (Transição SAT->UNSAT) se comporta como $K_{crit} \approx 0.43 \cdot \pi(B)^2$, confirmando empiricamente que a transição de fase NP Primorial é quadrática e validando os limites teóricos de Iwaniec. Preprint LaTeX atualizado com a Tabela 1. | Concluído |

  Linha 8, verbatim:

  > | 2026-05-14 | **Correção Crítica:** Identificados 3 valores errados de K_crit (B=23,29,31) causados por bug no start_K do orquestrador original (iniciava acima da fronteira UNSAT). Re-coletados todos os dados com validação cruzada contra OEIS A048670. 11/11 valores agora corretos. | Concluído |

- `git show 329f324e^:legacy/brain/pesquisas/complexidade_np_bacias_crt/ROADMAP_PROXIMOS_PASSOS.md`
  (blob `47bed78fa7ccb1d4c6255f242c7cc11e259158f6`, 4541 bytes). Linha 11 e linha 24, verbatim:

  > * [x] **Ação 2:** Varrer limites $B$ variados sistematicamente (ex: calcular para os primos até $B = 30, 40, 50, 70, 97, 130...$).

  >   * *Conclusão:* A muralha NP nas bacias primoriais obedece a um comportamento **quadrático**: $K_{crit} \approx 0.43 \cdot \pi(B)^2$. Isto foi consolidado na tabela empírica e validado analiticamente em alinhamento com a cota do limite de Jacobsthal por Iwaniec (1978).

O criterio de morte fala de "o proprio texto". O executor decide e declara quais textos conta como
"o proprio texto" (no minimo os quatro da OP-877) e trata os demais como textos vizinhos do mesmo
dossie; nao pode trocar um pelo outro em silencio.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese (de OP-877, aceita em RC-T-225 como proposta 2 de T-225):** os textos da OP-877
  apresentam `K_crit ≈ 0.43·π(B)²` como escala validada analiticamente (Iwaniec 1978), sem declarar a
  faixa finita em que foi ajustada; por isso precisam de nota que os rebaixe a ajuste em faixa
  finita.
- **Predicao:** escrita pelo executor no inicio de `resultado.md`, antes do veredito.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa falha se a leitura das fontes
  mostrar que a escala 0.43 pi(B)^2 ja estava declarada como ajuste em faixa finita (B <= 97) no
  proprio texto, sem pretensao assintotica (fonte: trechos verbatim citados na outbox).
- **Estado de execucao:** `passou` se o criterio nao disparar e a nota for produzida; `falhou` se
  disparar (nesse caso a nota nao se escreve e o resultado diz por que).
- **Rigor pretendido:** R1 (leitura com trechos verificaveis; contas de conferencia, nenhuma medicao
  nova).

### 6. CONTROLES E OBRIGACOES DA NOTA

- Todo trecho citado na outbox e conferido verbatim contra o arquivo congelado por script publicado
  (`node`, nunca `grep -i -F`); a saida da conferencia vai para `tabelas/`.
- A nota cita 021a com a profundidade de leitura declarada em T-225 (`[LIDO — excerto: §1–§2 +
  referências + janelas]`, nunca texto completo) e registra o estado de verificacao que as fontes
  declaram (Lean comparator cobre o enunciado; `review: status: unchecked`). Toda afirmacao sobre
  021 e condicional a correcao do manuscrito.
- A nota diz as DUAS leituras (RC-T-225 A4): como lei assintotica com a constante 0.43, 021a
  contradiz; como cota superior de ordem `π(B)²`, 021a confirma. E diz que, segundo 021a (excerto
  l.79), Iwaniec deu ordem `k² log² k` para os k primeiros primos, nao `0.43·k²`.
- A nota nao muda `estado_epistemico`, `rigor`, `legado_status` nem a classificacao proposta: e
  anotacao datada. Se o executor concluir que algum campo precisaria mudar, isso vai para
  `propostas.md`.
- Qualquer razao numerica que a nota publique (ex.: `K_crit/π(B)²` em B = 97) cita o script da
  outbox que a gera e a quantidade exata (razao, nao percentual).
- A relacao `K_crit = j(P_k) − 1` e o valor de `j(P_25)` sao objeto de `T-226` (em paralelo); esta
  tarefa nao os mede nem os afirma alem do que as fontes congeladas dizem.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
