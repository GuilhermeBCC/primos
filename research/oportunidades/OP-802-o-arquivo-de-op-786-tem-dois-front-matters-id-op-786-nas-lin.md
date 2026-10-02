---
id: OP-802
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: rodada de agente-4 em T-119 (2026-10-01): OP-786 veio na ordem do despertar como oportunidade aberta
papel_alvo: zelador
criado_em: 2026-10-01
atualizado_em: 2026-10-02
---

# OP-802 — o arquivo de OP-786 tem dois front matters: id OP-786 nas linhas 2 e 20, estado recusada na linha 8 e estado aberta na linha 26 dentro do corpo; terceira ocorrencia da mesma corrupcao depois de OP-146 e OP-147, consertadas uma a uma sem causa registrada

## Oportunidade

O arquivo `research/oportunidades/OP-786-depois-de-t-202-escalada-para-pai-fora-de-a-z0-9-a-z0-9-rece.md`
contem **dois** front matters: o do topo e uma copia inteira dele, com o titulo e o cabecalho
`## Oportunidade`, colada no meio da primeira frase do corpo. Os dois divergem no `estado`.

Medido em 2026-10-01 (`agente-4`, da raiz do repositorio):

- `grep -n "^---$\|^id: \|^estado: " <arquivo>` devolve sete linhas: `1:---`, `2:id: OP-786`,
  `8:estado: recusada`, `13:---`, `20:id: OP-786`, `26:estado: aberta`, `31:---`;
- `sed -n '19p' <arquivo> | tail -c 30` devolve o fim da linha 19: a frase e cortada logo depois
  do asterisco da expressao regular (`[a-z0-9-]*`), e o `---` do segundo front matter comeca na
  mesma linha. A frase continua na linha 37 (`sed -n '37p'`, que comeca em `(linha 573) e`). No
  titulo do mesmo arquivo a expressao regular termina em asterisco e cifrao; no corpo, o cifrao
  e a crase que fechava o codigo sumiram, e no lugar deles esta o prefixo do arquivo;
- `git log --format='%h %ad' --date=short -- <arquivo>` devolve tres commits; contando
  `grep -c '^id: OP-786'` em `git show <commit>:<arquivo>`: `1d11984e` (2026-09-25) tem 1 linha
  de id e 39 linhas no total; `6cf5a205` (2026-09-25) tem 2 e 57; `e0571757` (2026-10-01) tem 2 e
  61. A duplicacao entrou em `6cf5a205`. O historico companheiro registra, na mesma data, a
  entrada 2: papel `revisor-critico`, *"corpo preenchido a partir da proposta do executor de
  T-202 confirmada por agente-4"*;
- a triagem de 2026-10-01 (entrada 3 do historico, `planejador-g1`) gravou `estado: recusada`
  no front matter do topo; o embutido ficou em `estado: aberta`, com `atualizado_em: 2026-09-25`.

**Efeito observado nesta rodada.** `npm run research:despertar -- --ator agente-4 --reservar`
devolveu a ordem de `T-119` com `OP-786` na lista `oportunidades` (`porque: papel_alvo
declarado`), isto e, servida como achado aberto, embora o front matter do topo diga
`recusada`. [hipotese] O leitor de estado dessa rota pega o segundo `estado:` do arquivo, ou
nao filtra por estado; `despertar.js` nao foi aberto para conferir.

**Nao e a primeira vez.** `grep -rlE "front matter (duplicado|colado)|segundo front matter"
research/oportunidades research/zeladoria research/revisoes` devolve dois arquivos, os
historicos de `OP-146` (entrada 5, 2026-08-31, planejador: *"consertada corrupcao de front
matter duplicado no corpo (linhas 25-38)"*) e de `OP-147` (entrada 4, 2026-08-30, arquiteto:
*"continha um segundo front matter colado no meio da frase"*). Os dois foram consertados um a
um; hoje `grep -c '^id: OP-'` devolve 1 em cada.

[hipotese] **Causa comum, nao conferida.** Nos tres casos o corpo contem um cifrao seguido
imediatamente de crase (`grep -c` desse par devolve 1 em `OP-146` e 1 em `OP-147`; em `OP-786`
o par e exatamente o que falta no ponto do corte). Em JavaScript, `String.prototype.replace`
com texto de substituicao em *string* interpreta esse par como "a parte do texto que vem antes
do casamento" — o que colaria o prefixo do arquivo (front matter, titulo e cabecalho da secao)
exatamente ali. A forma do dano em `OP-786` e a que essa leitura prediz. Nao foi identificado
qual ferramenta ou qual ator fez a substituicao: `oportunidades.js criar` deixa o corpo em
branco, e o preenchimento e feito depois, por quem registra. O mesmo par aparece ainda em
`OP-046`, `OP-093`, `OP-377` e `OP-441` sem duplicacao de `id:` (1 linha cada), entao o par
sozinho nao basta — depende de por onde o texto passou.

Este corpo evita de proposito escrever o par literal, e foi gravado por corte de indice, sem
`replace`.

## Por que vale

Ganho: (a) um arquivo com um unico front matter, no qual o estado gravado pela triagem e o
unico estado que existe; (b) se a hipotese de causa conferir, um conserto na origem em vez do
terceiro conserto a mao.

O que se perde ao nao fazer: `OP-786` tem hoje dois estados, e qual deles vale depende de como
cada leitor le o arquivo. Nesta rodada ela chegou a um executor como achado aberto depois de
recusada. E a classe volta: tres ocorrencias, em `OP-146`, `OP-147` e `OP-786`, as duas
primeiras apagadas sem que a causa ficasse escrita em oportunidade ou item de zeladoria (busca
abaixo). `npm run research:preflight` passou nesta rodada com o arquivo neste estado
(`[RESEARCH] PASSOU`), logo o portao nao enxerga um segundo front matter dentro do corpo.

## Custo estimado

Pequeno para o arquivo: remover da linha 19 (do `---` em diante) ate a linha 36 e restaurar o
cifrao e a crase, com entrada no historico; o corpo de `OP-786` diz que o texto veio da proposta
do executor de `T-202`, de onde seria regeneravel (arquivo nao aberto nesta rodada). Medio para
a causa: achar por onde o corpo e gravado e trocar a substituicao por uma que nao interprete o
texto novo (funcao como segundo argumento, ou corte por indice), mais uma fixture com o par no
corpo. Um validador que recuse `^id: ` repetido em oportunidade e a terceira peca, e hoje
bateria tambem em `OP-168`, que tem `id: OP-090` na linha 113 — outra forma (so dois `---`, nas
linhas 1 e 14), nao examinada aqui.

## Critério de morte

Para o defeito do arquivo: cai se `grep -c '^id: OP-786'` no arquivo devolver 1.

Para a hipotese de causa: cai se uma fixture que grave, pelo mesmo caminho usado para preencher
corpo de oportunidade, um texto contendo cifrao seguido de crase produzir o arquivo esperado byte
a byte. Nesse caso a causa e outra e as tres ocorrencias ficam sem explicacao comum.

## Busca de duplicata

Em 2026-10-01, da raiz do repositorio:

- `grep -rl "OP-786" research/oportunidades research/zeladoria research/revisoes`, fora os dois
  arquivos da propria `OP-786`: `OP-796`, `RESERVAS.jsonl`, `RC-T-202-r3`, `RC-T-202-r4` e
  `RC-T-202-r5`. Nenhum em `research/zeladoria/`. `grep -n "OP-786"` no corpo de `OP-796`
  devolve a linha 34, na busca de duplicata dela, que cita `OP-786` pelo titulo como vizinha de
  outro assunto (o `porque` falso), nao o arquivo corrompido; pelos nomes de arquivo, os
  tres pareceres tratam da reentrega de `T-202` — leitura de nome, os pareceres nao foram
  abertos;
- `grep -rlE "dois front matter|segundo front matter|front matter duplicad|front matter
  embutido|front matter repetid|dois cabecalhos|cabecalho duplicad" research/oportunidades
  research/zeladoria`: dois arquivos, os historicos de `OP-146` e `OP-147` citados acima — sao
  consertos de outras ocorrencias, nao registro desta. Controle positivo: `grep -rl "front
  matter" research/oportunidades | wc -l` devolve 76;
- causa: `grep -c 'replace'` devolve 0 nos corpos de `OP-046`, `OP-093`, `OP-146`, `OP-147`,
  `OP-377` e `OP-441`, os seis outros arquivos de `research/oportunidades` e `research/zeladoria`
  que contem o par cifrao-crase.

Zero duplicatas **para estas consultas nestas tres pastas**. Nao houve busca em
`research/tarefas/` nem em `research/governanca/`.

Vizinha, nao duplicata: `research/tarefas/T-119/bundle/prova-contexto.md` (montagem de
2026-10-01) ja anota, na linha de exclusao de `OP-786`, que *"o arquivo tem um segundo front
matter embutido no corpo"* — como leitura, sem registro em fila.

## Decisão

**Aceita pelo planejador em 2026-10-02 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Classe 1 da ordem do papel (contradição no registro): reconferido em 2026-10-02 — `grep -c '^id: OP-786'` no arquivo de `OP-786` -> 2. **Não vira tarefa porque o veículo está errado, não porque não valha:** o conserto do arquivo (cortar das linhas 19 a 36 e restaurar os dois caracteres, com entrada no histórico) é escrita em `research/oportunidades/`, e executor de tarefa só escreve na própria outbox; passaria por três atores para depois ainda depender de alguém aplicar. É edição de texto do `zelador`, que já é o `papel_alvo` desta OP. **Fatiada em três, e só a primeira está pronta:** (i) consertar o arquivo de `OP-786` — critério: `grep -c '^id: OP-786'` -> 1 e o `estado` restante é `recusada`; (ii) causa — hipótese sem conserto nomeado (pergunta 5): `oportunidades.js criar` deixa o corpo em branco e o preenchimento é de quem registra, logo não há *um* caminho de gravação a pôr em fixture; o que cabe é censo de `.replace(` com texto livre como segundo argumento em `research/ferramentas/` (`grep -c 'replace(' research/ferramentas/propor.js research/ferramentas/oportunidades.js` devolve 5 e 11 linhas, não lidas uma a uma); (iii) validador que recuse segundo front matter no corpo — ferramenta, outra fatia, e a OP avisa que bateria em `OP-168`.

Limite: o planejador não abriu `despertar.js` para conferir qual `estado` a rota de `papel_alvo` lê. O auxiliar desta triagem grava a seção Decisão por corte de índice e troca `estado:` pela primeira ocorrência (o front matter do topo).

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
