---
id: OP-215
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-057 (atestado de rito, revisor-integrador, agente-3)
papel_alvo: revisor-critico
criado_em: 2026-08-19
medido_em:
  - research/ferramentas/oportunidades.js@35f60ed1c457
  - research/ferramentas/propor.js@25abc223ec08
atualizado_em: 2026-08-19
---

# OP-215 — o rodape de propostas.md contradiz o evento canonico em 2 de 5 propostas de T-057: propor.js confirmar rotula recusada nao selecionada pelo revisor o que o critico aceitou e encaminhou por oportunidades.js (OP-212, OP-213)

## Oportunidade

`propor.js confirmar` registra sob o rotulo **recusada** tres desfechos diferentes, e por
isso o rodape de `outbox/propostas.md` afirma o contrario do evento canonico: em `T-057` as
propostas 4 e 5 aparecem como *"recusada ... nao selecionada pelo revisor"* enquanto o
evento 000012 do ledger hash-encadeado registra que o critico as **aceitou** e as encaminhou
por `oportunidades.js` — e `OP-212` e `OP-213` existem no disco, provando o encaminhamento.

## Por que vale

Medido em `T-057` durante o atestado de rito, lendo as duas fontes lado a lado:

| proposta | rodape de `propostas.md` | evento canonico 000012 | disco |
|---|---|---|---|
| 1 | criada `T-069` | criada `T-069` | `T-069` existe |
| 2 | criada `T-070` | criada `T-070` | `T-070` existe |
| 3 | recusada: nao selecionada pelo revisor | RECUSADA, com motivo escrito na tabela do parecer | — |
| 4 | recusada: nao selecionada pelo revisor | **ACEITA**, encaminhada por `oportunidades.js` | `OP-212` existe |
| 5 | recusada: nao selecionada pelo revisor | **ACEITA**, encaminhada por `oportunidades.js` | `OP-213` existe |

Duas causas independentes, ambas lidas em `research/ferramentas/propor.js`:

1. **o filtro `--aceitar` corta antes do despacho por canal.** A linha 121 empurra para
   `recusadas` com motivo `"nao selecionada pelo revisor"` qualquer bloco fora de
   `--aceitar`, e so quem sobrevive a ela chega a linha 149, que e onde um bloco
   `### oportunidade:` recebe o motivo correto (`"encaminhar por oportunidades.js criar"`).
   O critico rodou `--aceitar 1,2` porque 4 e 5 nao viram tarefa — e com isso perdeu a
   unica linha que registraria que elas foram aceitas;
2. **`recusadas` e um balde unico para tres desfechos** — nao selecionada, malformada (sem
   criterio de morte, linha 123) e aceita-mas-encaminhada-por-outro-canal (linha 149) — e a
   renderizacao da linha 170 carimba `**recusada**` nos tres.

O que se perde ao nao fazer: `propostas.md` e a projecao que sobra na pasta depois que a
tarefa fecha, e quem a ler sem abrir o ledger conclui que dois achados foram descartados
por nao valerem o ciclo. E a forma exata que `revisor-integrador.md` secao 8 nomeia —
divergencia de projecao contra o canonico — e nesta instancia a projecao inverte o sinal da
decisao, em vez de apenas empobrece-la.

## Custo estimado

**Baixo, e nao toca a maquina de estados.** O conserto minimo e de vocabulario, dentro de
`propor.js`: separar o balde `recusadas` em `recusadas` e `encaminhadas`, e mover a
checagem de canal (`p.tipo`) para ANTES do filtro `--aceitar`, de modo que um bloco
`### oportunidade:` aceito nao dependa de estar na lista de tarefas aceitas. A linha 170 passa
a renderizar dois rotulos. Nada disso altera evento, estado nem porta.

O que a torna mais cara do que parece: `propostas.md` ja escritas nao sao reescritas por
este conserto, entao os rodapes historicos continuam mentindo, e a tarefa tem de decidir
por escrito se remedia o passado ou so o futuro — `T-057` e a instancia conhecida.

## Critério de morte

Rodar `propor.js confirmar` sobre uma pasta de teste com quatro blocos — uma `### tarefa:`
com criterio de morte, uma `### tarefa:` sem criterio de morte, uma `### oportunidade:` e
uma segunda `### oportunidade:` — passando `--aceitar` de modo a aceitar a primeira tarefa e
a primeira oportunidade, e ler o rodape gerado.

Falha se qualquer uma ocorrer:

- a oportunidade aceita aparecer sob o rotulo `**recusada**`;
- a oportunidade aceita trouxer o motivo `"nao selecionada pelo revisor"` em vez do comando
  de encaminhamento;
- a tarefa malformada e a tarefa nao selecionada ficarem indistinguiveis no rodape;
- o rodape de `T-057` continuar afirmando que 4 e 5 foram recusadas **e** a tarefa nao tiver
  registrado por escrito a decisao de nao remediar o passado.

Se as quatro passarem e alguem ainda ler o rodape ao contrario do ledger, a causa nao era o
vocabulario de `propor.js` e esta oportunidade estava errada.

## Busca de duplicata

Buscado em `research/oportunidades/` por `propor.js` e por `propostas`. Encontradas duas
vizinhas, e **nenhuma cobre isto**:

- `OP-212` — `propor.js confirmar` carimba `role: agente-cientifico`, `classe: pesquisa` e
  `prioridade: 3` em toda tarefa criada. E sobre o que a ferramenta **grava na tarefa
  criada**; esta e sobre o que ela **grava no rodape sobre a tarefa nao criada**;
- `OP-213` — o bundle do papel `diretor` nao congela `propor.js` nem o formato de
  `propostas.md`. E sobre o bundle nao carregar a ferramenta; esta e sobre a saida da
  ferramenta contradizer o canonico.

Buscado tambem por `divergencia de projecao`. Nenhuma oportunidade aberta carrega
`classe_defeito: divergencia-nao-comparada` sobre `propor.js`. (`OP-100`, a vizinha tematica
mais proxima, e `residuo-de-conserto` e tem outro objeto — conferido no front matter dela,
nao suposto.)

## Decisão

Encerrada em 2026-08-25. `confirmar` agora separa `encaminhadas` de `recusadas`; oportunidade
é encaminhada antes do filtro de tarefas, e o rodapé/CLI usam o rótulo `encaminhada`. Tarefa
malformada e tarefa não selecionada continuam recusadas com motivos distintos. O rodapé
histórico de `T-057` não foi reescrito: é registro datado e append-only; esta decisão declara
explicitamente que a correção vale para novas decisões e que o evento canônico de `T-057`
continua arbitrando o passado. A regressão `OP-215: oportunidade encaminhada nao vira recusa
nem depende do filtro de tarefas` passou, junto das vizinhas, pelo comando
`node --test --test-name-pattern "executor propoe|OP-067|OP-291|OP-215"
research/testes/operacao.test.js` (4 testes, 0 falhas).
