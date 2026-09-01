---
id: research.governanca.fluxo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-09-01
---

# Fluxo Documental de Ponta a Ponta

**Autor intelectual:** Guilherme Farias Lima

## 0. Origem do trabalho

O passo 1 recebe um objetivo. Esta seção diz de onde ele vem — a ponta que `DEC-004` criou ao
tirar o dono do gate, e que até 2026-08-12 não estava escrita aqui.

Não há papel de *scheduler*. O agente acorda sem papel e pede uma ordem:

```
npm run research:despertar -- --ator <ele> --reservar
```

`research/ferramentas/despertar.js` percorre as condições **nesta ordem** e despacha a
primeira atendida. A ordem não é arbitrária: fechar o que já foi pago vem antes de abrir
frente nova, porque entrega parada é estoque em processo.

As dez primeiras linhas são o array `PRIORIDADE` de `despertar.js`, na ordem exata. Ela
estava incompleta até 2026-08-26: faltavam `devolvida` — que é a **primeira** —,
`executando` e `reivindicada`, e a norma punha `contexto_pronto` em #4 quando no código ele
é #7. Norma que erra a ordem de atendimento não descreve a fila, descreve outra.

| # | condição | papel |
|--:|---|---|
| 1 | `devolvida` | o papel escrito na tarefa: consertar defeito formal é do executor |
| 2 | `resultado_entregue` | `revisor-critico` |
| 3 | `em_conformidade` | `revisor-integrador` |
| 4 | `em_revisao` | `revisor-critico` |
| 5 | `executando` | o papel escrito na tarefa — execução abandonada, lease expirada; readquira e retome |
| 6 | `reivindicada` | o papel escrito na tarefa — lease expirada sem transição registrada (pode ser abandono ou execução em curso ainda não escrita na outbox, `OP-376`); confira antes de readquirir |
| 7 | `contexto_pronto` | o papel escrito na tarefa (`agente-cientifico`) |
| 8 | `montando_contexto` | o mesmo papel, e **só o dono vigente**: quem entrou na faixa ou quem registrou a reentrada após 4 h de posse expirada |
| 9 | `criada` | o mesmo papel escrito na tarefa: montar é a etapa 0 dele |
| 10 | `contexto_pendente` | idem |
| 11 | as guardas de separação provam que não sobrou ator elegível | `diretor` — gerar o subator vinculado; ordens servidas sem transição são telemetria, não prova de bloqueio |
| 12 | há tarefa `bloqueada` | `diretor` |
| 13 | falha que o lab ainda não absorveu | `diretor` — registrar técnica descartada |
| 14 | lab aberto sem tarefa viva | `diretor` — formular objeto e traçar plano |
| 15 | oportunidade com `destino: lab` | `curador` |
| 16 | vaga na fila e oportunidade elegível | `planejador` |
| — | nada atende | pare: fila vazia é estado legítimo |

Antes de despachar, o seletor descarta candidatas e registra o motivo em `recusadas`: lease
viva de outro ator, `SEPARACAO_VIOLADA` e `QUORUM_INSUFICIENTE`.

**Uma rodada, uma ordem.** Encadear parece eficiente e destrói a separação de atores, porque
o mesmo agente acaba sendo os três. O contrato completo está em
[[research/governanca/DESPERTAR.md]].

O dono não aparece nesta escada de propósito: por `DEC-004` ele é fonte e veto, não gate. O
que ele cria entra na frente, sem passar pelas cinco perguntas do planejador.

## 1. Montagem

Etapa 0 do papel que vai executar, desde 2026-08-25 — era o papel `montador-contexto`, e a
sequencia nao perdeu passo, so perdeu um handoff (`PAPEIS.md` §8).

1. receber objetivo e identidade da tarefa;
2. resolver namespace e estado canonico;
3. selecionar normas e fontes minimas;
4. registrar conflitos;
5. definir allowlists e contrato de output;
6. congelar digests;
7. emitir bundle e handoff.

## 2. Aceite cientifico

O agente cientifico verifica:

- bundle integro;
- tarefa unica e executavel;
- criterio de morte presente quando aplicavel;
- inputs acessiveis;
- outputs permitidos;
- ausencia de conflito bloqueante.

Se falhar, rejeita antes de tocar dados ou consumir tentativa cientifica.

## 3. Execucao

1. criar run record;
2. executar ground truth;
3. executar protocolo sem respecificar;
4. persistir checkpoints e raw outputs;
5. produzir evidencia e relatorio;
6. classificar anomalias e limitacoes;
7. fechar manifest;
8. entregar ao revisor.

## 3-ter. Quando a ordem nao pode ser cumprida

Limite real — corpus acima do teto de contexto, entrada inexistente, autoridade que o papel
nao tem — nao produz artefato parcial. Produz, nesta ordem: **oportunidade registrada** com a
medicao, e **`bloqueada`** citando-a. Sem a oportunidade a medicao morre dentro da pasta, e
quem for decompor recomeca do zero — foi o que aconteceu com `T-001`, e e por isso que
`BLOQUEIO_SEM_ACHADO` e porta e nao aviso.

A tarefa sai da fila de execucao e vira trabalho do `diretor`. Saidas do bloqueio:
`contexto_pendente` (reescopada) ou `cancelada` (decomposta, as filhas a substituem).

## 3-bis. Revisao critica

Antes da revisao de conformidade, a entrega passa pelo `revisor-critico`, que julga
**merito**: cadeia enunciado-evidencia-conclusao, existencia e adequacao do nulo,
confundidores, criterio de morte aplicado como escrito, e se a linguagem cabe no rigor
declarado. Ele constroi a explicacao rival mais barata e relata o que sobreviveu.

Saida: `avaliacao.revisao_critica` com severidade por achado. Achado `bloqueante` impede
integracao e nao pode ser rebaixado pelo integrador. Protocolo em
[[research/governanca/protocolos/revisao-critica.md]].

## 4. Revisao

O revisor verifica, nesta ordem:

1. proveniencia e hashes;
2. schema;
3. contrato e escopo;
4. ground truth;
5. consistencia entre output e relatorio;
6. controles/red team;
7. linguagem epistemica;
8. originalidade quando pertinente;
9. autorizacao de integracao.

## 5. Integracao

Decisoes validas:

- `accept_delivery`;
- `reject_formal`;
- `reject_operational`;
- `record_scientific_failure`;
- `return_for_formal_fix`.

`escalate_to_owner` deixou de existir (`DEC-004`): o que antes escalaria vira `falhou` com
motivo escrito, mais oportunidade registrada.

Aceite gera exatamente um evento canonico. Projecoes sao atualizadas apenas por
derivacao posterior.

## 6. Pos-condicao

Deve ser possivel responder sem prosa inferida:

- qual bundle governou a execucao;
- qual codigo e input produziram cada output;
- qual evidencia suporta/refuta cada afirmacao;
- quem revisou;
- qual transicao foi integrada;
- quais projecoes derivam dela.
