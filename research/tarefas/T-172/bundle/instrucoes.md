---
id: bundle:a5d8a96e-b489-48a1-8181-98db687c4543:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:a5d8a96e-b489-48a1-8181-98db687c4543
---

# Instrucoes

Proposta pelo executor de T-170, confirmada por agente-1. Motivo declarado: e o pre-requisito declarado de qualquer gancho automatico (`DEC-006` secao 6e e dossie de T-167 secao 8.1) e do passo 1 da migracao do passivo (RES-T-170 secao 8). T-170 entregou o estado e o comando; sem este conserto, quem move continua sendo pessoa. O caminho D fica FORA: ele produzia vinculo falso e foi retirado na rodada 2 de T-167. CRITERIO DE MORTE: falha se o alcance medido depois do conserto for menor que 29 de 29 nos pares hoje conhecidos, ou se a regex nova casar tarefa inexistente em qualquer documento do acervo. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Escopo — o alvo do conserto, resolvido pela montagem

O `RE_B2` (`/(?:[Ee]ncaminhad[ao]s? para|[Tt]arefas? derivadas?:?)\s*[*_\`\s]{0,6}(T-\d{3,})/g`) ja
existe, medido, em `research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js` (congelado no bundle,
imutavel — T-167 esta `concluida`). Esse arquivo e evidencia de tarefa encerrada, **nao** o
instrumento que roda em producao. O instrumento que roda em producao — o "gerador de OP-651" citado
pelo proprio `medir-orfas.js` — e `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`,
funcao `vinculosPorCarimbo` (linhas 95-100), com a regex SEM tolerancia a grifo:
`/[Ee]ncaminhada para\s*\`?(T-\d{3,})\`?/g` no corpo, e uma segunda variante SEM `[Ee]`
(so minusculo) para o `.log.md` companheiro (linha 98). **O alvo do conserto e este arquivo.**
`medir-orfas.js`/`medir-orfas-v2.js`/`auditar-caminhos-vinculo.js` entram no bundle como
REFERENCIA (o regex ja medido, o caminho A/B originais, e o caminho D retirado — para nao
reintroduzi-lo por engano), nao como alvo de edicao.

`research/ferramentas/planejar.js` e o ESCRITOR do carimbo. Nao entra no bundle (arrasta 7
dependencias estaticas locais so por uma linha; ver `## Exclusoes` do manifesto de montagem) —
a linha exata, ja transcrita por mim na montagem, direto do arquivo em disco em
2026-09-17T19:2xZ (`sha256` do arquivo vivo hoje: `52fcc87b30e17699ce557a66f89fcb223e09626b2d1f3170f7bb9b0d64e0d4f2`,
nao congelado no bundle): `` const decisao = `\n**Aceita pelo planejador em ${dataLocal()} por \`${ator}\`.** Encaminhada para \`${tarefaId}\`.\n`; ``.
Confirma que a convencao escrita pela ferramenta **nao usa grifo** no `T-NNN` — o grifo aparece
so em edicao manual de OP (como `OP-003` e `OP-105`, ambas no bundle como controle positivo).

### Divergencia de denominador, registrada e NAO resolvida por esta montagem

`RES-T-170` secao 2 (linha 291, no bundle) mede, em 2026-09-07: `em_tarefa` tinha **29**
oportunidades no acervo, das quais 20 eram alcancadas por A ou B (sem grifo) e 29 por A+B+B2. O
criterio de morte de `tarefa.md` congela esse numero ("29 de 29 nos pares hoje conhecidos").
**Medido por mim, agora, em 2026-09-17T19:2xZ, rodando os dois instrumentos congelados contra o
acervo vivo** (leitura, sem escrita — mesma classe de comando que `RES-T-170` §1 e `RES-T-183`
rodam contra a arvore viva antes/depois de editar; nao e "pesquisar contexto novo", e medir o
objeto de uma tarefa de medicao):

```
$ node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js
  em_tarefa: 4 (antes do conserto, alcance_A_ou_B ja e 4 de 4 hoje)
$ node research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js
  em_tarefa.total: 4, orfas_depois: 1 (OP-681 -> T-176:falhou), vivas_depois: 3
```

O acervo mudou: `OP-651` (a propria oportunidade que motivou T-167/T-170) e `OP-105` (o controle
positivo do grifo, citado por `medir-orfas-v2.js`) **saíram de `em_tarefa`/`encerrada` e foram
para `sem_desfecho`** entre 2026-09-07 e hoje — o mecanismo que `T-170` instalou moveu boa parte
do passivo que `T-167`/`T-170` mediam. Isso significa que o "29" escrito no criterio de morte
**nao e mais o tamanho da populacao `em_tarefa` de hoje** (que e 4), e a comparacao literal
"29 de 29" pode nao ter mais referente. **Nao decido essa leitura na montagem** (§0.6 do papel
proibe formular conclusao ou escolher hipotese aqui). O que fica registrado, para a etapa 1
decidir com o bundle: (a) se o criterio deve ser lido como "todos os pares hoje conhecidos,
qualquer que seja o numero" — nesse caso `4 de 4` ja passava mesmo sem o conserto, na populacao
filtrada por estado, e a medicao relevante muda de alvo: testar o grifo tem de olhar TODO o
acervo de oportunidades (qualquer estado), nao so `em_tarefa`/`encerrada`, porque e la que
`OP-003` e `OP-105` (os dois casos que o grifo afeta de verdade) estao hoje; ou (b) o numero
"29" e literal e a tarefa mede contra a fotografia de `RES-T-170`, que ja nao e reproduzivel
sobre o acervo vivo. `OP-003` e `OP-105` continuam sendo os dois controles positivos conhecidos
onde o carimbo tem grifo (`**`/negrito) ou a redacao "Tarefa derivada:" — ambos no bundle,
corpo e `.log.md`, para que a etapa 1 confira a regex nova contra eles sem reabrir o
repositorio.

### Entradas

`tarefa.md`, `papel.md` (agente-cientifico), este `contexto.md`/`prova-contexto.md`, e em
`arquivos/`: o alvo de edicao (`oportunidade-em-tarefa-sem-desfecho.js`), o escritor do carimbo
(`planejar.js`), os tres instrumentos de T-167 (`medir-orfas.js`, `medir-orfas-v2.js`,
`auditar-caminhos-vinculo.js`), o roteiro de migracao (`RES-T-170` — resultado.md), e os quatro
documentos de controle (`OP-651`, `OP-105`, `OP-003`, com seus `.log.md`).

### Saidas e permissoes

Escrever so em `research/tarefas/T-172/outbox/`: `resultado.md` (obrigatorio) e,
opcionalmente, `codigo/*.js` e `tabelas/*.json|.txt|.csv|.tsv` pelos padroes ja declarados no
front matter (`outbox_opcional`). Nao editar `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`
diretamente pela etapa 1 deste papel — este papel **mede e propoe**; ele nao e o
`revisor-integrador` nem tem autorizacao de escrita fora da propria `outbox/` (papel §10:
"escrever fora da outbox/" e um dos "Nunca"). Se a medicao mostrar que o conserto deveria ser
instalado no arquivo de producao, a entrega registra o diff proposto (`outbox/codigo/*.js` ou
prosa em `resultado.md`) e propoe a tarefa/oportunidade de instalacao por `outbox/propostas.md`
(papel §9.5) — nao edita `research/evidencias/` a partir da propria outbox.

### Criterios de aceitacao

A entrega declara: (1) qual leitura do denominador adotou, (a) ou (b) acima, com a medicao que
sustenta a escolha; (2) o alcance medido pela regex nova (RE_B2 ou equivalente) contra a
populacao escolhida, com contagem exata e formula regeneravel; (3) confirmacao de que a regex
nova NAO casa `T-NNN` inexistente em nenhum documento tocado (rodar contra `OP-651`, `OP-105`,
`OP-003` no minimo, e contra a saida de `oportunidade-em-tarefa-sem-desfecho.js --verboso` para
os que estiverem no bundle); (4) o que ficou fora do escopo (nao editar arquivo de producao
diretamente, nao mexer em norma, nao mexer em `legacy/`/`fontes-legadas/`).



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
