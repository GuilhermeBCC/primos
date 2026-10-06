---
id: OP-708
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-077 (revisao critica RC-T-077-r6, sub-agente-1-ah)
papel_alvo: revisor-critico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-708 — a varredura de completude de uma volta de conserto e ancorada na familia de defeito que a devolucao anterior nomeou, nao no documento: em T-077 o titulo da anomalia A3 nega o que o bloco 4 da propria saida congelada mede duas linhas abaixo, e a contradicao sobreviveu a 6 passagens do executor, 5 pareceres e 4 devolucoes formais sem ser nomeada uma vez

## Oportunidade

A varredura que uma volta de conserto usa para provar completude é construída a partir das
**frases do defeito nomeado pela devolução anterior**, e não a partir do documento; logo ela
não pode alcançar defeito de outra família, e defeito de outra família se acumula sem ser
nomeado, por quantas voltas houver.

## Por que vale

**Medido em `T-077`, e é o caso mais varrido do ledger.** Seis passagens do executor, cinco
pareceres de mérito (`RC-T-077`, `-r2`, `-r3`, `-r4`, `-r5`) e quatro devoluções formais
(`000021`, `000027`, `000033`, `000039`), todas da mesma família: *afirmação superada sobre a
condição 2 sobrevivendo em ocorrências que a devolução anterior não enumerou*. A 6ª passagem
chegou a institucionalizar a varredura, publicando o comando dentro do próprio resultado
(`outbox/resultado.md` §0.4): `grep -n -iE "cinco leituras|tr[êe]s leituras|nenhuma (das )?(cinco )?leitura|degenerad"`.

Toda a energia foi para essa família. **Fora dela, uma contradição direta ficou intocada:**
`outbox/resultado.md` linha **744**, o título da anomalia A3, afirma *"nenhum rótulo do estrato
2 separa 5 de 31"*; as linhas **746-749**, corpo da mesma seção, afirmam o oposto — *"os três
separam 5 de 31, não apenas 5 de 24"* —, e o bloco 4 de `outbox/tabelas/saida_analise.txt`
publica `separa_tambem_nas_36=true` para `E-rep`, `E-ordensStab` e `E-perfilLocalCanon`.
Recomputei por disjunção de valores sobre as duas tabelas do bloco 5 (29 + 7), sem usar o
censo do módulo: os três separam nas 36; `E-tamanho` e `E-stabOrdem` não.

**A ausência é medida, não impressão:** `grep -rl "separa 5 de 31\|estrato 2 separa"` sobre
`research/tarefas/T-077/eventos/` e `research/revisoes/` devolve **vazio**, e `grep -c "A3"`
sobre os 43 eventos da tarefa devolve **zero** em todos. Nenhum dos cinco pareceres e nenhuma
das quatro devoluções nomeou a linha 744 uma vez. `RC-T-077-r3` chegou a ler o corpo e escreveu
*"A3 confere"* — leu a seção e não comparou o título com ela.

O que se perde ao não fazer: o custo da volta é pago por família de defeito, não por documento,
e o documento cresce (1.073 linhas hoje) enquanto a fração auditada por volta encolhe.

## Custo estimado

Baixo, e é de leitura. Duas rotas, nenhuma exige medição nova: (a) exigir que a volta de
conserto declare qual varredura cobriu **o documento** — títulos de seção contra a medição da
própria seção, e afirmações de ausência contra a fonte congelada que as decidiria — além da
varredura da família nomeada; (b) na revisão de mérito, tratar título de seção como afirmação
sujeita à pergunta 9 do papel, e não como rótulo.

## Critério de morte

Falha se, aplicada a rota (a) às voltas de conserto já registradas no ledger, o conjunto de
defeitos que ela teria alcançado e que a varredura por família não alcançou for **vazio** —
porque então a âncora na família nomeada não perde nada e o custo extra não se paga. `T-077`
linha 744 é o primeiro elemento conhecido desse conjunto; se ele for o único em toda a
história, a oportunidade é anedota e não defeito.

## Busca de duplicata

Busquei em `oportunidades.js listar --estado aberta` (116 abertas) por `devolu`, `volta`,
`varredura`, `grep`, `passagem`, `loop`, `ciclo`, `reentrega`, `titulo`, `cabecalho`, `secao`.
Quatro candidatas, e nenhuma cobre isto:

- **`OP-616`** — *conserto de UMA FRASE pedido por parecer trava duas voltas: o crítico não
  escreve na outbox e o executor recusa aplicar por ser 'de mérito'*. Mede **quem** aplica o
  conserto; esta mede **o que a volta varre**;
- **`OP-619`** — *parecer 'maior' e 'menor' não tem carregador*. Mede o resíduo que sai da
  tarefa fechada; esta mede o resíduo que nunca chega a ser parecer;
- **`OP-587`** — motivo de transição de entrega aceita placeholder. Outro objeto;
- **`OP-653`**, **`OP-686`** e **`OP-662`** — as três de `T-077`, todas sobre o **instrumento da
  condição 2** e sobre a coordenada de `R-13`. São exatamente a família que a varredura já
  cobre, e é o contraste que esta oportunidade usa, não a duplicata dela.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real e tem critério de morte observável, e não bloqueia tarefa viva. Espera vaga. `T-077` é o caso: 9 pareceres (`ls research/revisoes | grep RC-T-077`), 6 com `estado: aberta` e `severidade: maior` (`grep ^estado:` e `^severidade:`). O custo que esta OP descreve já foi pago várias vezes.

Seis perguntas: (1) vivo; (2) morte observável sobre as voltas no ledger; (3) ledger existe; (4) sem duplicata; (5) rota (a) nomeada; (6) cabe se a tarefa medir antes de propor.
