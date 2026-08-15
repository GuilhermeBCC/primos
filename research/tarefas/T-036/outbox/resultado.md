---
id: resultado.T-036
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa: T-036
papel: montador-contexto
ator: agente-1
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# T-036 — resultado

Ato 1 da migração da linhagem `generalizacao_ruido_central` sob o prefixo **GRC**: 1 documento
preparado para a fase `preparada`, inteiramente dentro da `outbox/`. O ato 2 (`aplicar`) não é
meu e não foi rodado.

## O que foi medido

**Os oito critérios de aceitação, todos conferidos:**

1. `outbox/lista-grc.jsonl` derivada, **três digests/contagens batendo** com os
   pré-registrados: origem `2ffaa58f…` (13.125 B / 27 linhas), derivada `03741e1d…`
   (463 B / 1 linha), comando imprimindo `1`. Uma população só;
2. corpo verbatim: `dest.endsWith(orig)` = **true**, 1 de 1, contra a cópia congelada;
3. digest da origem `adcffbf209381038b9c3d785b0f846d06492135fa659040d5921227095a8c897`
   (2.490 B) registrado e conferido. Medi **também** o caminho legado vivo, separadamente:
   igual ao congelado — o snapshot não deslizou entre montagem e execução;
4. ID final `GRC-01-modelo-ruido-k-central`, idêntico ao pré-medido. Nada renumerado;
5. nenhum campo epistemológico atribuído. `tipo_documento: formal.modelo_teorico` veio da
   linha da lista; `estado_documental: em_revisao` é estado documental, não epistemológico;
6. nada escrito fora da `outbox/`, nada em `obsidian/`. `--destino` usado; `aplicar` não;
7. auditoria em `outbox/auditoria-fidelidade-grc.md`, com destino canônico declarado
   (`research/migracao/auditorias/grc-preparada-2026-08-15.md`);
8. este documento.

## O conflito da lista, e o que fiz

A lista bruta `fatia-pequena-manual.jsonl` cobre **seis populações** — 27 linhas, 20
`migrar=sim`, espalhadas por `obsidian/artigos/`, `obsidian/engenharia/` e cinco labs. **Uma**
é deste lab. Apontar `--lista` para ela falharia (`OP-048`), e `--aceitar-multi-populacao`
prepararia quatro labs alheios e dois diretórios de artigos sob o prefixo `GRC`.

Fiz o que a montagem pré-registrou: derivei `outbox/lista-grc.jsonl` pelo filtro exato
(`caminho` contém `/generalizacao_ruido_central/` **e** `migrar === "sim"`), copiando a linha
verbatim, e conferi os três digests/contagens **antes** de rodar a ferramenta. Não passei
`--aceitar-multi-populacao`.

## A lista vazia de declarações transcritas — verdade conferida, não defeito

`transcrever()` devolveu **0 declarações**, e o preparado diz *"o original declara: nada sobre
status ou rigor"*. Conferi: a origem não tem front matter e não traz `Status:`, `Nível:`,
`Rigor:` nem `Validade:` — abre direto no `# Generalização do Ruído Central…`. **É verdade
medida**, não a transcrição de menos de `OP-039`.

## Portão de precedência — a transcrição NÃO afirma novidade

O resultado do portão veio vinculante da montagem, e nada nesta execução o contradiz:

- **`C-091` está confirmado (30/mai)** e **é exatamente a lei que o §1 do documento reata como
  premissa** — `ln A_n ~ C sqrt(2n)`, `C = 1/2 + eta(1/2) ~ 1.1048986`. A ressalva do REGISTRY
  acompanha: constante exata, convergência numérica lenta (`~1.14` em `n <= 3M`, confirmação a
  ~4%). Transcrever não apaga a ressalva;
- **a generalização multinomial JÁ É a linha da proposta `P-007`**, hoje absorvida por
  `LAB-P007-LEI-PARABOLICA-R3`, que se declara sede única. `F-08` mantém aberto *"derivar
  constante de ruído exata para C(mn,n)"*: a linha está viva, a montante. O documento é o
  **pré-registro legado** dessa linha.

Logo: nada aqui vira claim ativo, o legado segue autoritativo, e a hipótese de linearidade
`C_k ~ (k-1)*C` **permanece hipótese** — as constantes `C_3 ~ 2.19`, `C_4 ~ 3.26`,
`C_5 ~ 3.96`, `C_6 ~ 4.92` do §3 são fits em `N = 10.000`, sem forma fechada, e não aparecem
em `REGISTRY`/`STATE`/`RETRACTIONS`. Ausência de precedente **não** prova originalidade; aqui
a presença de `C-091` + `P-007` já decidiu a questão.

**Ponto para o revisor, transcrito e não promovido:** a frase final do corpo invoca um *"Teorema
Fundamental da Fatoração de blocos binomiais"*. **Não existe teorema confirmado com esse nome**
no REGISTRY — o confirmado é `C-091`, e o Kummer analítico (`C-093`) está 🟡 sub-R3. A frase
entrou **verbatim**, como parte do corpo legado, e não foi promovida a teorema.

## O que NÃO foi medido, e o limite do que afirmo

- **não** verifiquei os enunciados do documento. Transcrição verbatim não testa hipótese —
  daí a isenção de critério de morte registrada em `tarefa.md`;
- **não** classifiquei epistemologicamente, **não** avancei para `validada` nem `migrada`,
  **não** promovi claim. `validada` é ato do integrador sobre a auditoria; `migrada` exige
  classificação canônica por revisor e decisão do dono;
- **não** resolvi a sobreposição `LAB-GENERALIZACAO-RUIDO-CENTRAL` × `LAB-P007-LEI-PARABOLICA-R3`.
  Ela existe e está registrada; resolver é do diretor;
- **não** toquei as outras 12 linhas do lab (`migrar=nao`: andaimes do loop legado). Não há
  decisão do dono pendente sobre elas nesta tarefa;
- a auditoria certifica **fidelidade**, não autoridade.

## Duas oportunidades já abertas se reproduziram aqui

As duas chegaram a esta ordem por `papel_alvo: montador-contexto` declarado. Reproduzi e medi;
**não consertei** — a ferramenta não está nas permissões desta tarefa. Nenhuma é falta de
execução, e nenhuma interrompeu a entrega (não houve divergência de digest ou de corpo).

**`OP-070` — allowlist não prevê o `.log.md`.** Reproduzido literalmente, agora em segundo lab
e segundo prefixo: allowlist de 5 caminhos, 6 arquivos escritos. `validate-outbox` **nega** o
`.log.md` (`OUTBOX_DENIED`) e a ferramenta o grava por `fs` sem consultar o enforcement. É o
residuo previsível que `OP-070` descreve, não escrita avulsa. A segunda ocorrência é o custo
que `OP-070` previa: *"cada tarefa de linhagem futura repete o achado"*.

**`OP-071` — `criado_em` carimba a data da migração.** Reproduzido, e **material neste
documento**. A origem não tem front matter, então `criado_em: 2026-08-15` é a data do ato de
preparação. O efeito é o mesmo que `T-035` mediu e aqui inverte cronologia de novo: o corpo
reata `C-091`, **confirmado em 30/mai**, e é o pré-registro da linha `P-007` — mas o cabeçalho
o data de agosto, **depois** do que ele antecede. Quem for classificar precedência lê a ordem
invertida. Não criei oportunidade nova: `OP-071` já enuncia exatamente isto, com critério de
morte e três saídas; esta é evidência de reincidência para ela.

## Para o `revisor-integrador` (ato 2)

    node research/ferramentas/preparar-linhagem.js aplicar \
      --outbox research/tarefas/T-036/outbox --ator <ele>

E, no mesmo ato, mover `outbox/auditoria-fidelidade-grc.md` para
`research/migracao/auditorias/grc-preparada-2026-08-15.md`. É ele quem reverifica a procedência
contra o legado antes de mover qualquer coisa para a superfície canônica.
