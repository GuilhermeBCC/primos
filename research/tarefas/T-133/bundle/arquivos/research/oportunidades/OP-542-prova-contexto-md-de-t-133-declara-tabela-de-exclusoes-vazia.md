---
id: OP-542
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-133
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-542 — prova-contexto.md de T-133 declara tabela de exclusoes vazia enquanto omite research/linhagens/, o corpus sobre o qual todos os numeros da entrega sao medidos

## Oportunidade

A tabela de exclusões do bundle registra o que foi **removido por decisão**, mas não o que
nunca entrou por volume — então um bundle pode declarar "nada foi excluído" enquanto omite
o corpus inteiro que a tarefa manda medir, e a pergunta 10 do `revisor-critico` fica sem
objeto exatamente onde mais precisaria dele.

## Por que vale

Medido em T-133. `bundle/prova-contexto.md` congela 36 fontes, e declara:

- tabela **Exclusoes**: vazia;
- tabela **Referencias nao resolvidas**: vazia;
- `totalBytes` 461 631 contra teto de 1 000 000 — folga de mais de metade.

Mas a `tarefa.md` nomeia como **primeira** entrada por caminho `research/linhagens/` (os 548
documentos), e **todos** os números da entrega — o censo das 374, a amostra de 25, as faixas
do plano — são medidos sobre eles. Nenhum dos 548 está entre as 36 fontes congeladas. O que
o bundle congelou foi a governança e a taxonomia; o objeto da medição ficou de fora, e o
registro de exclusões não diz isso.

Consequência prática, não teórica: para conferir qualquer número de T-133 o crítico teve de
sair do bundle e ir ao git (`git show 3c7686f1:<destino>`). Um bundle que afirma exclusão
zero descreve mal o que o executor tinha em mãos, e a pergunta 10 — *"a seleção de fontes
exclui algo que mudaria a conclusão?"* — é respondida contra uma lista que não menciona a
maior omissão.

Isto não acusa quem montou: 548 documentos provavelmente **devem** ficar fora por volume. O
defeito é o silêncio. A regra de `DESPERTAR.md` para o teto de oportunidades já resolve o
mesmo problema do jeito certo — o corte **nunca é silencioso**, vira `oportunidades_omitidas`
com quantas, de quantas e o critério. A montagem de bundle não tem o equivalente.

## Custo estimado

Baixo. Registrar na `prova-contexto.md` uma seção de **entradas declaradas na tarefa que não
foram congeladas**, com o caminho, a contagem e o motivo (volume, teto, diretório). O
montador já resolve os caminhos da `tarefa.md`; o que falta é comparar essa lista com a de
fontes incorporadas e imprimir a diferença.

O que a tornaria cara é tentar decidir automaticamente **o que** congelar — não é disso que
se trata; trata-se de dizer o que não foi.

## Critério de morte

Rodar a montagem instrumentada sobre os últimos 10 bundles e medir quantos declaram exclusão
vazia enquanto omitem uma entrada nomeada na própria `tarefa.md`. Se forem 0 ou 1, T-133 é
caso isolado, o registro não paga o código, e a tarefa falha — o conserto correto passa a ser
uma linha de norma, não instrumentação.

## Busca de duplicata

Buscado em `oportunidades.js listar --papel-alvo agente-cientifico --estado aberta` e na
lista servida na ordem de `agente-2` em 2026-08-31. `OP-027` é o parente mais próximo — *"o
bundle de T-032 omitiu os pareceres que já localizavam os artefatos"* — e difere no eixo: ela
é sobre **roteamento de achado** entre tarefas, e foi o que originou a rota de
`oportunidades` no despertar. Esta é sobre a **prova de contexto declarar completude que não
tem**. Nenhuma duplicata encontrada.

## Decisão

**Encerrada em 2026-09-01.** Mesmo conserto de `OP-534`/`OP-538` (mesma causa raiz, três
tarefas): `research/ferramentas/montar-contexto.js` ganhou `entradasPorCaminhoDaTarefa()` e
`entradasNaoCongeladas()`, e `mountContext()` publica a diferença em
`## Entradas nomeadas na tarefa e nao congeladas` de `prova-contexto.md` quando há gap — sem
decidir o que congelar, só tornando a omissão visível (o pedido explícito desta OP).

Validado contra o bundle real: rodando a comparação sobre
`research/tarefas/T-133/bundle/{tarefa.md,prova-contexto.md}` ela reproduz `research/linhagens/`
como gap — o corpus de 548 documentos que este achado apontou como a maior omissão — e também
sinaliza `research/governanca/protocolos/migracao-entidade.md` como não congelado, achado
adicional que o parecer original não citou. Dois testes novos em
`research/testes/operacao.test.js` cobrem caso com gap e sem gap. `node --test
research/testes/operacao.test.js` — 158 testes, 158 passando.

Encerrada por cima do parecer bloqueante `RC-T-133` (`--mesmo-com-parecer true`): a severidade
bloqueante desse parecer vem dos achados 1-4 (contagens erradas do censo de `T-133`, não
relacionado a `montar-contexto.js`); o achado 6, que corresponde a esta OP, é severidade
`maior`, não bloqueante.
