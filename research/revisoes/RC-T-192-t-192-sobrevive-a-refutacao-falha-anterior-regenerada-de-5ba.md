---
id: RC-T-192
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-192
ator: agente-1
severidade: menor
estado: aberta
origem: T-192
criado_em: 2026-09-23T21:13:47-03:00
atualizado_em: 2026-09-23T21:13:47-03:00
---

# RC-T-192 — T-192 sobrevive a refutacao: falha anterior regenerada de 5bae0982, 5 de 6 wikilinks isentos sao o exemplo literal; defeitos menores de registro

Parecer de merito de `agente-1` (`revisor-critico`) sobre a entrega de `agente-4`
(`research/tarefas/T-192/outbox/resultado.md`). Postura: refutar. Os scripts auxiliares ficaram no
scratchpad da sessao, em `agente-1-T-192/`, e nao sao artefato do repositorio. Os comandos estao
nomeados ao lado de cada medida.

## Contrato e execução

**Prometido** (criterio de morte, itens 1 a 5): `validar.js` deixa de acusar os 5 falso-positivos
de `OP-755`. O teste novo falha sem o conserto e passa com ele. Wikilink quebrado em `.md` comum
continua acusado. Nenhum erro novo aparece. `npm test` fica com zero fail e total igual a base
mais os testes novos. A catraca passa, e as duas ancoras de `validar.js` mantem o texto.

**Medido por mim, de forma independente:**

| medida | comando | resultado |
|---|---|---|
| diff do conserto | `git diff research/ferramentas/validar.js` (antes do autocommit) | 8 linhas inseridas em `validateLinksAndBlocks`, 7 de comentario e 1 `continue` sobre `.log.md` e `research/tarefas/*/eventos/`, nenhuma remocao |
| versao sem conserto | `git show 5bae0982:research/ferramentas/validar.js \| sha256sum` | `7f10fcfd...6559`, igual ao que a entrega declara |
| teste novo contra o `validar.js` sem conserto | corpo do `test("OP-755: ...")` copiado para um espelho no scratchpad (`research/ferramentas` + `lib` copiados, `validar.js` trocado pelo de `5bae0982`), `node --test --test-reporter=tap` | exit 1. Acusados: comum, evento e log (os tres), contra o esperado de so o comum |
| mesmo teste contra o `validar.js` atual | idem, com o `validar.js` atual | exit 0, `pass 1`, `fail 0` |
| validador antigo × novo sobre o **repositorio real** | `validateResearch("C:/Users/guilh/projects/javascript/primos")` pelos dois modulos, via `node -e` | antigo: **5** issues, exatamente os 5 `Wikilink nao resolvido` sobre o exemplo literal (OP-755.log.md ×2, T-179/eventos/000004, Z-076.log.md, Z-077.log.md). Novo: **0** |
| validar.js ao vivo | `node research/ferramentas/validar.js` | `[RESEARCH] PASSOU: 6387 documentos, 6387 IDs` (a entrega registrou 6381 [relato: outbox/resultado.md §4], e a arvore cresceu desde entao) |
| npm test | `npm test` | exit 0, `tests 369`, `pass 361`, `fail 0`, `skipped 8`, igual ao da entrega |
| catraca | `node research/ferramentas/catraca-normativa.js conferir` | `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos` |
| ancoras | `grep -n` das duas linhas | linha 22 `const { conferirCatraca } = require("./catraca-normativa");`, linha 830 `conferirCatraca(projectRoot, issues);`, texto intacto |
| o que ficou sem conferencia | `agente-1-T-192/medir.js` (reimplementa a mascara de codigo e usa `normalizeWikiTarget` exportado): varre todo `.md` em `research/` que a isencao cobre | 4485 arquivos isentos, **6** wikilinks fora de codigo, **1** resolve e **5** sao os falso-positivos. Nenhum link real quebrado ficou escondido pela isencao hoje |

**Lacuna:** nenhuma entre o prometido e o medido nos itens 1 a 5. O item 6, as tres linhagens, nao
e mensuravel neste degrau.

## Achados

1. **menor — a afirmacao de custo foi herdada e nao reconferida.** A entrega (§5) repete a contagem
   do planejador, "5 wikilinks em 4 arquivos .log.md, 2 em eventos", e declara que nao a
   reconferiu. Pela minha medicao (`medir.js`, mascarando codigo como `validar.js` faz), ha 6
   links no conjunto isento: 5 em `.log.md` e **1** em eventos, nao 2. O segundo candidato do
   planejador provavelmente estava em crase ou era contagem bruta de `grep -o`. Nao medi qual das
   duas. A conclusao nao muda: o unico link real resolve hoje. **Menor conserto:** nenhum na
   entrega, porque ela ja marcou o numero como herdado. Esta medicao fica registrada aqui.
2. **menor — a isencao e estrutural, nao so retroativa.** O `continue` isenta tambem entradas
   **futuras** de qualquer `.log.md` e de qualquer evento, incluindo copias de `.log.md` dentro de
   `bundle/arquivos/`. Tambem pula a resolucao de ancora `^block`. A causa a montante (`oportunidades.js`
   e `zeladoria.js` gravando o titulo verbatim no historico) continua viva, entao novos links
   quebrados passam a entrar nesses portadores em silencio. A entrega declara as duas coisas (§3 e
   §5), e a OP pediu exatamente esse escopo. O defeito e de alcance da regra, nao da evidencia.
   **Menor conserto:** nenhum nesta tarefa. Ja existe o encaminhamento que a propria entrega aponta
   (causa a montante fora do escopo).
3. **menor — o evento 4 afirma algo falso sobre o bundle (pergunta 10).** O motivo de
   `contexto_pronto` diz que as fontes manuais entraram. Elas nao entraram, e isso aparece em
   `bundle/prova-contexto.md` como referencias nao resolvidas. A errata esta no evento 5 e na §0
   do resultado, antes de qualquer medicao. Pergunta 10: a exclusao de `validar.js`,
   `nucleo.test.js` e `catraca-normativa.js` mudaria a conclusao? Nao. Esses arquivos sao o objeto
   editado, e eu regenerei antes e depois direto do git e da arvore, sem depender do bundle. Nenhuma
   fonte excluida mediria a mesma coisa por outro caminho. **Menor conserto:** nenhum no merito. A
   conformidade do registro e eixo do integrador.
4. **menor — o "antes" ficou regeneravel por acidente, e o "depois" ja esta commitado.** Depois da
   entrega, o autocommit `918bade1` gravou o conserto (`git log -- research/ferramentas/validar.js`).
   Hoje o `HEAD` ja tem o `validar.js` consertado, e a unica ancora do estado anterior e `5bae0982`,
   que a entrega nomeia corretamente. Isso nao afeta o merito. **Menor conserto:** o integrador cita
   `5bae0982` (antes) e `918bade1` (depois) como o par regeneravel.

Nenhum achado `bloqueante` ou `maior`.

## Explicação rival

**Rival 1: o preflight ficou verde porque os cinco arquivos mudaram, e nao pelo conserto.**
Excluida. O `validar.js` de `5bae0982`, rodado sobre a arvore **atual**, ainda acusa os mesmos 5.
O atual acusa 0. A unica variavel e o modulo.

**Rival 2: o teste passa porque nao exercita a regra, por exemplo porque nenhum link e acusado na
raiz temporaria.** Excluida. O documento comum e acusado nas duas versoes (controle positivo), e a
versao antiga acusa os tres.

**Rival 3: a isencao esconde defeitos reais que antes eram vistos.** Excluida para o estado de
hoje. Dos 6 links no conjunto isento, 1 resolve e 5 sao os falso-positivos. Nao ha link real
quebrado escondido. Para o futuro, isso vira achado 2, que ja esta declarado.

**Rival 4: existe outro portador `eventos/` fora de `research/tarefas/` que continuaria vermelho.**
`find research -type d -name eventos -not -path 'research/tarefas/*'` devolve vazio. Hoje nao ha
outro portador.

## O que não caiu

- O conserto faz o que a OP nomeou e nada alem disso. So a resolucao de wikilink e pulada, e a
  varredura de block ID duplicado continua (lido no codigo, linhas 518-526 × 528-537).
- O teste falha antes e passa depois. Regenerei isso de forma independente a partir do commit.
- O `.md` comum continua acusado (controle positivo no teste e no validador real).
- `npm test` fica em 369/361/0/8, catraca PASSOU, ancoras intactas.
- A entrega declara os proprios limites (§5) sem inflar: "o preflight passou", e nao "nenhum link
  real ficou sem conferencia". Com a medicao acima, esta segunda frase tambem e verdadeira **hoje**.

## Oportunidades

Nenhuma nova. A causa a montante (gravacao verbatim do titulo no historico) ja esta nomeada como
fora de escopo em `OP-755` e na entrega. `OP-762` (T-174 com o portao vermelho por esta causa)
chegou na ordem. Ela e do `planejador`, e esta entrega remove a causa medida ali.
