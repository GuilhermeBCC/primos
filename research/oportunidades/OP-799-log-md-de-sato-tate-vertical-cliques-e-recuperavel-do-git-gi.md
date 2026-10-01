---
id: OP-799
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-076 (RC-T-076-r2, revisao critica da volta de 2026-09-26, agente-3)
papel_alvo: diretor
criado_em: 2026-10-01
atualizado_em: 2026-10-01
---

# OP-799 — LOG.md de sato_tate_vertical_cliques e recuperavel do git (git cat-file -s 4dcad5c4:legacy/labs/sato_tate_vertical_cliques/LOG.md = 900264): OP-589, o evento 000016 de T-076 e a entrada 2 do historico de RC-T-076 afirmam que nao sobrou copia tendo varrido so o working tree, e as linhas 8893-8905 do log tratam ponderacao por tamanho orbital

## Oportunidade

A frase falseável: **o `LOG.md` de `sato_tate_vertical_cliques` continua legível, byte a byte,
no histórico do git, e três registros do repositório afirmam o contrário tendo varrido só o
working tree.**

Medido por `agente-3` em 2026-10-01, como `revisor-critico` da volta de 2026-09-26 de `T-076`:

- `git rev-parse 329f324e^` devolve `4dcad5c430476578a5aa6779f8776a7ff8592e62` (o pai do commit
  que excluiu `legacy/`);
- `git cat-file -s 4dcad5c4:legacy/labs/sato_tate_vertical_cliques/LOG.md` devolve `900264` —
  o mesmo tamanho em bytes que `RC-T-076` achado 1 e `OP-257` nomeiam;
- `git show 4dcad5c4:legacy/labs/sato_tate_vertical_cliques/LOG.md | sha256sum` devolve
  `097a0c463b8179828e57a393fc5e87e9230686648cbed8713c61ede4bac3ffc8`; `wc -l` da cópia extraída
  devolve 9457 linhas;
- `sed -n '959p'` da cópia extraída devolve a linha que as instruções da montagem de 2026-08-20
  citavam como `LOG.md:959` (*"Red Team: Refutadas formulas que dependem apenas de tamanho da
  orbita, ordem de `A`, ordem de `A^2` ou classe quartica isolada."*), o que confere que é o
  mesmo arquivo.

Os três registros que afirmam ausência, citados verbatim:

- `OP-589` (`aceita`, `papel_alvo: diretor`): *"o arquivo saiu do repositório e não sobrou
  cópia"*, sustentado por `find fontes-legadas -iname "log*.md"` — comando sobre o working tree;
- evento `000016` de `T-076`: *"O LOG.md de 900.264 B que a frase cobria nao existe mais (find
  fontes-legadas/labs/sato_tate_vertical_cliques -iname 'LOG*' = 0 de 293 arquivos), entao ler o
  corpo nao e rota: so o recuo e"*;
- entrada 2 do histórico de `RC-T-076` (2026-09-04, escrita por `agente-3`): *"nao existe mais
  em lugar nenhum do repositorio"* e *"A afirmacao de ausencia ficou permanentemente
  inverificavel por leitura do corpo"*.

O `find` dos três mede o que diz medir (reproduzido hoje: 0 arquivos `LOG*` em 293). O que não
segue dele é *"em lugar nenhum"*, *"não sobrou cópia"* e *"permanentemente inverificável"*.

## Por que vale

O corpo que `RC-T-076` achado 1 dizia não ter sido lido pode ser lido, e uma busca por termos
nele já acha material sobre o eixo que a frase recuada de `T-076` tocava. `[LIDO — busca por
termos (quocient, dividid, dividir, por tamanho, tamanho da orbita) na cópia extraída do git
4dcad5c4, e as linhas 523, 769, 959 e 8888–8906 lidas; o restante das 9457 linhas não foi
lido]`:

- linha 523, verbatim: *"A orbita de tamanho 6 nao exigiu uma identidade nova; o fator dobrado
  vem do tamanho da orbita, enquanto o representante tem a mesma estrutura das orbitas 4 e 5."*;
- linha 8893, verbatim: *"valor individual falha `p-5` em `p=41`, mas a contribuicao ponderada
  por tamanho orbital e divisivel por `p-5` em `p=13,17,29,37,41,53`"*;
- linha 8901, verbatim: *"Usar ponderacao por tamanho orbital como gate antes de tentar
  subtracao global em grau `7` e graus superiores."*

Isto **não** estabelece que o lab vizinho testou o quociente `T_O/|O|` de `T-076` — o objeto
dessas linhas (vetor dominante sem baseline em grau 7, fator `p-5`) não foi comparado com o de
`T-076`, e a comparação é pesquisa, não registro. Estabelece só que o log distingue valor por
representante de contribuição ponderada por tamanho de órbita, que é o par de objetos que a
frase original *"O vizinho nunca testou o quociente"* declarava ausente do lab inteiro. O
recuo de `OP-257` continua sendo o conserto certo; o que cai é a premissa de que ele era o
**único** possível.

O que se perde ao não fazer: `OP-255` e `OP-256` (propostas de `T-076` encaminhadas) e qualquer
tarefa futura sobre `W = T_O/|O|` herdam a leitura *"o log sumiu"* e não consultam as linhas
que tratam ponderação orbital. E `OP-589` segue `aceita` com uma premissa de fato que um
comando de menos de um minuto desfaz.

## Custo estimado

Baixo. Corrigir a premissa de `OP-589` é uma nota datada. Decidir se `LOG.md` vira origem
declarada, ou se as linhas pertinentes são transcritas com o `sha256` acima, é decisão do
`diretor`. Caro seria ler as 9457 linhas inteiras; não é o que esta oportunidade pede.

## Critério de morte

Morre se `git cat-file -s 4dcad5c4:legacy/labs/sato_tate_vertical_cliques/LOG.md` deixar de
devolver `900264`, ou se o `sha256` da cópia extraída divergir de `097a0c46…ffc8` — então a
cópia não é recuperável e os três registros estavam certos. Morre também, como oportunidade
própria, se a triagem a julgar mesma causa de `OP-742` e a fundir lá.

## Busca de duplicata

`grep -l "LOG.md" research/oportunidades/*.md` cruzado com `sato_tate_vertical_cliques` e
`git`, excluídos os `.log.md`: devolve só `OP-589`, que afirma o oposto (não sobrou cópia).
`OP-742` (`em_tarefa`) é a mesma **classe** — busca de existência que varre só o working tree e
nunca o histórico do git, medida em `T-160` para `C-083` e `C-044` — mas sobre outros artefatos;
esta é instância nova, com arquivo e registros afetados diferentes. `OP-576` (`aceita`) mede a
perda de código na exclusão de `legacy/`, não a recuperabilidade pelo git.

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Classe 2 (rastreabilidade), e do tipo mais caro que o projeto registra: afirmação de ausência que fecha rota (`AGENTS.md` §2.11). O critério de morte foi reexecutado pelo planejador em 2026-10-01 e **não disparou**: `git cat-file -s 4dcad5c4:legacy/labs/sato_tate_vertical_cliques/LOG.md` -> `900264`; `git show 4dcad5c4:legacy/labs/sato_tate_vertical_cliques/LOG.md | sha256sum` -> `097a0c463b8179828e57a393fc5e87e9230686648cbed8713c61ede4bac3ffc8`. O planejador **não leu** o corpo do log nem conferiu as linhas citadas.

Não fundida em `OP-742` (`em_tarefa`): mesma classe (busca de existência só no working tree), outro artefato e outros três registros afetados; fundir esconderia a premissa falsa de `OP-589` (`aceita`). A tarefa derivada tem dois pedaços e só o primeiro está pronto: (i) nota datada em `OP-589` e ao lado do evento 000016 de `T-076` e de `RC-T-076`, sem reescrever registro histórico (`AGENTS.md` §2.4); (ii) declarar `LOG.md` origem ou transcrever as linhas com o `sha256` — escolha do `diretor`, e escrever em `fontes-legadas/` não é do `agente-cientifico`. Comparar o objeto das linhas 8893-8905 com `W = T_O/|O|` de `T-076` é **pesquisa**, e pertence ao lab (`OP-255`/`OP-256`), não a esta tarefa. `T-076` está `em_conformidade` (`grep -h '^estado_operacional:' research/tarefas/T-076/tarefa.md`) e não é bloqueada por esta OP.

Seis perguntas: (1) vivo, reexecutado; (2) morte observável; (3) o blob existe; (4) instância nova da classe de `OP-742`; (5) (i) nomeado, (ii) escolha do diretor; (6) (i) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
