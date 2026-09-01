---
id: OP-545
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: RC-PROP-LINGUAGEM-ASERCAO, oportunidade 2; medido sobre research/revisoes/
papel_alvo: diretor
criado_em: 2026-08-31
medido_em:
  - research/revisoes/RC-C-020-evidencia-declarada-e-uma-frase-nao-um-artefato.md@2290545f4018
  - research/revisoes/RC-C-043-o-numero-nao-se-sustenta-mas-a-auditoria-que-o-contesta-tamb.md@29ad90ca3891
  - research/revisoes/RC-C-097-dois-enunciados-sob-um-unico-status-rigor-e-retratacao.md@92038b871ee8
  - research/revisoes/RC-T-032-o-gatilho-declarado-nao-dispara-o-artefato-de-c-020-existe-n.md@4f7a425f9d36
atualizado_em: 2026-09-01
---

# OP-545 — 10 dos 21 pareceres fechados que citam codigo citam arquivo fora da arvore: o lastro do fechamento nao e reproduzivel por terceiro

## Oportunidade

Um parecer fechado afirma que um achado caiu. Quando o que o derrubou foi rodar um artefato, e
esse artefato nao esta mais na arvore, o fechamento deixa de ser conferivel por qualquer um que
nao seja quem o fechou.

## Por que vale

**Medido em 2026-08-31**, varrendo `research/revisoes/` e cruzando cada arquivo de codigo
citado com `git ls-files`:

| | quantidade |
|---|--:|
| pareceres fechados (`resolvida` ou `retirada`) | 25 |
| ...que citam arquivo de codigo | 21 |
| **...com pelo menos um arquivo FORA da arvore** | **10 (48%)** |

Exemplos, com o arquivo ausente:

| parecer | arquivo citado |
|---|---|
| `RC-C-020` | `np_cm_transition.cpp` |
| `RC-C-043` | `auditoria_r_crivo.cpp` |
| `RC-C-097` | `algebraic_hierarchy.py` |
| `RC-T-032` | os dois primeiros, pelo caminho antigo em `obsidian/brain/` |

**A origem esta declarada e nao e acidente.** `RES-T-139` §3 registra, em primeira pessoa:
*"Os dois primeiros sao meus. Em 21/ago eu nomeei `np_cm_transition.cpp` na celula de `C-020`
para fechar `RC-C-020`, e **recompilei e rodei** `auditoria_r_crivo.cpp` para fechar
`RC-C-043`."* O commit `329f324e` (2026-08-26) removeu **3693 arquivos** sob `legacy/`;
`fontes-legadas/` preservou as 547 origens **declaradas no manifesto**, que sao documentos. O
codigo nunca esteve declarado, entao nao foi copiado.

**O que isto NAO e.** Nao e alegacao de que os achados voltaram a valer, nem de que os
fechamentos foram errados. E que o lastro deles hoje so existe como blob de commit — e
*recuperavel por arqueologia de commit* nao e *regeneravel por terceiro*, distincao que este
acervo ja usa em `arquivo/INDICE.md` para justificar o proprio arquivamento de selos.

**Por que agora.** O achado apareceu ao avaliar `PROP-LINGUAGEM-ASERCAO`, que trata a perda dos
artefatos como bloqueio logistico de uma proposta futura (§7). A consequencia para o que **ja
foi fechado** nao esta tratada em lugar nenhum, e independe de a linguagem ser construida.

## Custo estimado

Nao esta decidido aqui, e sao rotas diferentes com precos diferentes:

1. **restaurar** os arquivos de `329f324e^` para uma raiz declarada, com procedencia — barato em
   trabalho, e transforma 10 fechamentos em conferiveis;
2. **reabrir** os pareceres cujo lastro sumiu — caro, e possivelmente desnecessario se o achado
   original nao dependia de rodar o artefato;
3. **anotar** cada um dos 10 com a linha *"lastro fora da arvore desde `329f324e`"* — o mais
   barato, e o unico que nao pretende resolver: torna o passivo legivel sem fingir que caiu.

A escolha e do diretor. As tres sao defensaveis e nenhuma e obviamente certa.

## Critério de morte

Morre se for medido que, nos 10 casos, o argumento do parecer se sustenta **sem** rodar o
artefato — isto e, se a citacao ao codigo era ilustrativa e nao load-bearing. Basta um caso em
que o veredito dependa de execucao para ela sobreviver.

## Busca de duplicata

Buscado por `fora da arvore|legacy/|nao regeneravel|arqueologia de commit` e por
`RC-C-020|RC-C-043|np_cm_transition|auditoria_r_crivo`:

- **`OP-170`** (encerrada): a renomeacao `obsidian` → `legacy` fora do rito, com 700 erros de
  referencia. E o evento anterior; nao mede fechamento nenhum;
- **`OP-007`** e **`OP-010`** (ambas `em_tarefa`): sobre o **conteudo** de `C-020` e `C-043` —
  que a evidencia declarada nao sustenta a classificacao. **Vizinhas, e as duas unicas com
  sobreposicao real**, porque tratam justamente dois dos dez casos. A diferenca: aquelas
  perguntam *"o claim se sustenta?"*, esta pergunta *"o fechamento do parecer e reproduzivel?"*,
  e a resposta de uma nao decide a da outra. Se o diretor julgar que as duas absorvem esta,
  restam **oito** casos sem dono — e o numero e o argumento;
- **`OP-141`** (aberta): `montar-contexto.js` nao congela as ferramentas no bundle. Mesma
  familia — artefato que some sob quem depende dele —, mas sobre execucao futura, nao sobre
  fechamento passado.

Nao e duplicata das tres. A sobreposicao com `OP-007`/`OP-010` esta declarada acima e e para o
diretor decidir, nao para este documento resolver.

## Decisão

**Aceita em 2026-09-01.** Achado correto e reconfirmado: `git ls-files | grep -i
"np_cm_transition\|auditoria_r_crivo"` só devolve documentos `.md` de resultado, nenhum `.cpp` —
os arquivos de código continuam fora da árvore. Bloqueado por algo real e fora do meu alcance: a
própria OP nomeia a escolha entre restaurar, reabrir ou anotar como decisão explícita do
diretor, com as três rotas defensáveis e nenhuma obviamente certa, e ainda aponta sobreposição
não resolvida com `OP-007`/`OP-010` que também depende de julgamento do diretor. Escolher uma
das três rotas por conta própria seria decidir o destino de 10 pareceres fechados sem a
autoridade para isso. Fica como está, para o diretor decidir.
