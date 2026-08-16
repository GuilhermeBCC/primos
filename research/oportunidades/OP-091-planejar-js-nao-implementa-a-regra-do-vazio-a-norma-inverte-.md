---
id: OP-091
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: colocar ciencia na esteira expos o furo, 2026-08-15
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-091 — planejar.js nao implementa a regra do vazio: a norma inverte a ordem com dois pulsos zero e o codigo ordena so por tipo

## Oportunidade

`planejador.md` §4 (regra do vazio) manda inverter a ordem — pesquisa com artefato pronto
à frente de defeito de rastreabilidade — quando dois pulsos consecutivos medem zero
hipótese testada; mas `planejar.js:142` ordena candidatas só por
`PRIORIDADE_TIPO = { defeito: 0, pesquisa: 1, registro: 2 }`, sem ler o pulso e sem
distinguir defeito-que-bloqueia (classe 1) de defeito-de-rastreabilidade (classe 2). Norma
e código divergem e nada os compara.

## Por que vale

O caso já aconteceu: em 2026-08-15, com o pulso medindo zero, a triagem encheu as 8 vagas
com defeitos e as 5 OPs de pesquisa elegíveis ficaram atrás de ~19 defeitos na fila. Se o
pulso de amanhã medir zero de novo, a regra do vazio estará formalmente em vigor
(`retrospectiva.js` emitirá o achado `regra-do-vazio`) — e o `planejar.js` continuará
ordenando como se nada, porque ninguém o ensinou. A norma sem o código é promessa.

## Custo estimado

Médio, e o desenho é parte da tarefa: (a) ler a marca `<!-- pulso hipoteses_testadas=N -->`
das duas retrospectivas mais recentes (mesma técnica de `retrospectiva.js pulsoAnterior`);
(b) decidir como distinguir mecanicamente classe 1 de classe 2 — candidato natural:
defeito cuja entidade-alvo tem parecer bloqueante aberto (`revisao-critica.js bloqueios`)
é classe 1, o resto é classe 2; (c) inverter só classe 2 × pesquisa. A decisão (b) deve
ficar declarada em comentário, como os LIMIARES da retrospectiva.

## Critério de morte

Com duas retrospectivas consecutivas marcando `hipoteses_testadas=0` e ≥1 OP de pesquisa
elegível na fila, rodar `planejar.js --criar` com 1 vaga: se a vaga for para defeito de
rastreabilidade em vez da pesquisa, a tarefa derivada falhou.

## Busca de duplicata

Buscado "regra do vazio", "inverte", "PRIORIDADE" em `research/oportunidades/`: OP-054/055
(em tarefa) tratam do gatilho da retrospectiva e do relógio de parada — plumbing do
medidor, não da ordem do planejador. Nenhuma OP viva sobre a inversão.

## Decisão

**Consertada em 2026-08-15.** `planejar.js` ordenava por três baldes de `tipo`
(`defeito: 0, pesquisa: 1, registro: 2`) uma norma que enumera **cinco classes**, e não lia
o pulso. Agora lê as cinco, com sinais mecânicos, e aplica a regra do vazio.

## As cinco classes, e como cada uma é reconhecida

| classe do papel §4 | sinal mecânico |
|---|---|
| 1 — defeito que **bloqueia** | a oportunidade nomeia entidade que está no mapa de `bloqueios()` — *"parecer crítico aberto contra entidade"*, nas palavras do papel |
| 2 — defeito de rastreabilidade | defeito que não nomeia entidade bloqueada |
| 3 — pesquisa **com artefato pronto** | cita caminho que **resolve em disco** |
| 4 — pesquisa sem artefato | não cita caminho que resolva |
| 5 — registro | `tipo: registro` |

**Classificar defeito por `classe_defeito` seria adivinhar**: aquela taxonomia descreve o
*tipo* do defeito (`divergencia-nao-comparada`, `residuo-de-conserto`…), não se há trabalho a
jusante se apoiando no que está contestado. O mapa de bloqueios responde exatamente isso.

**O sinal da classe 3 é proxy declarado, não definição.** Citar script existente não garante
que o dado esteja produzido. Ele erra para o lado de promover pesquisa — que é o lado certo
de errar justamente quando a regra do vazio está em vigor.

## O efeito, medido na fila real

| | pesquisa nas 8 primeiras vagas |
|---|--:|
| ordem de hoje (regra fora de vigor) | **0** |
| com a regra em vigor | **5** |

As duas de classe 1 (`OP-083`, `OP-100`, ambas nomeando `T-038`, que tem parecer bloqueante
aberto) **continuam primeiro nos dois cenários**. A troca é só entre 2 e 3, e a frase que a
limita é do próprio protocolo: *"pesquisa sobre base contestada não é pesquisa válida"*.

## Onde o leitor do pulso mora, e por quê

`regraDoVazio()` foi para `retrospectiva.js`, que é quem **escreve** os marcadores
`<!-- pulso hipoteses_testadas=N -->`, e é exportada de lá. Um segundo leitor dentro de
`planejar.js` divergiria deste na primeira mudança de formato — foi exatamente o que
aconteceu hoje entre `historico.js` e a cópia do parser dentro de `validar.js`.

Ela exige **dois pulsos medidos e consecutivos** com zero. Um só não basta, e ausência de
pulso tampouco: inverter a ordem de escolha por falta de dado seria a mesma falha que a
regra existe para acusar.

## Estado hoje, e o que isso quer dizer

Pulsos lidos: `2026-08-14 = 1` e `2026-08-15 = 0`. **A regra não está em vigor** — e é o
resultado certo. Se o próximo pulso medir zero, ela entra **sozinha**, sem ninguém decidir
nada, que é o que o protocolo chama de *"consequência automática, não proposta"*.

**O que ficou de fora:** `PRIORIDADE_TAREFA` — a prioridade de *atendimento* da tarefa já
criada — continua com três baldes. É outra escala, e a norma não pede que ela mude junto.
