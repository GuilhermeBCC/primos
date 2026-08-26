---
id: OP-370
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-096
papel_alvo: montador-contexto
criado_em: 2026-08-24
medido_em:
  - AGENTS.md@e6ae2d1e532e
  - research/tarefas/T-096/bundle/arquivos/research/governanca/papeis/agente-cientifico.md@9307acc851c8
  - research/tarefas/T-096/bundle/instrucoes.md@7f1b99fd7a43
  - research/tarefas/T-096/bundle/papel.md@0ac97eba949a
atualizado_em: 2026-08-26
---

# OP-370 — a pergunta de transferencia entre frentes que revisor-integrador.md secao 10 exige de toda entrega integrada nao existe em bundle nenhum nem em agente-cientifico.md: T-096 chega a em_conformidade com zero ocorrencia de 'estrutura abstrata', 'frentes candidatas' ou 'risco de falsa analogia'

## Oportunidade

`revisor-integrador.md` secao 10 obriga: *"Toda entrega integrada com resultado responde por
escrito: a estrutura abstrata disto se aplica a outra frente?"*, e manda registrar estrutura
abstrata, frentes candidatas, custo real e risco de falsa analogia. **A obrigacao existe em
exatamente 1 dos 7 arquivos de papel — o do integrador — e em nenhum outro lugar do fluxo.**
Medido em 2026-08-24, na raiz do repositorio:

| medida | valor |
|---|---|
| `bundle/instrucoes.md` existentes | **75** |
| desses, que citam `transferenc` / `estrutura abstrata` / `falsa analogia` / `frentes candidatas` | **0** |
| `outbox/resultado.md` existentes | **72** |
| desses, que respondem a pergunta | **0** |
| arquivos em `research/governanca/papeis/` que citam a obrigacao | **1** (`revisor-integrador.md`) |

Comandos: `grep -rliE 'transferenc|estrutura abstrata|falsa analogia|frentes candidatas'
research/tarefas/T-*/bundle/instrucoes.md` e o mesmo padrao sobre
`research/tarefas/T-*/outbox/resultado.md`.

**A falseavel:** o executor nao pode cumprir a secao 10 porque nenhum artefato que ele le a
contem — nem `agente-cientifico.md`, nem `bundle/papel.md`, nem `bundle/instrucoes.md`. O
integrador e o unico que sabe da regra, e ele so a encontra quando ja e tarde para pedi-la sem
uma volta inteira de devolucao.

## Por que vale

O achado apareceu ao integrar `T-096`, e a saida disponivel media a desproporcao: devolver por
um paragrafo custa a rota inteira `devolvida -> reivindicada -> executando -> resultado_entregue
-> em_revisao -> em_conformidade -> concluida`, seis degraus e seis atores, por um defeito que
**nao e do executor**. `revisor-integrador.md` secao 7 diz que defeito fora da `outbox/` nao se
devolve, e `OP-354` ja mede que a saida prescrita (`bloqueada`) e recusada a partir de
`em_conformidade`. Entao a regra hoje tem tres saidas e as tres sao ruins: devolver (mira o ator
errado), falhar (destroi resultado valido) ou aceitar em silencio — e 72 de 72 entregas
seguiram a terceira sem que ninguem registrasse que a secao 10 nao correu.

**O que se perde ao nao fazer:** o proposito da secao 10 e que uma medicao cara em uma frente
gere hipotese barata em outra. Com 72 entregas e zero respostas, esse canal nunca existiu. Nao e
que as transferencias tenham sido julgadas inexistentes — a pergunta nunca foi feita.

## Custo estimado

**Baixo, e o barato e o ponto.** Uma linha no gerador de `instrucoes.md` (a secao de criterios
de aceitacao) e um item em `agente-cientifico.md`. Zero corrida, zero recomputacao, nenhuma
entrega existente precisa ser reaberta. O que a encareceria e decidir se a resposta e
obrigatoria em toda entrega ou so nas que produzem resultado positivo — decisao de `diretor`,
nao de quem implementa.

## Critério de morte

Morre se, depois do conserto, um bundle novo for montado e o `grep -riE 'estrutura abstrata|
frentes candidatas|falsa analogia'` sobre o seu `bundle/instrucoes.md` continuar dando **zero
acertos** — porque entao a regra segue existindo so no arquivo de quem cobra e nao no de quem
executa, e o conserto nao tocou a causa.

Morre tambem, por via oposta, se a leitura correta da secao 10 for que a pergunta e do
**integrador** e nao da entrega — isto e, se o integrador deve responde-la ele mesmo no ato de
integrar. Nesse caso nao ha defeito no bundle, ha defeito na redacao da secao 10, que diz *"a
entrega responde"*, e o conserto e outro: reescrever a secao. A medicao que decide: qualquer
registro no repositorio em que um integrador tenha respondido a pergunta por conta propria. Em
2026-08-24 nao ha nenhum.

## Busca de duplicata

`grep -rliE 'transferenc.*frente|estrutura abstrata|falsa analogia' research/oportunidades/*.md`
— **zero acertos**, nenhuma das 369 oportunidades anteriores toca o assunto. Conferidas as
vizinhas por tema: `OP-249` e `OP-251` medem a allowlist da outbox (o que a entrega pode
anexar), nao o que ela deve conter; `OP-213` mede bundle do papel `diretor` que nao congela a
ferramenta que o papel exige — mesma **forma** (papel pede o que o bundle nao carrega), objeto
diferente; `OP-176` mede `AGENTS.md` inalcancavel por bundle. Nenhuma cobre a secao 10.

## Decisão

**Encerrada em 2026-08-26.** A pergunta de transferência agora está no papel do executor e é
injetada em `bundle/instrucoes.md` durante toda montagem, inclusive quando o manifesto foi
escrito manualmente. A entrega responde `sim` ou `não`; no ramo positivo registra estrutura,
frentes candidatas, custo real e risco de falsa analogia.

O comando `node --test --test-name-pattern "OP-370|OP-174|OP-249 OP-251 OP-344"
research/testes/operacao.test.js` passou **3/3**. A regressão lê o bundle montado e confere os
três elementos que antes tinham zero ocorrência.
