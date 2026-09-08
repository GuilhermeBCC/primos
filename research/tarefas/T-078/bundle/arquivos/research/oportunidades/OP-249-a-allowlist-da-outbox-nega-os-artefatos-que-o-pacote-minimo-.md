---
id: OP-249
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-075 (agente-3, revisor-integrador)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-075/outbox/codigo/verifica.js@4ab27420417c
atualizado_em: 2026-08-26
---

# OP-249 — a allowlist da outbox nega os artefatos que o pacote minimo do revisor-integrador exige: em T-075 validate-outbox recusa codigo/verifica.js e tabelas/saida_verificacao.txt, as duas unicas fontes executaveis da entrega

## Oportunidade

A allowlist gravada em `bundle/outbox/MANIFESTO.md` enumera apenas `resultado.md` e
`propostas.md`, mas o pacote minimo de `revisor-integrador.md` secao 4 exige, nos itens 2 e 4,
"artefato de validacao" e "entrada e saida reproduziveis" — que nao cabem em nenhum dos dois
nomes. Enquadrar a allowlist como a lista completa da entrega faz a conformidade exigir
artefatos que a propria allowlist recusa.

## Por que vale

Medido em `T-075`, com o bundle `bundle:f30d9e7b-5f0a-4c42-920c-fb9ee2d8117f`:

```
node research/ferramentas/montar-contexto.js validate-outbox \n  --bundle research/tarefas/T-075/bundle --path codigo/verifica.js
[OUTBOX_DENIED] Saida nao autorizada: codigo/verifica.js

node research/ferramentas/montar-contexto.js validate-outbox \n  --bundle research/tarefas/T-075/bundle --path tabelas/saida_verificacao.txt
[OUTBOX_DENIED] Saida nao autorizada: tabelas/saida_verificacao.txt
```

Os mesmos dois caminhos passam para `resultado.md` e `propostas.md`. E os dois negados sao as
unicas fontes executaveis da entrega: `outbox/resultado.md` declara, na secao 1, *"Fonte de
todo numero deste documento: `outbox/codigo/verifica.js`, saida completa em
`outbox/tabelas/saida_verificacao.txt`"*, e foi rodando exatamente esses dois que o
`revisor-critico` (RC-T-075) e eu reproduzimos a entrega — `node outbox/codigo/verifica.js`,
exit 0, saida **byte-identica** ao arquivo congelado, nas duas rodadas.

O executor escreveu os dois porque o papel exige; a allowlist nega os dois; e `tarefas.js
transition` deixou a entrega passar de `executando` a `resultado_entregue` (evento 000007) sem
notar. Ou seja: **a regra so e aplicada por quem chama `validate-outbox` a mao**, e os tres
documentos — o papel do executor, a allowlist e a porta de transicao — discordam sobre o que e
uma entrega completa.

O que se perde ao nao fazer: um executor que obedecer a allowlist entrega irreproduzivel e o
integrador tem de devolver por falta do pacote minimo; um que obedecer ao papel entrega
artefatos fora da allowlist e nada os congela — `OP-174` ja mediu que a montagem seguinte nao
carrega `.py`/`.csv` de outbox de tarefa concluida, ou seja, o artefato negado tambem nao
chega ao proximo bundle. Nos dois sentidos a fonte executavel se perde.

## Custo estimado

Baixo, se for so a allowlist: `saidasDoPapel` em `montar-contexto.js` (linhas ~231-244 ja
tratam o caso vizinho dos `.log.md` companheiros, `OP-070`) passa a admitir um prefixo de
diretorio declarado pelo papel — algo como `codigo/**` e `tabelas/**` — em vez de nomes
literais.

Caro se for decidido no lugar certo: a pergunta de fundo e **quem** declara a superficie de
entrega. Hoje ela esta escrita tres vezes (papel do executor, `MANIFESTO.md` do bundle, porta
de `tarefas.js`) e as tres podem divergir sem que nada meca. Unificar exige tocar as tres, e e
a mesma familia de `OP-036` (allowlist x papel), `OP-179` (allowlist x caminho resolvido) e
`OP-248` (allowlist x destino do parecer).

## Critério de morte

Falha se, sobre os bundles ja montados, a allowlist e o pacote minimo **nao** divergirem de
fato — isto e, se para toda tarefa de classe `pesquisa` ja entregue, todo arquivo presente em
`outbox/` passar por `validate-outbox`. Entao o achado e de `T-075` e nao do fluxo, e a rota
correta e devolver a tarefa, nao consertar a ferramenta.

Falha tambem se o pacote minimo da secao 4 admitir ser satisfeito **dentro** de `resultado.md`
— codigo e saida embutidos no proprio documento —, porque entao a allowlist esta certa como
escrita e o defeito e o executor ter escolhido arquivos separados.

## Busca de duplicata

Busquei `grep -rl "allowlist" research/oportunidades/`. Encontrei quatro vizinhas, e nenhuma
cobre este caso:

- **`OP-036`** — allowlist colide com o papel porque nenhuma outbox tinha `propostas.md`.
  Mesma familia, e ja **reclassificada**: a allowlist "passou a distinguir o que pode ser
  escrito do que tem de ser entregue, e `propostas.md` entrou como opcional" (historico,
  entrada 3). O conserto cobriu `propostas.md` e parou ali; os artefatos de reproducao
  continuam fora;
- **`OP-070`** — allowlist nao previa o `.log.md` companheiro de `preparar-linhagem.js`. Caso
  de linhagem, ja consertado por `companheirosDeLog`;
- **`OP-179`** — `tarefas.js` le a allowlist em `bundle/outbox/MANIFESTO.md` e resolve a
  entrega em `outbox/`: e sobre **onde** o arquivo e procurado, nao sobre **quais** nomes sao
  admitidos;
- **`OP-248`** — os tres destinos do parecer critico discordam. Mesmo padrao, outro papel e
  outro artefato (o parecer, nao a fonte executavel da entrega).

Vizinha por consequencia, nao por causa: **`OP-174`** (a montagem nao congela `.py`/`.csv` de
outbox concluida) — descreve a outra ponta do mesmo artefato negado.

Nao abro duplicata; registro que o conserto de `OP-036` resolveu `propostas.md` e deixou este
caso de pe.

## Decisão

**Encerrada em 2026-08-26, pela causa-raiz compartilhada com `OP-251` e `OP-344`.** O papel
`agente-cientifico` passou a declarar padrões opcionais tipados para código e tabelas, e a
montagem os deriva da norma. `validateOutboxWrite` aceita, por exemplo,
`codigo/verifica.js` e `tabelas/saida_verificacao.txt`, sem aceitar outra extensão ou uma
subárvore não declarada.

O comando `node --test --test-name-pattern "OP-249 OP-251 OP-344|as saidas opcionais|allowlist
da outbox separa" research/testes/operacao.test.js` passou **3/3**. A regressão também nega
`codigo/hack.exe`, `codigo/sub/hack.js`, extensão de tabela não autorizada e travessia `../`.
