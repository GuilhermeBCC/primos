---
id: OP-1052
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: T-319 (OP-1051): a regra §2.13 foi escrita so em norma, sem cobranca em codigo
papel_alvo: planejador
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# OP-1052 — validar.js nao cobra fronteira.md em lab ativo (AGENTS.md 2.13 sem cobranca em codigo)

## Oportunidade

`AGENTS.md` §2.13 (T-319) exige `fronteira.md` em toda linha de pesquisa nova, mas nada em código confere: `research/ferramentas/validar.js` aceita lab novo sem esse arquivo, e a regra depende de quem lê. Pedido: `validar.js` reprova lab com `lab.md` criado depois de 2026-12-02 sem `fronteira.md` com os quatro campos (melhor resultado publicado com marcador `[LIDO — ...]`, problema aberto, delta alvo, prazo de delta), e apenas avisa (não reprova) lab anterior a essa data até a próxima sessão que o tocar.

## Por que vale

Diretriz 3 (`AGENTS.md` §2.0): a regra não pode depender de alguém lembrar. Sem cobrança, §2.13 reproduz o defeito de `OP-1051` (precedência achada depois do trabalho: Hoede-Li +11 dias, Krpan-Povh +26 dias no lab de clique, Zagier 2017 só em 2026-12-02).

## Custo estimado

Uma tarefa de ferramenta, um check em `validar.js` mais teste. `validar.js` é nível 3 (`FLUXO.md` §14): vale o quórum de 3 linhagens e a catraca verde. O difícil é medir o campo "delta alvo" sem virar rito vazio: o check confere presença e marcador de leitura, não verdade.

## Critério de morte

Morre se um lab fixture sem `fronteira.md` e com `lab.md` posterior a 2026-12-02 passar no `validar.js` novo, se um lab anterior a essa data sem fronteira passar a ser reprovado (a regra manda a linha viva escrever na próxima sessão, não parar), ou se algum lab exigir decisão humana para abrir (diretriz 3).

## Busca de duplicata

`grep -r -l -i -E "fronteira.md" research/ferramentas research/testes` (rodado na T-319): sem hit antes de a §2.13 existir; esta OP é a única que pede a cobrança. Origem: T-319, que declarou a cobrança em código opcional e não a fez.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
