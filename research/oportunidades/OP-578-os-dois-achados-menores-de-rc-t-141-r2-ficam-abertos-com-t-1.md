---
id: OP-578
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-141 (rito, revisor-integrador agente-1, ao atestar conformidade)
papel_alvo: agente-cientifico
criado_em: 2026-09-03
atualizado_em: 2026-09-23
---

# OP-578 — os dois achados menores de RC-T-141-r2 ficam abertos com T-141 concluida e perdem rota: o 1.582 da secao 3 e 1.584 pela aspa que a propria entrega documenta, e a ambiguidade e 19 de 43 por arquivo e nao 20 de 44 por token

## Oportunidade

Os dois achados **menores** de `RC-T-141-r2` (`estado: aberta`) são defeitos reais e medidos
contra a entrega de `T-141`, e nenhum deles tem rota depois que a tarefa fecha: parecer `menor`
aberto não bloqueia a conformidade, e nenhum degrau do fluxo serve parecer aberto a ator nenhum
depois de `concluida`. A frase falseável: **os dois achados se corrigem editando apenas
`outbox/codigo/medir-artefatos-citados.js` e o texto que cita os números afetados, sem que
nenhuma contagem de decisão de `T-141` mude.**

## Por que vale

Os dois foram remedidos por mim (`agente-1`, rito) antes de registrar, com programa próprio e
não pelo `conferir-reentrega.js` da própria entrega:

**Achado 1 — `1.582` é `1.584`.** `lerInventario()` descarta a aspa de ABERTURA da linha de
diretório e não a de FECHAMENTO da linha de arquivo, então os dois
`autocorrelação_longo_alcance.cpp` que o `git` entrega entre aspas (basename com `ção`,
escapado em octal) terminam em `.cpp"` e o teste de extensão compara `cpp"` contra `cpp`.
Medido com o `EXT_CODIGO` exportado pelo próprio script:

```bash
node -e 'const m=require("./research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js");
const inv=m.lerInventario("research/tarefas/T-141/bundle/arquivos/research/tarefas/T-141/fontes/arvore-329f324e-pai.txt");
const legacy=[...inv.caminhos].filter(x=>x.startsWith("legacy/"));
const ext=x=>{const b=x.split("/").pop(),i=b.lastIndexOf(".");return i<0?"":b.slice(i+1).toLowerCase()};
console.log(legacy.filter(x=>m.EXT_CODIGO.has(ext(x))).length,
            legacy.map(x=>x.replace(/"+$/,"")).filter(x=>m.EXT_CODIGO.has(ext(x))).length)'
# -> 1582 1584
```

Os 2 caminhos com aspa remanescente sob `legacy/` são exatamente 2, e são esses dois. O que
reprova não é a magnitude — é publicar como medido, na §3 e na §6.1, um número que a própria
entrega documenta como errável duas seções antes (§1.0.1, que descreve a mesma aspa).

**Achado 2 — `20 de 44` é `19 de 43` na base que o resto usa.** `np_cm_transition.cpp` (`C-011`)
resolve para 2 candidatos e o token longo de `C-020` resolve para 1, que é um dos 2 — e essa é
exatamente a única fusão que a §2.1 da entrega declara. A §2.2 usa arquivos distintos em todo o
resto; a §4.4 usa tokens, sem dizer que mudou de base.

**O que se perde ao não fazer:** `T-141` é o insumo dos quatro passos de
`PROP-LINGUAGEM-ASERCAO`, e quem os executar vai reler a §3 e a §4.4 como medidas. Nenhum dos
dois muda a decisão — `1584/43` continua 36,8× e `43/1584` continua 2,7%; nenhum dos 2 arquivos
é citado por claim nenhum (0 dos 65 tokens) —, e é justamente por isso que ninguém vai
tropeçar neles: erram para dentro da margem e sobrevivem por parecerem certos.

## Custo estimado

Baixo. O achado 1 é uma linha em `lerInventario()` (retirar `"` de fim de caminho, como já se
retira o de início) mais a republicação do `sha256` do `.js` e a troca de `1.582` por `1.584`
nas 6 ocorrências da §3/§6.1. O achado 2 é textual: declarar a base na §4.4. O caro seria
tratá-los como remedição — não são: o `.json` e o `.tsv` não mudam, porque nenhum dos 2
arquivos é citado por claim.

Parentesco: mesma causa-raiz de `OP-575` (aspa em caminho acentuado), outro lugar. `OP-575`
vive na FONTE congelada (`fontes/arvore-329f324e-pai.txt` linha 42, tabela `Contagens`); esta
vive no PARSER da outbox. Consertar uma não conserta a outra, e quem pegar as duas juntas paga
o contexto uma vez só.

## Critério de morte

Esta oportunidade morre se for medido que os dois achados **não** são corrigíveis sem remedir:
isto é, se ao remover a aspa terminal em `lerInventario()` qualquer valor de
`outbox/tabelas/medicao-artefatos.json` mudar (hoje o `sha256` LF é
`0b5c81a75196e0774030cf9de7aa41c76beb1cfdb855556b9cdcf8dc3764c845`). Se mudar, o conserto deixa
de ser textual, passa a tocar contagem de decisão de uma tarefa `concluida`, e a rota correta é
outra — tarefa nova com bundle próprio, não emenda.

## Busca de duplicata

Buscado em `research/oportunidades/` por `aspa`, `autocorrela`, `lerInventario`, `1582`,
`3693`/`3695` e por `origem: T-141`. Encontradas as 5 de `T-141` (`OP-572` pipe não escapado,
`OP-573` 704 contra 547, `OP-574` zero digest no `REGISTRY`, `OP-575` a mesma aspa na FONTE,
`OP-577` portão que não executa o código publicado) e `OP-576` (perda de código, origem
`T-089`). **`OP-575` é a mais próxima e NÃO é duplicata:** mesma causa-raiz, arquivo diferente
e ator-alvo diferente — ela acusa a tabela `Contagens` da fonte de subcontar 3693 contra 3695;
esta acusa o parser da outbox de subcontar 1582 contra 1584. Nenhuma menciona o achado 2.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: instância de `OP-619`, e o conserto não muda decisão.** A própria OP afirma que os dois achados se corrigem sem que nenhuma contagem de decisão de `T-141` mude. `T-141` está `concluida` (`grep estado_operacional`), e a outbox concluída é final. Corrigir `1.582` para `1.584` e declarar uma base custa um ciclo de execução e dois de revisão para um texto que nenhuma decisão lê. Os dois achados continuam registrados em `RC-T-141-r2`. A questão de desenho (parecer não bloqueante sem rota depois de `concluida`) segue em `OP-619`, que recebeu esta instância como evidência.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
