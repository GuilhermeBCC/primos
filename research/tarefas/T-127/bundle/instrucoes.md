---
id: bundle:e0812474-bb7b-43c9-b861-de58ec4c8928:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e0812474-bb7b-43c9-b861-de58ec4c8928
---

# Instrucoes

ORIGEM: ordem do dono em 2026-08-31 ("completar os dossies"). Medido nesta data: o `REGISTRY`
tem 80 claims e `research/evidencias/brain/` tem 70 dossies de claim (mais 13 de retratacao).
A diferenca sao 10, e esta tarefa cobre 8 deles.

OS DOIS QUE FICAM DE FORA, e por que: `C-012` e `C-013` estao sob CONTRADICAO VIVA do proprio
`REGISTRY` — a prosa da fronteira F-02 diz "Claims retratados: C-012, C-013" e a tabela diz
`retracted` e `partial`. Esta registrado em `OP-020` desde 2026-08-12 e o criterio de morte de
la e explicito: escolher entre as duas afirmacoes e revisao cientifica do dono, nao conserto de
registro. Preparar dossie para eles agora transcreveria uma das duas versoes e daria a
aparencia de que a escolha foi feita. NAO os prepare.

FERRAMENTA, um ato so por claim:
`node research/ferramentas/migrar.js prepare-claim --claim C-0XX --tipo-enunciado <t> --rigor <R> --originalidade <o> --modos <m1,m2>`.
Ela le o `REGISTRY`, escreve o dossie em `research/evidencias/brain/C-0XX/evidencia.md`, grava
os tres digests legados e ACRESCENTA a linha em `research/migracao/propriedade.md`. Conferido
em 2026-08-31: a ferramenta funciona (`compare-claim --claim C-097` devolve `ok: true`).

COMO DERIVAR A CLASSIFICACAO, e o limite dela: o vocabulario esta em
`research/taxonomia/enunciados.md` e `research/taxonomia/estados.md`. Derive do que a celula do
`REGISTRY` declara e do artefato que ela cita — nao do que voce acha que o claim deveria ser.
Dois avisos medidos: (1) `C-112` nasceu em 2026-08-21 da divisao de `C-097` e e `no_go`
(barreira espectral para SRGs cospectrais de mesmos parametros), com `depende_de C-097` — o
escopo correto esta na celula, ja corrigido, e e mais estreito que o enunciado antigo;
(2) `C-020` teve a celula `Evidencia` reescrita em 2026-08-21 e o achado 3 de `RC-C-020`
continua de pe: o verbo "governa" afirma causalidade que evidencia de correlacao nao autoriza —
isso limita `estado_epistemico`, e esta escrito na propria celula.

HARNESS, e o limite dele NESTA tarefa: `research/ferramentas/harness/motor.py` confere claim
dando o estado da arte como `corpus` e o claim como `destino`, e `no_verified_path` e candidato
a retratacao. Isso vale, e NAO e desta tarefa: preparar e TRANSCREVER o legado verbatim, e um
veredito do harness nao pode mudar o que se transcreve — mudaria, e ai a fase `preparada`
deixaria de ser verbatim. Se voce rodar por conta propria e der `no_verified_path` em algum dos
8, registre como oportunidade e seja explicito que e relativo ao corpus declarado; a decisao de
retratar e de outro papel, na fase `migrada`.

ENTRADAS POR CAMINHO: `fontes-legadas/brain/REGISTRY.md` (as 8 linhas);
`research/schemas/evidencia.schema.md`; `research/taxonomia/enunciados.md`;
`research/taxonomia/estados.md`; os pareceres `research/revisoes/RC-C-020-*.md` e
`RC-C-043-*.md`, que estao `resolvida` e cujas notas de encerramento dizem o que ficou de pe.

O QUE NAO FAZER: nao preparar `C-012` nem `C-013`; nao mudar fase para `migrada`; nao completar
as 7 secoes (isto e preparacao, e a fase `preparada` e transcricao — completar e o objeto da
tarefa piloto de `C-074`); nao escrever em `fontes-legadas/`; nao promover nem retratar nada.

CRITERIO DE ACEITACAO: a entrega lista, claim a claim, a classificacao escolhida e de ONDE ela
foi derivada; traz a saida de `compare-claim` para cada um dos preparados; nomeia as pendencias
que sobraram; e fecha com `validar.js` passando.

REENTREGA (remontagem de 2026-10-05, etapa 0 por agente-4). O escopo foi fixado pelo diretor (agente-3) no evento 000010 desta tarefa, congelado em arquivos/: (1) os 5 dossies ja preparados (C-043, C-092, C-093, C-094, C-112) ficam como estao, com compare-claim reexecutado; (2) C-083 e C-044 continuam pendencias nomeadas, mas com o motivo correto: artefatos recuperaveis em 329f324e^, derivacao delegada a T-193 - remover 'ausente do disco'/'nenhum artefato existe em disco' de resultado.md e classificacao-derivada.tsv; (3) responder aos achados 2, 3 e 4 de RC-T-127; (4) C-020 segue fora desta tarefa, e o diretorio research/evidencias/brain/C-020/ precisa ter destino declarado na entrega. NAO derivar rigor nem modo_sustentacao de C-083 ou C-044 nesta tarefa, e NAO executar prepare-claim para nenhum claim: os 5 dossies ja existem e a reentrega e de texto e de conferencia.

NOTAS MEDIDAS NA MONTAGEM (2026-10-05, no repositorio, antes do congelamento; o executor as usa como dado e pode tentar refuta-las pelo que o bundle traz):

N1. Digest LF dos 5 dossies, por `tr -d '\r' < research/evidencias/brain/<C>/evidencia.md | sha256sum`: C-043 3762ff17ee2579c7995baac9da3a2e5d2085ed5e0e0023861eb6f6333d979fdc; C-092 61998ba773e8defab4478d1e41344e433b0f0f1d3636870fdb22da9d02dccee2; C-093 8207e83d4327db3e15adacc680861151f777ab49c6a27b95043de5c4aa889ffc; C-094 66108f50d2b8abd9108bf24747f90acd6b9de532906faaa8d24c7f4b9cfa1cb5; C-112 68cf2a175f5f6fd1f543a6ea9bc0b0a014d3278134601707e44f19415e321690. Sao os mesmos cinco valores da secao 1 da entrega anterior (RES-T-127, congelada).

N2. `grep -n "^| C-[0-9]" research/migracao/propriedade.md` devolve 75 linhas; C-043, C-092, C-093, C-094 e C-112 estao nas linhas 701 a 705. `grep -c "C-020" research/migracao/propriedade.md` devolve 0.

N3. `ls research/evidencias/brain/C-020/` devolve evidencia.md (10578 bytes) e evidencia.log.md. O log tem 4 entradas: 1 = criacao por prepare-claim em 2026-09-06 (origem T-127); 2, 3 e 4 = T-175, 2026-09-10 (estado_epistemico rebaixado a apoiado_parcialmente, tipo hipotese_experimental e rigor R2 mantidos, e duas correcoes de texto). `grep -m1 estado_operacional research/tarefas/T-175/tarefa.md` devolve concluida. `grep -m1 '^estado:'` devolve encerrada para OP-627 e aceita para OP-629 (sem tarefa). T-175/tarefa.md, T-175/outbox/resultado.md, OP-627 e OP-629 estao congelados em arquivos/.

N4. `git ls-tree -r --name-only 329f324e^` (329f324e^ = 4dcad5c430476578a5aa6779f8776a7ff8592e62; 13512 caminhos) lista, por nome de arquivo, os 8 artefatos que o manifesto anterior declarou nao resolvidos: np_cm_transition.cpp (legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/ e legacy/labs/curvas_elipticas_schoof/codigo/); resultados_np_cm_transition_2026-05-15.md; auditoria_r_crivo.cpp (legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/); CONJECTURA_REPULSAO_FORMAL.md (legacy/labs_archive/ramsey_paley_clique/docs/); 08_super_chebyshev_bounds.py, 16_kummer_cumulative_valuation.py e 19_squarefree_binomial_density.py (cada um em legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/ e em legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/); TEOREMA_COMPLETUDE.md (legacy/labs_archive/ramsey_isomorfismo_5v/). Nenhum foi lido nesta montagem: so a existencia do caminho na arvore foi medida. C-044 nao cita caminho.

N5. Erro do manifesto anterior achado nesta montagem: resultados_np_cm_transition_2026-05-15.md esta HOJE em disco em fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/ (`ls` devolve 4557 bytes; `git log` mostra a entrada no commit e11181c3, 2026-08-26) e e entidade declarada PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15, fase validada (propriedade.md linha 244). A linha do manifesto anterior que dizia 'zero ocorrencias sob fontes-legadas/ em 2026-09-01' para esse arquivo estava errada. Ele so interessa a C-020, que nao e desta tarefa; nao foi incorporado.

N6. `grep -m1 estado_operacional`: T-160 falhou; T-193 bloqueada. `grep -m1 '^estado:'`: OP-742 em_tarefa, OP-768 aceita, OP-576 aceita.

N7. `grep -n` no resultado anterior devolve 'ausente do disco' na linha 194 e 'nenhum artefato existe em disco' na linha 321; em classificacao-derivada.tsv a linha 5 e a de C-083. O executor confere de novo com busca-literal.js e procura variantes (por exemplo 'nao existe em lugar nenhum', '8 de 8') antes de declarar a limpeza feita.

N8. O bundle anterior (bundle:357c320a-5efc-4640-af0a-55ff7b0b1d29, 2026-09-02) e o manifesto de montagem dele foram movidos para o scratchpad de agente-4; estao rastreados em git (ultimo commit 2f96a22c).

CRITERIO DE ACEITACAO DA REENTREGA (medir, nao concordar): (a) saida integral de `node research/ferramentas/migrar.js compare-claim --claim <C>` reexecutada para os 5, gravada em outbox/tabelas/compare-claim.json, e digests LF reconferidos contra N1; (b) resultado.md e classificacao-derivada.tsv sem afirmacao de ausencia generalizada: toda afirmacao de ausencia diz o que foi medido e onde (zero ocorrencias sob fontes-legadas/ em 2026-09-01; caminho presente em 329f324e^ por N4; o erro de N5), com a busca-literal que confere que nao sobrou variante; (c) para cada achado 2, 3 e 4 de RC-T-127, o que mudou e em que secao; (d) destino declarado do diretorio research/evidencias/brain/C-020/, dizendo o que esta medido em N3 e o que falta (linha em propriedade.md, porta de retirada de OP-629); (e) `npm run research:preflight` rodado no fecho, com a saida exata. A pendencia de C-083 e C-044 sai com motivo 'derivacao delegada a T-193 (bloqueada por OP-768)'; se o executor achar no bundle razao para outro motivo, escreve a razao e nao deriva os campos.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` -> `fontes-legadas/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` (sha256 `3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
