---
id: OP-700
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-177
papel_alvo: revisor-critico
criado_em: 2026-09-09
atualizado_em: 2026-09-14
---
# OP-700 — parecer que e so o gabarito vazio satisfaz o portao PARECER_AUSENTE e o despertar manda transicionar sobre ele: RC-T-177 tem 35 linhas, corpo inteiro sao os comentarios HTML do template, e a ordem servida dizia nao refaca a revisao o que falta e transicionar

## Oportunidade

`revisao-critica.js criar` grava o parecer com o gabarito por preencher, e nada — nem o portão
`PARECER_AUSENTE`, nem `validar.js`, nem o `despertar` — confere se o corpo foi escrito. Um
arquivo cujo corpo é integralmente os comentários HTML do template satisfaz o degrau de mérito
e habilita `em_revisao → em_conformidade`.

## Por que vale

**Medido em 2026-09-09.** `research/revisoes/RC-T-177-os-nove-contornos-fecham-e-o-quorum-morde-mas-o-conserto-1-n.md`
(`severidade: maior`, `estado: aberta`, `ator: agente-3`, criado às `19:50:46Z`) tem **35
linhas**. Depois do título, o arquivo inteiro é:

```
## Contrato e execução

<!-- o que a entidade promete afirmar, o que o artefato de fato mede, e a lacuna -->

## Achados

<!-- um item por achado, com severidade e MENOR conserto -->
...
```

Nenhum achado, nenhuma severidade justificada, nenhuma explicação rival, nenhum "o que não
caiu". Só o título afirma alguma coisa.

E o `despertar` da rodada seguinte, servido a `sub-agente-3-q` às `19:52Z`, trouxe no `porque`:

```
"parecer de merito JA ESCRITO (research/revisoes/RC-T-177-...-o-conserto-1-n.md [maior],
escrito por agente-3): nao refaca a revisao. O que falta e transicionar — 'em_conformidade'
se a severidade permitir"
```

Ou seja: o fluxo lê **a existência do arquivo e o campo `severidade` do frontmatter**, e a
partir disso instrui o próximo ator a **não** revisar. Um gabarito vazio vira, por essa rota,
um caminho direto para `em_conformidade` sem que mérito nenhum tenha sido julgado — que é
exatamente o que `AGENTS.md` §2.5 condição 3 existe para impedir.

O que se perde ao não fazer: a condição 3 passa a ser satisfeita por um arquivo criado, e não
por um parecer emitido. É a mesma diferença entre a âncora presente e a norma em vigor que
`T-176`/`T-177` gastaram duas voltas para fechar em `AGENTS.md` — aqui ela está aberta no
próprio instrumento que mede aquilo.

## Custo estimado

Baixo, e há duas metades independentes:

1. **`revisao-critica.js`**: recusar `criar` que deixe seções obrigatórias com o comentário do
   gabarito intacto, ou marcar o parecer como `rascunho` até o corpo existir. Uma função de
   conferência sobre as cinco seções que o papel `revisor-critico` §9 já nomeia;
2. **`despertar.js`**: só emitir o `porque` de "não refaça a revisão" quando o parecer tiver
   corpo; caso contrário, servir a ordem como revisão a fazer.

O que a torna cara: decidir o limiar do que é "corpo escrito" sem criar um portão que rejeite
parecer legitimamente curto. Um parecer de duas frases pode ser um parecer válido; um parecer
que ainda tem `<!-- um item por achado -->` dentro não é.

## Critério de morte

Falha se, depois do conserto, um parecer criado por `revisao-critica.js criar` e **não
editado** ainda: (a) passar no portão `PARECER_AUSENTE` numa transição para `em_conformidade`,
**ou** (b) produzir no `despertar` um `porque` que instrua o ator a não refazer a revisão. As
duas medições são por comando, com a saída colada.

## Busca de duplicata

Busquei entre as oportunidades roteadas para `revisor-critico` e entre as que nomeiam `T-177`
no título, servidas na ordem desta rodada:

- `OP-586` — *parecer nao grava autor* — é sobre o campo `ator` vir `null`. **Não é esta**: em
  `RC-T-177` o autor está gravado corretamente (`ator: agente-3`); o que falta é o corpo;
- `OP-582` — *faixa 7 oferece duas portas e o caso comum nao cabe em nenhuma* — é sobre
  `resolver`/`retirar` não cobrirem o achado que segue de pé. **Adjacente, não a mesma**: essa
  fala do fechamento, esta fala da abertura;
- `OP-631` — *achado contra o executor vira estado e achado contra o revisor vira prosa* — é
  sobre não haver fila para contestar o revisor. **Adjacente**: um parecer vazio é um caso
  extremo do que `OP-631` diz não ter medida, mas o defeito aqui é de portão, não de registro;
- `OP-699` — *tarefa.md de T-177 exclui agente-3 do rito e o despertar serviu assim mesmo* —
  mesma tarefa e mesma rodada, defeito **diferente**: aquele é sobre quem recebeu a ordem, este
  é sobre o que o arquivo produzido por ela contém.

Nenhuma cobre este. Registro nova.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
