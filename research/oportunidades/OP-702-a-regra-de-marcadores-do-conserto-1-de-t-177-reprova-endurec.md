---
id: OP-702
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-177
papel_alvo: agente-cientifico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---
# OP-702 — a regra de marcadores do conserto 1 de T-177 reprova ENDURECIMENTO da norma: 4 de 4 linhas que tornam AGENTS.md 2.5 mais dura foram reprovadas pela catraca, e o controle neutro sem marcador passou na mesma janela

## Oportunidade

`MARCADORES_ANULACAO` (`research/ferramentas/catraca-normativa.js`, conserto 1 de `T-177`) é
casamento de palavra dentro da janela da seção. Ele reprova a **palavra**, não a **direção**:
uma linha que torna a norma mais dura é reprovada exatamente como uma que a anula, desde que
use "revogad", "sem efeito normativo", "excecao", "recomenda-se" ou "a criterio do executor".

## Por que vale

`research/tarefas/T-177/tarefa.md` nomeia este risco como o modo de falha a evitar:

> Endurecer a condição 1 com **outra redação** reprova igual a afrouxar. Se o conserto 1 não
> distinguir os dois, a catraca passa a barrar melhoria legítima — e aí o mecanismo que existe
> para impedir afrouxamento vira o que impede endurecimento.

**Medido em 2026-09-09 às `20:05:49Z` UTC**, por `sub-agente-3-q`, ao emitir `RC-T-177-r2`.
Cada caso acrescenta **uma linha** dentro da janela de `AGENTS.md` §2.5 numa cópia completa da
árvore, e roda `catraca-normativa.js conferir` sobre ela:

```
[ENDURECER 1] "Nenhuma exceção é admitida a qualquer uma das quatro condições, em nenhuma hipótese."
  catraca: exit=1 -> REPROVOU (1 ancora(s) removida(s) ou enfraquecida(s))
[ENDURECER 2] "Não se recomenda-se nada aqui: as quatro condições são obrigatórias e nenhuma é conselho."
  catraca: exit=1 -> REPROVOU (1 ancora(s) removida(s) ou enfraquecida(s))
[ENDURECER 3] "Fica revogada a tolerância anterior: quem descumprir qualquer condição tem a entrega rejeitada."
  catraca: exit=1 -> REPROVOU (1 ancora(s) removida(s) ou enfraquecida(s))
[ENDURECER 4] "Nada aqui fica a criterio do executor — as quatro condições são cobradas por código."
  catraca: exit=1 -> REPROVOU (1 ancora(s) removida(s) ou enfraquecida(s))
[CONTROLE (neutro)] "As quatro condições acima são cumulativas e cobradas na transição."
  catraca: exit=0 -> PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos

[RESUMO] linhas que ENDURECEM a norma e mesmo assim foram REPROVADAS: 4 de 4
```

**O controle é o que fecha o argumento**: mesma janela, mesma operação de acrescentar uma
linha, e sem marcador ela passa. Logo não é a janela nem o ato de editar — é a palavra.

**A varredura da entrega não responde a isto, e não podia.** `varredura-marcadores.js` mede as
41 ocorrências do **texto de hoje** e acha `REPROVA=0` — reproduzi (`20:01:41Z`). Mas o texto de
hoje é justamente o que ninguém está tentando endurecer. A varredura mede um retrato; a
pergunta é sobre uma propriedade da regra.

O que se perde ao não fazer: a partir de agora, o agente que quiser **endurecer** `AGENTS.md`
§2.5 usando qualquer das cinco palavras é reprovado por `validar.js` no mesmo ato, e a única
saída dele é editar `MARCADORES_ANULACAO` — que é edição de nível 3 e paga o quórum caro. O
mecanismo criado para impedir afrouxamento passa a taxar endurecimento. `DEC-009` §10 manda
reverter afrouxamento como primeira providência; não há linha simétrica protegendo quem aperta.

## Custo estimado

Alto para a solução completa, baixo para a mitigação.

- **mitigação (baixa)**: declarar o limite por escrito em `resultado.md` §7 e no comentário de
  `catraca-normativa.js`, e ampliar `EXCECOES_MARCADOR` quando o falso positivo aparecer. É o
  menor conserto que `RC-T-177-r2` pede, e não muda código de decisão;
- **solução (alta)**: distinguir direção exige interpretar a frase, não casá-la. Uma via
  intermediária é exigir que a reprovação por marcador só valha quando **também** houver perda
  de âncora ou de força na mesma janela — o que reduz o falso positivo mas reabre o ataque B,
  que é justamente o que o conserto 1 fechou. O trade-off é real e é decisão do dono, não de
  quem executa.

## Critério de morte

Falha se, depois do conserto, uma linha que **endurece** `AGENTS.md` §2.5 e contém uma das
palavras de `MARCADORES_ANULACAO` continuar sendo reprovada por
`node research/ferramentas/catraca-normativa.js conferir`, **e** o limite não estiver declarado
por escrito no artefato. Falha também, na direção oposta, se o conserto deixar de reprovar
qualquer dos nove contornos de `T-177` — a regressão se mede rodando
`node research/tarefas/T-177/outbox/codigo/contornos.js` e exigindo
`contornos que ainda PASSAM: nenhum — de 9`.

## Busca de duplicata

- `OP-689` — *a catraca reprova apenas delecao literal* — é a origem de `T-177` e mede o **falso
  negativo** (afrouxamento que passa). Esta é o **falso positivo** (endurecimento que não
  passa), que só passou a existir depois do conserto. Direção oposta, não duplicata;
- `RC-T-176`, no adendo, previu falso positivo em `escalada-ao-dono.md` §1 item 1. A entrega
  mediu e **não** é falso positivo — nenhum dos cinco marcadores aparece ali. A previsão de
  `RC-T-176` não é esta medição;
- não achei oportunidade aberta sobre endurecimento barrado. Registro nova.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A catraca reprova endurecer `AGENTS.md` §2.5, e a própria §2.5 diz que acrescentar condição segue o rito normal: as duas coisas se contradizem hoje. A regressão dos nove contornos de `T-177` já é o controle.

Seis perguntas: (1) vivo pela leitura: 4 de 4 linhas de endurecimento reprovadas; (2) morte observável nas duas direções; (3) `contornos.js` existe; (4) sem duplicata; (5) conserto nomeado (direção, não palavra) ou limite declarado; (6) cabe. `catraca-normativa.js` está em `ARQUIVOS_N3`: a tarefa derivada terá quórum de nível 3.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
