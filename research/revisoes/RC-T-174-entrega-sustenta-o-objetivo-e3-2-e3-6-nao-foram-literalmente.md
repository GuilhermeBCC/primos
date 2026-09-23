---
id: RC-T-174
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-174
ator: agente-2
severidade: menor
estado: resolvida
origem: T-174/outbox/resultado.md
criado_em: 2026-09-17T21:32:32-03:00
atualizado_em: 2026-09-23T20:54:44-03:00
---

# RC-T-174 — entrega sustenta o objetivo; E3.2-E3.6 nao foram literalmente reexecutados contra o codigo anterior

## Contrato e execução

T-174 promete: `despertar.js` serve a etapa elegível da frente admitida antes de todas as
faixas (inclusive zeladoria), para tarefa não terminal (qualquer estado, inclusive
`bloqueada`) e para tarefa terminal (lab ao `diretor`), sem contador de vez, sem alternância
e sem estado persistido fora da pasta da tarefa da frente; com o arquivo ausente, o
comportamento é idêntico ao atual.

O que o artefato mede: três funções novas (`frenteAdmitida`, `registrarPiloto`,
`servirEtapaDaFrente`) e um bloco de 9 linhas em `selecionar` antes do guard de zeladoria —
[LIDO — diff completo em `outbox/resultado.md` §3, texto integral]. Verifiquei cada
afirmação contra o código vivo, não contra a prosa da entrega:

- `frenteAdmitida`/`servirEtapaDaFrente` existem em `research/ferramentas/despertar.js`
  (`grep -c frenteAdmitida` = 3, `grep -c "function servirEtapaDaFrente"` = 1);
- `npm test` reproduzido por mim: `tests 368 / pass 365 / fail 0 / skipped 3`, saída 0 —
  bate exatamente com o número que a entrega declara;
- os 8 testes de `research/testes/frente-cientifica.test.js` reproduzidos por mim,
  isoladamente: 8/8 passam;
- item 6 do critério de morte (nada em `research/governanca/`, `PRIORIDADE` ou linha 0 da
  zeladoria): conferido por `git diff 31a9b3fc HEAD -- research/governanca/` — há mudança em
  `agente-cientifico.md`, mas o commit que a introduz (`4be3a26f`, 2026-09-15 16:36) é
  anterior ao commit-base declarado e não aparece no diff de `outbox/resultado.md` §3; não é
  efeito desta entrega;
- item 8 (rondas ≤ 12): `contar-rondas.js` é hardcoded para `T-108/T-109/T-148` e não aceita
  `--tarefa` — a entrega está certa ao dizer que não pode rodá-lo contra T-174. Contei à mão
  pelos 8 eventos em `T-174/eventos/`: 6 do mesmo ator (`agente-3`) seguidos de 1 meu — muito
  abaixo de 12 mesmo por uma leitura conservadora da heurística;
- o ramo `bloqueada`/terminal de `servirEtapaDaFrente` **não** filtra por
  `congelamentoPesquisaAtivo` (só o ramo que chama `selecionar` recursivamente herda o
  filtro) — conferido lendo `bloqueadasElegiveis` (só recusa por `OP-378` quando é a causa do
  próprio bloqueio, não por classe `pesquisa` congelada em geral) e o ramo terminal (nenhuma
  chamada a `congelamentoPesquisaAtivo`). A entrega já declara isto em `outbox/resultado.md`
  §7 como "deliberado... fica registrado como leitura não coberta por teste" — não é
  omissão, é divulgação.

## Achados

1. **[menor]** Para E3.2–E3.6 a entrega não roda o teste real contra o código anterior (só
   fez isso para E3.1, via script equivalente). Para E3.2–E3.6 o argumento é estrutural:
   "`frenteAdmitida` não existe no commit-base, logo o caminho que a testa não pode ser
   alcançado". Conferi esse argumento no próprio código antigo (`c6a45914`): quando
   `tarefaAlvo` aponta para uma tarefa `bloqueada` ou terminal, o `selecionar` antigo cai no
   bloco final `if (tarefaAlvo) { ...; return { ordem: null, recusadas }; }` — nunca produz
   ordem de `diretor` nem serve lab. O argumento estrutural é sólido e eu o verifiquei de
   forma independente, mas o critério de morte item 2 e a instrução E3 pedem literalmente "a
   entrega mostra a saída do teste com e sem o conserto" para **cada** teste, e isso não
   aconteceu para 5 dos 8. Não muda a conclusão — só o rigor da evidência apresentada.
   Menor conserto: rodar (ou já ter rodado, e só colar a saída) os 5 testes restantes contra
   uma cópia do `despertar.js` do commit-base, do mesmo jeito que E3.1 e `prepararComparacao`
   já fazem no arquivo de teste.
2. **[menor]** `outbox/resultado.md` cita dois commits-base diferentes para o mesmo diff:
   `31a9b3fc` na §3 (diff completo) e `c6a45914` na §6 (comparação dos testes). Os dois
   antecedem `frenteAdmitida` (conferido: `grep -c frenteAdmitida` = 0 nos dois), então a
   conclusão não muda, mas é uma inconsistência documental que confunde quem for auditar o
   diff depois.

## Explicação rival

A explicação mais barata para "os 8 testes passam" seria a entrega ter afrouxado alguma
guarda existente (separação, lease, congelamento) para fazer os cenários passarem sem
implementar a precedência de fato — por exemplo, se `servirEtapaDaFrente` ignorasse lease ou
separação para "garantir" que a frente seja servida. Não é o caso: os ramos `bloqueada` e
`PRIORIDADE` reaproveitam `bloqueadasElegiveis`/`servirBloqueada` e a chamada recursiva a
`selecionar` sem duplicar nem afrouxar guarda nenhuma — E3.2, E3.3, E3.4 e E3.5 justamente
testam que a separação, a lease e a guarda de auto-bloqueio continuam valendo dentro da
frente. Excluída pela leitura direta do diff.

## O que não caiu

O objetivo central — frente servida antes de todas as faixas, nos três ramos (estado comum,
`bloqueada`, terminal), sem estado global, com paridade total quando o arquivo está ausente —
sobrevive. Reproduzi de forma independente: `npm test` verde (365/365, 3 skipped, igual ao
declarado), os 8 testes de E3 passam isolados, o argumento de impossibilidade estrutural para
E3.2–E3.6 se sustenta ao ler o `selecionar` antigo, nenhum arquivo em `research/governanca/`
foi tocado por esta entrega, `PRIORIDADE` e a zeladoria não mudaram, e as rondas da tarefa
estão muito abaixo do teto de 12. A divulgação da lacuna de `congelamentoPesquisaAtivo`
(OP-378) na seção 7 é o comportamento correto do papel — declarar, não esconder — e por isso
não vira achado bloqueante aqui: virou proposta separada (confirmada por mim nesta mesma
rodada e encaminhada como Z-078, roteada para zeladoria por nomear ferramenta do fluxo).

## Oportunidades

Nenhuma nova além da já encaminhada (Z-078, sobre o próprio código desta entrega). O ponto
sobre "não medi a performance da segunda varredura de `listTasks`/`bloqueadasElegiveis`
dentro de `servirEtapaDaFrente`" (resultado.md §7) é registro de decisão de implementação já
próprio, não achado — concordo com a nota da entrega de que não pertence a oportunidade
separada.
