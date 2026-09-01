---
id: OP-534
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-131, parecer RC-T-131 achado 1
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-534 — prova-contexto.md declara Exclusoes vazia enquanto o bundle omite 4 das 5 ENTRADAS POR CAMINHO da tarefa: em T-131 faltaram projetar.js, projetar-espinha.js, evidencias/brain/ e nucleo.test.js, e nada compara a lista da tarefa com as fontes congeladas

## Oportunidade

`research/tarefas/T-131/bundle/prova-contexto.md` declara as tabelas `## Exclusoes` e
`## Referencias nao resolvidas` **vazias**, enquanto `bundle/arquivos/` não congela 4 das 5
`ENTRADAS POR CAMINHO` que `tarefa.md` nomeia — `research/ferramentas/projetar.js`,
`research/ferramentas/projetar-espinha.js`, `research/evidencias/brain/` e
`research/testes/nucleo.test.js` (só `research/migracao/propriedade.md` está congelado). Nada
em `montar-contexto.js` compara a lista nomeada pela tarefa com o que a montagem de fato
incorporou.

## Por que vale

A pergunta 10 do `revisor-critico` — *"a seleção de fontes exclui algo que mudaria a
conclusão?"* — só funciona se a tabela de exclusões for fiel. Uma tabela vazia que na verdade
omite 4 de 5 entradas nomeadas passa a mensagem errada: "nada ficou de fora". A conclusão de
`T-131` sobreviveu porque o revisor confirmou as fontes lendo do repositório vivo, mas isso é
sorte de disciplina, não garantia do mecanismo.

## Custo estimado

Baixo: comparar os caminhos nomeados em `ENTRADAS POR CAMINHO` de `tarefa.md` contra `Fontes
incorporadas`/`Exclusoes`/`Referencias nao resolvidas` já resolvidas pela montagem, e publicar a
diferença.

## Critério de morte

Se ao rodar a comparação contra os últimos bundles a maioria já declarar a omissão em
`Exclusoes`/`Referencias nao resolvidas`, T-131 é caso isolado e não há defeito sistêmico.

## Busca de duplicata

`OP-538` (mesmo padrão em T-135, seis de seis) e `OP-542` (mesmo padrão em T-133, o corpus
inteiro de `research/linhagens/`) são a mesma causa raiz medida em três tarefas diferentes;
nenhuma OP aberta cobria o mecanismo de comparação em si antes desta rodada.

## Decisão

**Encerrada em 2026-09-01.** Conserto real: `research/ferramentas/montar-contexto.js` ganhou
`entradasPorCaminhoDaTarefa()` (extrai os caminhos entre crases do parágrafo `ENTRADAS POR
CAMINHO:` de `tarefa.md`, terminando no próximo rótulo em maiúsculas ou fim de texto) e
`entradasNaoCongeladas()` (compara cada um contra `sources.resolved`/`exclusions`/`unresolved`,
com correspondência de prefixo para entradas de diretório e coringa simples para `RC-T-126-*.md`
etc.). `mountContext()` agora publica, quando há gap, a seção `## Entradas nomeadas na tarefa e
nao congeladas` em `prova-contexto.md` — não bloqueante, porque decidir o que congelar continua
sendo do plano, só a omissão deixa de ser muda.

Validado contra os três bundles reais que motivaram OP-534/OP-538/OP-542: rodando a comparação
sobre `research/tarefas/T-131/bundle/{tarefa.md,prova-contexto.md}` ela reproduz exatamente os 4
gaps que este achado mediu (mais `AGENTS.md`, citado na mesma frase e não contado pelo revisor
humano — falso positivo defensável, não falso negativo). Dois testes novos em
`research/testes/operacao.test.js` (`"OP-534/OP-538/OP-542: ..."`) cobrem o caso com gap e o
caso sem gap. `node --test research/testes/operacao.test.js` — 158 testes, 158 passando.
