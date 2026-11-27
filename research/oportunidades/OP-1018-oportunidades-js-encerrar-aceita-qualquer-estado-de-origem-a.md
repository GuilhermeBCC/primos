---
id: OP-1018
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-305 e T-306 (integrador encerrou OP-1010, OP-1012, OP-1000, OP-982 a partir de aberta; medido por grep estado nos .md e leitura de oportunidades.js:378-410)
papel_alvo: zelador
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1018 — oportunidades.js encerrar aceita qualquer estado de origem (aberta, recusada, sem_desfecho) e nao confere papel, mas protocolo oportunidades.md secao 5 so tem aceita->encerrada e em_tarefa->encerrada

## Oportunidade

`encerrarOportunidade` (`research/ferramentas/oportunidades.js:378-410`, lido) só recusa `estado: encerrada` e parecer bloqueante; não confere o estado de origem nem o `--papel`. O protocolo (`research/governanca/protocolos/oportunidades.md` §5, lido) lista só `aceita → encerrada` (ato do `revisor-integrador`, com três provas) e `em_tarefa → encerrada`. Em 2026-11-27 os integradores de T-305 e T-306 encerraram OP-1010, OP-1012, OP-1000 e OP-982 a partir de `aberta` (o `grep -m1 '^estado:'` antes do ato deu `aberta` nas quatro; o histórico da OP-1000, entrada 4, mostra o ato), pulando a decisão `aceita` do `planejador` (`DEC-004`).

## Por que vale

Ou a ferramenta está frouxa (e qualquer papel fecha qualquer OP sem decisão do planejador), ou o protocolo está incompleto (e `aberta → encerrada` por artefato é legítimo e só não foi escrito). As duas leituras não podem ficar ao mesmo tempo. Não se decide aqui qual é a certa; quatro encerramentos de hoje dependem da resposta.

## Custo estimado

Baixo: um teste que chama `encerrar` sobre OP `aberta`, `recusada` e `sem_desfecho` e observa se recusa; mais a decisão de norma (planejador, ou dono se tocar `DEC-004`).

## Critério de morte

Morre se o protocolo ou uma decisão vigente já admitir `aberta → encerrada` por artefato (buscar em `research/governanca/decisoes/` e no schema `research/schemas/oportunidade.schema.md`), caso em que o defeito é só de redação do §5.

## Busca de duplicata

`grep -l -E "aberta (→|->) ?encerrada|aberta para encerrada" research/oportunidades/*.md research/zeladoria/*.md` (GNU grep 3.0) achou só `OP-173-*.log.md`, que trata de outra coisa (não lido a fundo). Controle positivo: `grep -l -E "sem_desfecho" research/oportunidades/*.md | wc -l` = 63 pelo mesmo caminho.

## Decisão

**aceita** — 2026-11-27, `planejador-op1018`, para virar a `T-307` com a **leitura C** abaixo.

**Critério (as seis perguntas do papel).** (1) Os critérios estão vivos: o critério de morte desta OP não disparou, medido por `RC-T-307` achado 3 (`grep -rn -E "aberta *(→|->) *encerrada" research/governanca research/schemas research/oportunidades/DEC-*.md` não devolve norma que escreva a aresta; controle positivo `aceita *(→|->) *encerrada` reencontra `oportunidades.md:95`, relato do crítico, não rerodado por mim). (2) Há critério de morte. (3) O artefato existe: `T-307/outbox/` já tem `medir-origem-encerrar.js` e os três diffs, reproduzidos pelo crítico. (4) Duplicata: a busca da OP não achou outra. (5) O conserto está nomeado em duas linhas: uma aresta escrita no §5 e uma guarda no código. (6) Cabe num ciclo, porque o diff estrito da `T-307` já está feito e só muda a constante e a mensagem.

**Fatos, cada um com o comando que o produziu (2026-11-27).**

- Não existe comando que escreva `estado: aceita`: `grep -n -E "aceitar" research/ferramentas/oportunidades.js` devolveu zero linhas, e a mensagem de uso de `node research/ferramentas/oportunidades.js` lista `criar|fila|listar|encerrar|sem-desfecho|aferir|gravar-medicao`. Motor: GNU grep 3.0; denominador: um arquivo; controle positivo: o mesmo `grep` com o padrão `sem-desfecho` acha o subcomando. Registrado como `Z-109`.
- Estados hoje, `grep -l -E '^estado: aberta$'` e `'^estado: aceita$'` sobre `research/oportunidades/OP-*.md` sem `.log.md`: 126 `aberta` e 225 `aceita`, sobre 1017 arquivos [relato: `wc -l` da lista, desta sessão]. O parecer `RC-T-307` mediu 121 e 216 minutos antes; a diferença é fila que andou.
- Prática: das encerradas por `oportunidades.js encerrar`, o crítico estimou por regex que 114 de 317 não têm rastro de aceitação [relato: `RC-T-307` achado 1, `hist.js` do crítico, estimativa e não contagem exata; não reconferi]. Uso a ordem de grandeza (cerca de um terço) e não o valor.
- `createTask` não liga OP a tarefa [relato: `RC-T-307` achado 2, linhas do `tarefas.js` lidas pelo crítico; conferir com `grep -n "oportunidade" research/ferramentas/tarefas.js`].
- A ferramenta no `HEAD` aceitava 5 de 5 origens e não conferia `--papel`: `node research/tarefas/T-307/outbox/codigo/medir-origem-encerrar.js` [relato: `T-307/outbox/resultado.md` §1, reproduzido pelo crítico].

**Por que C, e não A nem B.**

- **A** (só `aceita` e `em_tarefa`) fecha a porta e não abre a que falta: sem `aceitar` por ferramenta, OP `aberta` já resolvida só sai por edição manual de front matter, sem rastro, que é a classe de defeito que `DEC-006` fechou para `em_tarefa`. Bloqueia a prática dominante sem dar saída.
- **B** (qualquer `aberta → encerrada`, sem papel) deixa qualquer papel fechar qualquer OP sem as três provas. É a frouxidão que a OP descreve, só que escrita na norma.
- **C** mantém a prática (OP nasce `aberta` de proposta, tarefa feita à mão a resolve) e a põe sob a mesma barra que `aceita → encerrada` já tem: só o `revisor-integrador`, as três provas de `revisor-integrador.md` §1 (artefato existe no instante; `--motivo` nomeia o comando que reconfere o critério da OP e a saída; quem encerra não produziu o artefato). Não precisa de `aceitar` para funcionar, então não depende de `Z-109`. A decisão `aceita` do `planejador` (`DEC-004`) decide **destino** — se a OP vira tarefa. Encerrar por artefato que já existe não consome ciclo de execução e exige prova que `aceita` não exige; por isso a aresta não contorna a decisão do planejador, e o que ela dispensa é um passo sem informação nova.

**A leitura C que a `T-307` implementa.**

1. Código (`research/ferramentas/oportunidades.js`): `ORIGENS_QUE_ENCERRAM` passa a `{aberta, aceita, em_tarefa}`; `sem_desfecho` e `recusada` continuam sem aresta para `encerrada`; `encerrar` passa a exigir `--papel revisor-integrador` e recusa sem ele (hoje grava `sistema` quando falta). A `T-307` mede, antes de impor o papel nas três origens, quais testes existentes chamam `encerrar` sem `--papel` (`Z-003`, `Z-065`) e ajusta a fixture, nunca a guarda; se a regra de papel para `em_tarefa` colidir com `DEC-007`, declara a colisão e impõe o papel só em `aberta` e `aceita`.
2. Teste: o teste novo da `T-307` passa a cobrir `aberta` como origem **aceita com papel correto**, **recusada sem papel ou com outro papel**, e `sem_desfecho` e `recusada` recusadas; as fixtures `Z-003` e `Z-065` voltam a `aberta` se isso ainda for coerente (o crítico apontou em `RC-T-307` achado 4 que o diff B deixou de declarar o ajuste do teste).
3. **Texto do protocolo `research/governanca/protocolos/oportunidades.md` §5 muda**: a linha de arestas ganha `aberta → encerrada` e o parágrafo "`aceita → encerrada` é ato do `revisor-integrador`" passa a cobrir as duas origens com as mesmas três provas. Eu **não edito** o protocolo. A mudança vai como **diff na `T-307`**, revisada pelo `revisor-critico` e conformada pelo `revisor-integrador`, com entrada no `.log.md` do protocolo. Também `revisor-integrador.md` §1 (depois do item 10) repete a regra e precisa do mesmo ajuste de texto, pelo mesmo rito.
4. Proposta por OP (1000, 982, 1010, 1012): a nota datada que `T-307` propôs vale, citando `RC-T-307` achados 1 e 2. Sob C as quatro passam a caber numa aresta escrita, desde que as três provas se sustentem; **não se registra `aceita` retroativa** (seria edição sem ferramenta). `OP-1010` precisa de reconferência do critério por comando próprio do integrador (a prova 2 foi a suíte, não o critério). `OP-1000` fica à parte: o critério de morte dela disparou e `revisor-integrador.md` diz que esse rótulo é decisão de norma ainda aberta; C não resolve isso.

**É do dono?** Não, e não decido por ele. Confronto: `escalada-ao-dono.md` §1 tem o item 1 ("mudar norma") **derrubado por `DEC-009` §4**, e o texto vigente é que protocolo e papel se editam pelo fluxo, com tarefa, parecer de mérito, parecer de conformidade e histórico; os itens 2 a 5 não tocam isto (nem `legacy/`, nem originalidade, nem intenção irreconstruível). `AGENTS.md` §2.5: encerrar OP não é promoção ao canônico e C não enfraquece nenhuma das quatro condições — ao contrário, passa a exigir de `aberta → encerrada` as provas de `aceita → encerrada`. A catraca de `DEC-010` pode tratar o protocolo como norma de nível acima do mínimo: **não li `DEC-010` nem rodei a catraca**, então a `T-307` deve conferir o nível do protocolo e o quórum exigido antes de entregar, e o `revisor-integrador` rodar `npm run research:preflight`. Se a catraca ou o crítico entenderem que C *enfraquece* algo, esta decisão cai e a `T-307` volta a A com a escalada ao dono. O dono pode reverter C a qualquer momento (`DEC-004`).

**Consequência registrada.** `Z-109` (ferramenta `aceitar` e vínculo OP→tarefa em `create`) e `OP-1019` (enunciado de `C-091` no REGISTRY legado, continuação de `OP-982`) saem desta decisão como itens separados; nenhuma bloqueia a `T-307`.
