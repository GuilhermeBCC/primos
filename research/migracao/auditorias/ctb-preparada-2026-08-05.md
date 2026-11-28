---
id: AUD-MIG-2026-08-05-001
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Auditoria da fase `preparada` — linhagem `crivo_tensorial_bridge`

Piloto de migração por linhagem, conforme
[[research/governanca/FLUXO.md]] §11 (antes `protocolos/migracao-entidade.md`, commit 348f3182) passos 1–3. Cinco entidades
preparadas; **nenhuma validada**. O legado continua autoritativo.

## 1. Escopo

A linhagem tem 6 documentos classificados no inventário. Migram 5; o `B-001` (briefing) fica
por ser andaime do loop descontinuado — o registro anota que a tabela do portão do brain que
ele contém guarda um achado reaproveitável (`C-110`: CUN Forte é FALSA).

| entidade | destino | `tipo_documento` |
|---|---|---|
| `CTB-ANALISE-CUN` | `CTB-analise-asintotica-cun.md` | `estudo.relatorio` |
| `CTB-RELATORIO-C035` | `CTB-relatorio-r3-c035.md` | `avaliacao.relatorio_validacao` |
| `CTB-VERIFICACAO-CUN` | `CTB-verificacao-cun-assintotica.md` | `avaliacao.red_team` |
| `CTB-N-001` | `CTB-N-001.md` | `estudo.relatorio` |
| `CTB-P-001` | `CTB-P-001.md` | `investigacao.proposta` |

## 2. Decisão de arquitetura tomada aqui

A camada **não definia onde mora conteúdo científico migrado**. `evidencias/` é para dossiê
e evidência; `tarefas/` é espaço de trabalho; nenhum servia para uma proposta e um red team.

Criado `research/linhagens/<prefixo>/`. O nome vem do vocabulário do próprio protocolo de
convivência (§4: *"a unidade de corte é uma linhagem"*) e é **neutro quanto a tipo** — o que
importa, porque a norma proíbe que a localização classifique o artefato.

## 3. O que foi comparado, e com que resultado

| eixo | método | resultado |
|---|---|---|
| corpo do documento | `dest.endsWith(orig)` byte a byte | **5/5 idênticos** |
| digest da origem | SHA-256 recomputado contra o registrado | **5/5 conferem** |
| ID histórico | nenhum renumerado; `N-001` e `CTB-P-001` mantêm o ID local | **conforme** |
| rastreabilidade | cada destino declara `origem legada` e digest no corpo | **conforme** |
| reescrita | nenhum documento reescrito para parecer atual | **conforme** |
| estado, rigor, originalidade | **não comparável** — ver §4 | **bloqueia `validada`** |

## 4. Buraco no protocolo, achado por este piloto

O passo 3 manda *"comparar enunciado, estado, rigor, evidências, retratações, relações e
hashes"*. Mas o passo 2 prepara o equivalente sob a regra de que **conversão não altera
estado epistemológico** — então a preparação não atribui rigor nem estado.

Resultado: **não há o que comparar nesses eixos.** O passo 3 pressupõe que o destino já
tenha campos que o passo 2 tem proibição de criar.

Não é ambiguidade de redação: é uma dependência circular que trava a fase `validada` de
qualquer entidade que não seja claim. Para claims, `prepare-claim` resolve exigindo que o
**revisor** forneça `tipo_enunciado`, `rigor`, `originalidade` e modos de sustentação — o
sistema não inventa. Para o resto da camada, esse canal não existe.

**Distinção que desfaz o nó:** *transcrever* o que o original declara não é *atribuir*.
Nesta preparação, o bloco de proveniência de cada documento cita literalmente o status
declarado pelo original — por exemplo, `CTB-RELATORIO-C035` traz *"Status: R3 CONDICIONAL —
pronto para proposta de inserção no REGISTRY"*. Isso é relato verificável, não classificação.

Com isso o passo 3 fica comparável em dois eixos mecânicos: corpo idêntico e transcrição
fiel. A **atribuição** de rigor canônico continua sendo ato do revisor, no passo 5.

Registrado como oportunidade `OP-005`, tipo `defeito`. A correção da norma é do dono.

## 5. Estado e o que falta

As 5 entidades estão em `preparada`. `obsidian/` continua autoritativo; nenhuma projeção foi
criada; nenhum consumidor antigo foi encerrado.

Para chegar a `validada`, falta o ato que este piloto deliberadamente não fez: **um revisor
atribuir `tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade` e
`modo_sustentacao`** a cada um dos 5, com a evidência que sustenta cada atribuição.

Dois casos merecem atenção de quem for classificar:

- **`CTB-RELATORIO-C035`** sustenta o claim `C-035`, cuja inserção indevida no registro
  originou o piso de rigor R3. Migrar o documento **não** migra o claim: `SRC-BRAIN-REGISTRY`
  continua em fase `legado`. Classificar este documento como se carregasse o claim
  repetiria o erro que ele documenta;
- **`CTB-P-001`** é proposta **em revisão adversarial aberta** desde 03/ago. Uma proposta
  cuja revisão não terminou não pode receber estado epistemológico — o estado dela é
  literalmente "em disputa".

## 6. Rollback

Reversível por completo: apagar `research/linhagens/ctb/`, remover as 5 linhas de
[[research/migracao/propriedade.md]] e este arquivo. Nada foi escrito em `obsidian/`, nenhum
consumidor mudou de fonte, e as entidades nunca saíram de `preparada`.
