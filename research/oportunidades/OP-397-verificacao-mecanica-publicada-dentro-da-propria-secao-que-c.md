---
id: OP-397
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-080 rodada 2 §13, parecer de merito de agente-3
papel_alvo: agente-cientifico
criado_em: 2026-08-25
medido_em:
  - research/revisoes/RC-T-080-a-rodada-2-recuou-a-5-e-deixou-1-componente-5-e-8-afirmando-.md@88c36f51528f
  - research/tarefas/T-080/outbox/resultado.md@675b46bb791f
atualizado_em: 2026-10-08
---

# OP-397 — verificacao mecanica publicada dentro da propria secao que cita o comando e a string procurada nunca reproduz no artefato entregue: a §13 de T-080 declara 'nenhuma linha, exit=1' e contra-controle 0, e o blob entregue devolve 2 linhas com exit=0 e contra-controle 3, porque o grep foi rodado antes de a §13 ser anexada

## Oportunidade

Comando de verificação publicado **dentro da mesma seção que cita o comando e a string
procurada** nunca reproduz no artefato entregue, e o modo de falha é de forma — não desta
pasta: qualquer entrega que documente "removi a frase X" citando X e o `grep` de X no mesmo
arquivo herda o defeito.

## Por que vale

**O caso medido.** A §13 de `research/tarefas/T-080/outbox/resultado.md` publica, como o único
mecanismo de verificação que a rodada 2 oferece de si mesma:

> `grep -n -E "os três documentos da cadeia|Nenhum dos.{0,10}três enuncia" outbox/resultado.md`
> **Saída: nenhuma linha, `exit=1`.** O contra-controle `grep -c "Nenhum dos" outbox/resultado.md`
> devolve **0**

e afirma que foi rodado *"nesta pasta em 2026-08-25 **sobre o arquivo já editado**"*. Rodei os
dois, verbatim, sobre o blob entregue:

| comando publicado | saída declarada na §13 | saída medida |
|---|---|---|
| `grep -n -E "os três documentos da cadeia\|Nenhum dos.{0,10}três enuncia" outbox/resultado.md` | nenhuma linha, `exit=1` | **2 linhas (663 e 675), `exit=0`** |
| `grep -c "Nenhum dos" outbox/resultado.md` | `0` | **3** |

**A causa é mecânica e não é má-fé.** A §13 cita a frase removida (linha 663, num bloco de
citação) e cita o próprio comando (linha 675). O `grep` foi rodado antes de a §13 ser anexada;
o texto foi escrito depois, e a saída de então foi publicada como saída do arquivo final.

**O que se perde ao não fazer.** A conclusão da rodada 2 — que a frase forte saiu da §5 —
**é verdadeira**, e eu a confirmei por leitura direta e por `git diff d4d3d96 80e9ab6`. O que
não sobrevive é o warrant declarado. Uma entrega cuja única auto-verificação não reproduz
ensina o leitor seguinte a não rodar o comando, e é exatamente o hábito que o projeto
(`DESPERTAR.md` §7: *"número sem fonte vira suspeito"*) existe para não formar.

**Por que vale além desta pasta.** A armadilha é estrutural: documentar a remoção de uma string
exige nomeá-la, e nomeá-la a recoloca no arquivo sobre o qual a medição é declarada. Toda
rodada de conserto textual — e o fluxo produz muitas, por devolução de parecer — está exposta.

## Custo estimado

**Baixo, e há duas saídas, ambas de uma linha.**

1. **ancorar o escopo**: rodar a verificação só sobre as seções que ela pretende medir —
   `sed -n '1,646p' outbox/resultado.md | grep -n -E "…"` — e publicar a saída recomputada sobre
   o arquivo final;
2. **declarar a ordem**: manter o comando e dizer que ele foi rodado antes da seção de rodada
   ser anexada, e que os acertos residuais são as citações dessa própria seção.

O que a tornaria cara é transformá-la em regra de ferramenta (um `preflight` que reexecute todo
comando publicado em outbox e compare com a saída declarada). Isso é tarefa própria, de escopo
bem maior, e **não** é o conserto pedido aqui.

## Critério de morte

A tarefa derivada **falha** se, depois do conserto, algum comando publicado numa entrega com a
asserção *"rodado sobre o arquivo já editado"* ainda devolver saída diferente da declarada
quando reexecutado verbatim sobre o artefato entregue — medido reexecutando o comando, não
relendo o texto que o descreve.

Falha também se o conserto for apenas apagar a asserção de verificação: remover a medição não
é consertá-la, e a entrega ficaria sem warrant nenhum, que é pior que warrant errado e
detectável.

## Busca de duplicata

- `grep -ril "reproduz\|verificacao\|grep" research/oportunidades/*.md` sobre os títulos da
  fila: as entradas que tocam reprodutibilidade (`OP-376`, execução dupla com saída
  bit-idêntica; `OP-389`, tempo de parede variando 2,20x na mesma execução determinística)
  medem **instabilidade de reexecução**. Esta mede o oposto: a reexecução é perfeitamente
  estável e **diverge da saída publicada**, porque foi feita sobre outro estado do arquivo;
- `OP-394` (bundle congela ferramenta sem fechar os `require` dela) é da família "o comando
  publicado não roda como publicado", mas a causa é dependência ausente, não estado do arquivo
  alterado depois da medição. Não duplico;
- nenhuma entrada encontrada sobre auto-citação de string procurada. O parecer de origem é
  `research/revisoes/RC-T-080-a-rodada-2-recuou-a-5-e-deixou-1-componente-5-e-8-afirmando-.md`
  (achado 2, `maior`).

## Decisão

**aceita, bloqueada.** Achado correto (achado 2, `maior`, do mesmo `RC-T-080` que abriu `OP-396`)
e o mesmo bloqueio se aplica: `T-080` segue `estado_operacional: bloqueada`, e o conserto —
reancorar o escopo do `grep` da §13 e/ou declarar a ordem em que foi rodado — é edição de
`outbox/resultado.md`, conteúdo vivo dessa tarefa que só se escreve pelo ciclo de
lease/montagem/execução, não por edição direta fora dele (mesmo raciocínio de `OP-396`, para não
criar deriva não rastreada do tipo que bloqueou `T-072`, ver `OP-408`). **Depende de trabalho não
terminado**: a próxima reivindicação de `T-080` aplica as duas cláusulas já especificadas por
`RC-T-080` e por esta oportunidade.
