---
id: OP-573
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-141
papel_alvo: revisor-critico
criado_em: 2026-09-02
atualizado_em: 2026-09-03
---

# OP-573 — fontes-legadas/ tem 704 arquivos e 547 origens declaradas: 157 nao declarados, e o README afirma ser copia das 547

## Oportunidade

A primeira linha do `fontes-legadas/README.md` descreve a pasta como copias byte a byte das 547 origens distintas, e a pasta tem 704 arquivos: 157 deles nao sao origem declarada em `research/migracao/propriedade.md`. Corrigir o README para descrever os 704 elimina uma fronteira que o texto afirma e a medicao nao sustenta.

## Por que vale

Proposta pelo executor de `T-141` e reproduzida de forma independente por `agente-3` na revisao
de merito, cruzando `research/migracao/propriedade.md` com o inventario congelado
`T-141/fontes/arvore-hoje.txt`. Todos os numeros abaixo bateram nas duas medicoes.

| medida | valor |
|---|--:|
| linhas de dados em `propriedade.md` | 630 |
| ...com `Origem legada` preenchida | 630 |
| **origens distintas** | **547** |
| ...com extensao `.md` | **547 (todas)** |
| ...que apontam para codigo | **0** |
| declaradas **ausentes do disco** | **0** |
| arquivos presentes em `fontes-legadas/` | **704** |
| **presentes e nao declarados** | **157** |

Os 157 por extensao: `md` 69 · `png` 42 · `pdf` 23 · `txt` 16 · `cpp` 3 · `html` 2 · `js` 1 ·
`py` 1.

**O portao continua integro** e isto nao e regressao: as 547 declaradas estao 547/547 no disco, e
`propriedade.js` nao tem o que reclamar. O defeito e de registro, nao de codigo — o README
descreve 547 de 704.

Por que passou a importar agora: `T-141` precisou do fato para dimensionar a opcao (a) do destino
dos artefatos de codigo. O argumento de recusar `fontes-legadas/` como destino se apoia em "pasta
so de declarados", e a medicao mostra que ela ja nao e isso na pratica — inclusive 5 arquivos de
codigo (`m2_ec_detrended.cpp`, `m2_ec_fast.cpp`, `m2_ec_psiE.cpp`, `hecke_ap.js`,
`auditoria_classificacao_quadratica_c4_gamma.py`), todos com equivalente sob `legacy/` no commit
pai, nenhum declarado no manifesto e nenhum citado por claim.

Ao nao fazer, a proxima decisao de arquitetura sobre onde recuperar codigo invoca uma fronteira
que a medicao nao sustenta.

## Custo estimado

Baixo para a correcao textual: reescrever a primeira linha e a §3 do `fontes-legadas/README.md` para separar "547 origens declaradas" de "704 arquivos presentes", com a tabela de extensoes dos 157. Medio se a decisao for a outra saida — declarar os 157 no manifesto —, porque ai depende de `T-136` (portao de `hash_legado`) e cria 157 linhas novas sob regra em decisao paralela.

## Critério de morte

Recontar apos o conserto: se a descricao do README continuar a nomear um numero que nao e nem 547-como-declaradas nem 704-como-presentes, ou se a contagem de nao declarados mudar sem que nenhum arquivo tenha entrado ou saido da pasta, a tarefa derivada FALHA — a medicao nao era estavel e o texto novo herda o mesmo defeito do antigo.

## Busca de duplicata

Buscado em `research/oportunidades/` por `fontes-legadas`, `propriedade`, `manifesto` e `declarad`. `OP-414` (que criou `fontes-legadas/` desfazendo a amarracao das 630 linhas) e antecedente, nao duplicata: ela trata da amarracao do manifesto a arvore viva, esta trata da descricao da pasta divergir do conteudo. Nenhuma aberta mede o delta 704-547.

## Decisão

**aceita, 2026-09-03.** Reconferido no disco: `find fontes-legadas -type f | wc -l` = 704, e a
primeira linha de `fontes-legadas/README.md` afirma "Cópias byte a byte das 547 origens
distintas" — a divergencia 704-vs-547 procede.

O conserto proposto (reescrever a primeira linha e a §3 do README para separar "547 origens
declaradas" de "704 arquivos presentes") altera um arquivo dentro de `fontes-legadas/`, raiz
de origem declarada que so o dono edita fora do fluxo formal de propriedade (mesma barreira de
`OP-572`: fase `legado`/`preparada`/`validada` e autoritativa ali, e `propriedade.md` amarra
`hash_legado`). A saida alternativa que a propria OP cita — declarar os 157 arquivos no
manifesto — depende de `T-136` (portao de `hash_legado`) e cria decisao paralela de escopo.
Nenhuma das duas saidas cabe a um executor de rotina; nao apliquei edicao.
