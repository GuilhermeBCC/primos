---
id: OP-153
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: RC-T-056
papel_alvo: montador-contexto
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-056/bundle/instrucoes.md@24072c8bbfa8
  - research/tarefas/T-056/manifesto-montagem.md@fde34dca4318
atualizado_em: 2026-08-31
---

# OP-153 — bundle congela o fonte de um produtor sem congelar proveniencia: o baseline de versionamento (2026-07-14) e posterior as corridas que produziram os numeros (C-012, 2026-05-16) e nenhum bundle diz de qual versao o numero saiu

## Oportunidade

Congelar o **fonte atual** de um programa produtor nao estabelece que foi esse fonte que
produziu os numeros do documento base; enquanto o baseline de versionamento for posterior as
corridas, toda medicao feita sobre codigo congelado responde «o arquivo hoje faz X», nunca «o
numero publicado veio de X».

## Por que vale

Medido em `RC-T-056`. `T-056` mediu, corretamente e com citacao verbatim, que
`m2_ec_psiE.cpp:24` reduz produtos modulares em `__int128`, e concluiu em §5 que isso «elimina
uma duvida sobre o instrumento». Rodei:

```
git log --oneline --follow -- obsidian/brain/codigo/.../m2_ec_psiE.cpp
  -> 9110195 Commit inicial: baseline versionado do projeto primos

git log --reverse --format='%h %ad %s' --date=short
  -> 9110195 2026-07-14 Commit inicial: baseline versionado do projeto primos
```

**O primeiro commit do repositorio e de 2026-07-14; os numeros de `C-012` sao de 2026-05-16.**
Existe uma janela de dois meses sem registro nenhum, e o arquivo tem uma unica revisao na
historia — a que o criou. A explicacao rival mais barata (`mulmod` convertido de `double` para
`__int128` dentro dessa janela) produz **exatamente** a observacao que `T-056` fez, e sobrevive
a toda a evidencia de identificacao de `T-056` §2, porque essa evidencia casa nomes de
acumulador e escala, e uma troca de tipo dentro de `mulmod` nao mexe em nenhum dos dois.

O que se perde ao nao fazer: o executor esta proibido de sair do bundle (`instrucoes.md` §8,
«Use somente o bundle. Nao leia o repositorio»), entao **e estruturalmente impossivel para ele
detectar ou declarar essa lacuna** — a informacao que a fecharia vive fora do bundle, por
construcao. O resultado e que toda tarefa de medicao sobre codigo legado produz uma conclusao
cujo escopo real e menor do que o texto sugere, e o unico ator que pode notar isso e um
revisor que quebre o isolamento para rodar `git log`.

Isto **nao** e critica ao executor de `T-056`, que declarou a identificacao como «alta, nao
fechada» e listou o que ficou fora de escopo, nem ao montador, que declarou arquivo por
arquivo o que congelou.

## Custo estimado

Baixo para o caso comum. Ao congelar um arquivo de codigo, o montador ja pode gravar em
`manifesto-montagem.md` tres campos que obtem com um comando: hash do conteudo, ultimo commit
que tocou o arquivo, e data desse commit — mais uma linha explicita quando essa data for
**posterior** a data do documento base, que e o sinal de alarme. O caso caro e o oposto:
reconstruir proveniencia perdida de arquivos legados anteriores ao baseline, que provavelmente
nao e recuperavel e nao e o que esta sendo pedido aqui.

## Custo de nao fazer

Toda medicao sobre codigo legado sai com escopo inflacionado e sem que ninguem no fluxo tenha
autoridade e visao para notar.

## Critério de morte

Instrumentar o montador para gravar (hash, ultimo commit, data) por arquivo de codigo
congelado, e rodar sobre os bundles ja existentes. Morre se, para **todos** os produtores de
claim ja congelados, a data do ultimo commit for **anterior** a data do documento base
correspondente — nesse caso a proveniencia ja esta implicitamente estabelecida e o campo e
redundante. Morre tambem se nenhum documento base do corpus tiver data anterior ao baseline de
2026-07-14, o que tornaria a janela vazia.

## Busca de duplicata

Buscado por `bundle`, `congel`, `provenien`, `versao` e `commit` nos titulos das 152
oportunidades existentes. Vizinhos, nenhum igual: `OP-151` (criada nesta mesma rodada) e sobre
**quais** arquivos o bundle congela — cobertura da lista de produtores; esta e sobre **qual
versao** de um arquivo ja congelado, eixo ortogonal. `OP-128` e `OP-133` sao sobre artefato
ausente do bundle, nao sobre a identidade temporal do artefato presente. `OP-141` e sobre
`research/ferramentas/` nao ser congelada, superficie distinta.

## Decisão

**Encerrada em 2026-08-31.** Instrumentado research/ferramentas/montar-contexto.js: nova funcao gitProvenance() (execFileSync, nao execSync -- evita a classe de bug de OP-403 no Windows) grava ultimo_commit/data_ultimo_commit por arquivo resolvido em resolveSources(), e mountContext() publica as duas colunas na tabela 'Fontes incorporadas' de prova-contexto.md. Best-effort, nunca lanca (arquivo fora do git vira campo vazio). Testado: smoke test real com planContext+mountContext sobre task descartavel confirma populamento correto (ex.: REGISTRY.md -> e11181c3/2026-08-26); suite completa (node test/run.js) permanece 242 passando/0 falhando antes e depois. A comparacao automatica contra a data do documento base fica fora do escopo (exigiria a ferramenta adivinhar qual entidade e 'documento base', julgamento que continua humano) -- e nota explicita no codigo explicando essa fronteira.
