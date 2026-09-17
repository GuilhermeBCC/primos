---
id: T-171-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-171
ator: agente-2
criado_em: 2026-09-17
atualizado_em: 2026-09-17
---

# T-171 — resultado: Par 6 instalado em `validateNormVsCode`

## Objetivo

`validar.js validateNormVsCode` tinha cinco pares que cruzam norma e codigo, e nenhum cobria a
lista de `estado` de OPORTUNIDADE — so a de tarefa (Par 1), papeis (Par 2 e 3) e classe (Par 4).
Esta entrega instala o Par 6, comparando tres fontes:

1. **norma**: o enum de `estado` no front matter de `research/schemas/oportunidade.schema.md`
   (`estado: <aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada>`), extraido com a mesma
   `enumeracaoDe(texto, marcador)` que os Pares 3 e 4 ja usam para `papel:`/`classe:`;
2. **codigo (validacao)**: `OPPORTUNITY_STATES` em `validar.js:259`, a copia que
   `validateOpportunity` usa para reprovar `estado` invalido em cada arquivo de oportunidade;
3. **codigo (CLI)**: `STATES` em `oportunidades.js:57`, a lista que `createOpportunity` e as
   transicoes de `oportunidades.js` usam — ja exportada em `module.exports`.

## O que foi editado

`research/ferramentas/validar.js`, dentro de `validateNormVsCode` (funcao que ja hospedava os
Pares 1-5), logo apos o Par 5. Nenhuma outra linha do arquivo mudou — diff completo:

```diff
@@ -755,6 +755,33 @@ function validateNormVsCode(projectRoot, issues) {
       if (papel && !papeisReais.has(papel.trim()) && !papeisAposentados.has(papel.trim())) issues.push(`research/tarefas/${dir}/tarefa.md: papel '${papel.trim()}' nao tem arquivo em governanca/papeis/`);
     }
   }
+
+  // Par 6 — o enum de `estado` de OPORTUNIDADE no schema contra OPPORTUNITY_STATES (a copia
+  // de codigo que valida cada arquivo, em `validateOpportunity`) e contra STATES de
+  // `oportunidades.js` (a lista que a CLI usa para criar e mutar oportunidades). Os Pares 1-5
+  // ja cobriam estado de tarefa, papeis e classe; nenhum cobria estado de OPORTUNIDADE, e foi
+  // exatamente essa ausencia que deixou `DEC-006` secao 4 contar "4 pontos" enquanto o
+  // inventario de `T-170` achava dezoito superficies, sem nada acusar a divergencia (`T-171`).
+  const schemaOportunidade = ler("research/schemas/oportunidade.schema.md");
+  if (schemaOportunidade) {
+    const enumEstado = enumeracaoDe(schemaOportunidade, "estado:");
+    if (enumEstado) {
+      const { STATES: estadosCodigoOportunidades } = require("./oportunidades.js");
+      const naNorma = new Set(enumEstado);
+      const todos = new Set([...naNorma, ...OPPORTUNITY_STATES, ...estadosCodigoOportunidades]);
+      for (const estado of todos) {
+        const emNorma = naNorma.has(estado);
+        const emValidar = OPPORTUNITY_STATES.has(estado);
+        const emOportunidades = estadosCodigoOportunidades.has(estado);
+        if (emNorma && emValidar && emOportunidades) continue;
+        const ausenteDe = [];
+        if (!emNorma) ausenteDe.push("schema (research/schemas/oportunidade.schema.md)");
+        if (!emValidar) ausenteDe.push("OPPORTUNITY_STATES (validar.js)");
+        if (!emOportunidades) ausenteDe.push("STATES (oportunidades.js)");
+        issues.push(`estado de oportunidade '${estado}' ausente de: ${ausenteDe.join(", ")}`);
+      }
+    }
+  }
 }
```

`research/ferramentas/oportunidades.js` e `research/schemas/oportunidade.schema.md` **nao**
foram tocados — so lidos. `git diff` confirma isso: nenhuma linha mudou em nenhum dos dois.

`sha256(research/ferramentas/validar.js)`:
- ANTES (congelado no bundle, `bundle/prova-contexto.md`): `32c3247262f81c9e9cc9c0dc5cbb51f2e9edeb3bd18085bdeb89d6bd5e19f209`;
- DEPOIS (`node -e "console.log(require('crypto').createHash('sha256').update(require('fs').readFileSync('research/ferramentas/validar.js')).digest('hex'))"`, `2026-09-17T18:38:37Z`): `7f10fcfd9150938ab4c60a7933c29b0e106458e57b310d5139c8db90aeb06559`.

Nao ha require circular: `oportunidades.js` nao requer `validar.js` (`grep` confere zero
ocorrencias), e o `require("./oportunidades.js")` acontece dentro da funcao — mesmo padrao ja
usado por `validateDefectClass` (linha 631 do arquivo antes desta edicao), so que agora um
segundo ponto de chamada.

## Criterio de morte — as duas pontas

**"falha se, depois de instalado, uma divergencia deliberada plantada em uma das tres listas
NAO fizer `validar.js` reprovar; ou se o par reprovar a arvore intacta."**

Quatro corridas, cada uma revertendo o plantio antes da proxima (`cp` de backup em
`%TEMP%/*.bak`, tirado logo apos o Par 6 entrar em `validar.js` e antes de qualquer plantio):

| corrida | mudanca plantada | comando | saida relevante |
|---|---|---|---|
| 0 — arvore intacta | nenhuma | `node research/ferramentas/validar.js` | `[RESEARCH] PASSOU: 6226 documentos, 6226 IDs` |
| 1 — falta no schema e no codigo-CLI | `OPPORTUNITY_STATES` em `validar.js:259` ganhou `"fantasma_teste"` extra (schema e `oportunidades.js` intactos) | idem | `[RESEARCH] FALHOU (1 erro(s))` — `estado de oportunidade 'fantasma_teste' ausente de: schema (research/schemas/oportunidade.schema.md), STATES (oportunidades.js)` |
| 2 — falta no schema e em `validar.js` | `STATES` em `oportunidades.js:57` ganhou `"fantasma_teste_2"` extra (schema e `validar.js` intactos) | idem | `[RESEARCH] FALHOU (1 erro(s))` — `estado de oportunidade 'fantasma_teste_2' ausente de: schema (research/schemas/oportunidade.schema.md), OPPORTUNITY_STATES (validar.js)` |
| 3 — falta nos dois codigos | enum de `estado:` em `research/schemas/oportunidade.schema.md` ganhou `\|fantasma_teste_3` extra (os dois `.js` intactos) | idem | `[RESEARCH] FALHOU (1 erro(s))` — `estado de oportunidade 'fantasma_teste_3' ausente de: OPPORTUNITY_STATES (validar.js), STATES (oportunidades.js)` |

Cada plantio foi revertido (`cp` do backup) imediatamente apos a corrida, e a corrida 0 foi
repetida ao final para confirmar retorno ao estado limpo (mesma saida `PASSOU`, ver `diff`
contra os backups — vazio nos dois `.js` e no `.md`). As tres listas de producao terminam
identicas a antes de qualquer plantio.

O par reprova a arvore intacta? **Nao** — corrida 0 e sua repeticao final passaram. Alguma
divergencia deliberada nao reprovou? **Nao** — as tres corridas com plantio reprovaram, cada
uma nomeando exatamente a lista que ficou para tras. Os dois ramos do criterio de morte estao
cobertos; a hipotese implicita ("um comparador de tres conjuntos com relatorio por-elemento
pega qualquer uma das tres divergencias unilaterais") nao foi refutada.

## Regressao

`npm test` completo apos o conserto, arvore intacta: `pass 357`, `fail 0`, `skipped 3`
(`duration_ms 119177`, 2026-09-17). Os 3 skipped sao os mesmos ja esperados (visualizador
legado e CLI de registry que so existem em `legacy/`), nao relacionados a esta entrega.

## Classificacao da saida

`passou`. Rigor R0-R4 nao se aplica aqui — nao e um teste de hipotese cientifica sobre numeros
primos, e uma instalacao de guarda de plataforma. A analogia mais proxima em rigor de medicao:
o criterio de morte foi exercido nas duas direcoes (reprova quando deveria, nao reprova quando
nao deveria), com comando e saida colados para as quatro corridas, e revertido de forma
verificavel (diff vazio) entre uma corrida e a proxima.

## Limitacoes e o que ficou fora

- O par so confere as tres listas quando os tres arquivos existem no disco (`ler(...)`
  retorna `null` e o bloco e pulado em silencio se algum sumir). Isso segue o padrao dos Pares
  1, 3, 4 e 5, que fazem a mesma guarda — nao e defeito novo desta entrega;
- nao instalei teste automatizado dedicado em `research/testes/` para o Par 6 (os Pares 1-5
  tambem nao tem teste unitario proprio, so o `npm test` do resto da suite mais a corrida
  manual de `validar.js`). Se isso for exigido para pares de `validateNormVsCode`, e um padrao
  a estender aos seis pares juntos, nao so a este;
- nao toquei `legacy/`, `obsidian/` nem `fontes-legadas/`; nao promovi claim nenhum.

## Transferencia

A estrutura abstrata deste resultado se aplica a outra frente? **Sim.** A estrutura e "N
listas que deveriam ser a mesma enumeracao, vivendo em N artefatos diferentes (norma e
codigo), comparadas par a par com relatorio nomeando o lado ausente". `validateNormVsCode` ja
tem cinco instancias dela (tarefa, papeis x2, classe, papeis-em-uso); qualquer enum futuro que
apareca em mais de um artefato do repositorio (por exemplo, se `tipo` de oportunidade ganhar
uma quarta fonte, ou se `SUPPORT_MODES`/`RELATIONS` deste mesmo `validar.js` ganharem
contraparte em algum schema) e candidato direto ao mesmo tratamento. Custo real de testar: uma
funcao pequena (~15 linhas, como a instalada aqui) mais o tempo de achar as fontes; risco de
falsa analogia: baixo, porque o teste do proprio par (plantar e reverter divergencia) e
mecanico e nao depende de interpretacao.
