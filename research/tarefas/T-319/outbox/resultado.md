---
id: T-319-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-319
---

# Resultado T-319 (executor sub-cient-b)

Estado de execucao: `passou` (o criterio de morte e sobre o texto gravado, e esta entrega o oferece ao critico para ataque; nada numerico a medir). Rigor: R1 (edicao de norma, sem prova formal). Nao e claim e nao e promocao. A entrega toca `AGENTS.md`, nivel 3: `concluida` exige 3 linhagens com papel e catraca verde (`FLUXO.md` §14). A ideia, a definicao e a proposta sao do dono e da OP-1051; o executor so escreveu o texto.

## 1. Resposta curta

- A regra esta escrita em cinco lugares, nenhum arquivo novo de norma: `AGENTS.md` §2.13, `FLUXO.md` §1, `diretor.md` §2, `planejador.md` §2 (pergunta 7) e `agente-cientifico.md` §0.2, mais `DEC-015` em `DECISOES.md`.
- `AGENTS.md` §2.0, §2.5, §2.12 e §4 nao foram tocadas. `catraca-normativa.js conferir`: 35 ancoras de nivel 3 intactas, antes e depois.
- Preflight verde (secao 5).
- A regra nao exige decisao humana para abrir linha: o delta e nomeado pelo papel competente (§2.13: a ideia do dono "não é recusada: é posicionada na fronteira antes de ser testada, por quem a recebe, sem esperar por ele").
- Cobranca em codigo nao foi feita: registrada como `OP-1052`.

## 2. O que mudou, arquivo por arquivo

| arquivo | mudanca |
|---|---|
| `AGENTS.md` | §2.13 nova (progresso, fronteira antes do experimento, busca externa antes, prazo, linha nova x linha viva, por que existe e como saber se falhou). Ainda: a faixa de decisoes citada no §1 passa de `DEC-001..013` para `DEC-001..015` (a de `DEC-014` ja estava desatualizada) |
| `research/governanca/FLUXO.md` | um paragrafo em §1, logo abaixo de "Curador, diretor e planejador decidem o que perseguir": onde tarefa e lab nascem, a fronteira vem antes, com ponteiro para §2.13 e `DEC-015`. Sem rito novo alem da referencia |
| `research/governanca/papeis/diretor.md` | §2: ler `fronteira.md` antes da `lab.md`; sem fronteira, formula-la e a primeira entrega; prazo vencido fecha o lab ou troca o alvo; lab vivo escreve na proxima sessao |
| `research/governanca/papeis/planejador.md` | §2: pergunta 7 "qual e o delta sobre o estado da arte, e onde esta a fonte?" (so oportunidade `pesquisa`); "seis perguntas" vira "sete" no titulo e no §4 |
| `research/governanca/papeis/agente-cientifico.md` | §0.2: paragrafo "Busca externa, antes do experimento" (literatura publicada, marcador da §2.11, precedente achado depois vira oportunidade `defeito`) |
| `research/governanca/DECISOES.md` | `DEC-015`, formato de `DEC-014`: palavras verbatim do dono (copiadas de OP-1051), o decidido, o que nao muda, Diretriz 2, risco, como saber se falhou, implementacao |
| `research/oportunidades/OP-1052-...md` | oportunidade `defeito`/`passivo-cientifico`: `validar.js` cobrar `fronteira.md` em lab ativo |

Historico (`historico.js registrar`, `tipo=extensao`, `origem=T-319`): `FLUXO.log.md` entrada 30, `diretor.log.md` 6, `planejador.log.md` 21, `agente-cientifico.log.md` 31, `DECISOES.log.md` 10, `OP-1052-...log.md` 2. `AGENTS.md` fica na raiz, fora de `research/`: `historico.js registrar AGENTS.md` respondeu "historico ausente: AGENTS.log.md — use 'criar'". Nao criei: `FLUXO.md` §9 manda o par `.log.md` so para `.md` sob `research/`, e o motivo da mudanca esta em `DEC-015`.

## 3. O que procurei para tirar, e o que tirei

Comandos: `grep -rn -i "preced" research/governanca/*.md research/governanca/papeis/*.md AGENTS.md` (sem `*.log.md`) e `grep -rn -i "seis perguntas" research/governanca research/ferramentas AGENTS.md`. Achou:

- `agente-cientifico.md` §0.2 e o unico portao de precedencia, interno ao repositorio. Em vez de criar secao, **fundi**: a busca externa entrou como paragrafo do mesmo §0.2, e marcador de leitura e registro de oportunidade reaproveitam §2.11 e §2.9, sem mecanismo novo.
- `revisor-integrador.md` (linhas 311 a 314) e `revisor-critico.md` (linha 73) dizem que ausencia de precedente nao prova originalidade: complementares, nenhum duplica a §2.13.
- "seis perguntas" aparecia em dois lugares de `planejador.md` (titulo do §2 e §4); atualizei os dois em vez de deixar numero velho.

**Tirei: nada.** Nenhuma regra existente ficou redundante com a nova: as de precedencia tratam de ausencia no repositorio, nao do delta publicado. Se o critico achar regra que saia, a pergunta fica aberta (`FLUXO.md` §14, ultimo paragrafo). Isto e leitura da saida dos dois greps, nao varredura exaustiva de redundancia.

## 4. Como a regra pegaria os dois casos do criterio de morte

Texto gravado em `AGENTS.md` §2.13: "Nenhuma linha de pesquisa começa sem arquivo de fronteira: lab, tarefa ou exploração em chat, ideia do dono incluída." e "Sem delta nomeado, a linha não abre."

- **Lab de clique, 2026-10-29.** Foi aberto com `lab.md` e explorado antes de qualquer arquivo de fronteira: a propria `lab.md` tem a secao "Precedência interna (conferida em 2026-10-29, depois dos experimentos)" (OP-1051). Datas que conferi: `git log --diff-filter=A` de `relatorio-2026-10-29.md` da 2026-10-29; `git log -S Hoede` da 2026-11-09 (+11 dias); `literatura-krpan-povh-2026-11-24.md` entrou em 2026-11-24 (+26 dias). Pela §2.13 o lab nao abre sem `fronteira.md` com melhor resultado publicado, problema aberto e delta. `diretor.md` §2 diz: "se o lab não tem, formulá-la é a primeira entrega, antes de qualquer tarefa". E a clausula "Precedente achado depois do trabalho feito é defeito de processo" cobre Hoede-Li e Krpan-Povh.
- **Familia espectral, Zagier 2017.** C-100, C-101 e C-105 nasceram de tarefas de pesquisa. `planejador.md` §2, pergunta 7: "Qual é o delta sobre o estado da arte, e onde está a fonte?"; `agente-cientifico.md` §0.2: "Antes do primeiro experimento de uma linha, busque também a literatura publicada". Ou o delta era nomeado com fonte (a busca chegaria ao Teorema 1 de Zagier 2017) ou a tarefa voltava para detalhamento.

Cobertura: pega os dois **como regra de texto**. Nao mede se o delta escrito seria bom nem se o executor leria a fonte.

## 5. O que rodou

- `node research/ferramentas/catraca-normativa.js conferir`, antes e depois: `[CATRACA] PASSOU: 35 ancoras de nivel 3 intactas em 4 arquivos`.
- `npm run -s research:preflight`: status de saida 0; ultimo bloco `tests 22 / pass 22 / fail 0 / cancelled 0 / skipped 0 / todo 0` (gate de quorum, `research:testes-quorum`).
- `grep -r -l -i -E "fronteira\.md" research/ferramentas research/testes`: zero hits, sem controle positivo. Vale como leitura ("nao achei o termo nessas duas raizes"), nao como prova de ausencia (§2.10).
- `grep -h -E "^originalidade:" research/evidencias/brain/*/evidencia.md | sort | uniq -c`: 69 `nao_avaliada`, 8 `conhecida` (o 69 de 77 citado na §2.13).

## 6. O limite

- E texto de norma. A cobranca depende de quem le; `OP-1052` pede `validar.js`.
- Delta generico (por exemplo, "melhorar cota") passa pelo texto; quem o barra e o critico, nao o codigo.
- Nao medi a leitura da fronteira por agentes nem apliquei a regra a um lab real. O caminho de `fronteira.md` (pasta do lab ou da tarefa) e convencao minha, nao existe em schema.
- A regra pode empurrar pesquisa exploratoria legitima, sem delta publicado, para "instrumento"; dito em `DEC-015` (risco).
- Linha viva: a regra manda escrever a fronteira na proxima sessao; nenhum lab antigo para.
- `curador.md` nao foi tocado (fora da lista da tarefa): lab novo pode nascer sem fronteira ate o diretor receber a ordem; o diretor e quem a formula.
