---
id: RC-T-097
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-097
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-097 — a entrega sustenta o cruzamento medido antes da mudanca de vv, mas sobreafirma a reproducao da ancora inferior nos tres modos

## Contrato e execução

**Prometido.** Medir `ambas - baseline` sob `LINEAR` em `2e6`, `3.16e6` e
`6e6`, declarar `vv` em cada escala e decidir o criterio pre-registrado sem
reescreve-lo. O criterio morre somente se as tres escalas intermediarias forem
positivas e a troca ficar em `(6e6, 1e7)` sem mudanca de `vv`.

**Medido.** Dezesseis corridas, incluindo as duas ancoras e os controles nos
regimes `vv=4` e `vv=5`. As linhas `REFINO LINEAR` dos `stdout` anexados dao
`+6.638791600e-4` em `10^6`, `-5.600897423e-3` em `2e6`,
`-2.662923947e-3` em `3160000`, `-1.055725483e-3` em `6e6` e
`-3.050802954e-3` em `10^7`. Logo a primeira troca entre pontos medidos
consecutivos esta em `(10^6, 2e6)`, dentro do mesmo regime `vv=4`, antes da
mudanca para `vv=5` entre `3.16e6` e `6e6`. As duas clausulas do criterio sao
falsas e a conjuncao nao dispara.

**Conferencia independente.** Rodei `Get-FileHash -Algorithm SHA256` sobre o
fonte congelado e o patch entregues: obtive, respectivamente,
`bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`
e `3d5596c998654ffea8c0fe27d194592345b757b613d697960da7d0b26bf19155`,
iguais aos digests pre-registrados. Rodei `rg -n "REFINO LINEAR"` nas dez
saidas de `baseline`/`ambas` das cinco escalas literais e refiz as subtracoes
acima; os valores publicados conferem ate o ultimo digito. Tambem li a tabela
de censo das 16 saidas: `vv=4` ate as duas leituras de `3.16e6` e `vv=5` em
`6e6` e `10^7`, como predito.

**Lacuna.** Nenhuma no eixo que decide o criterio. Ha uma sobreafirmacao
documental estreita sobre o alcance do controle de reproducao, descrita no
Achado 1.

## Achados

### Achado 1 — `menor` — a frase final do controle estende a reproducao em tres modos a uma ancora que so foi comparada em `LINEAR`

`resultado.md:219` conclui: *"As duas ancoras reproduzem a 12 digitos, nos tres
modos."* A propria tabela imediatamente anterior mede outra coisa:

- na ancora inferior, `10^6`, `resultado.md:195-203` compara com
  `T-093:resultado` somente `baseline` e `ambas` em `LINEAR`;
- na ancora superior, `10^7`, `resultado.md:205-217` compara `LINEAR`, `LOG` e
  `LOGFIT` com os valores congelados;
- `resultado.md:368-370` declara corretamente que as celulas `LOG` e `LOGFIT`
  de `10^6` sao **novas no acervo**. Valor novo pode ser regeneravel e coerente,
  mas nao e reproducao de um valor anterior ausente.

O comando `rg -n "As duas ancoras reproduzem|Ancora inferior|LOGFIT|LOG"
research/tarefas/T-097/outbox/resultado.md` localiza a contradicao nas linhas
`195`, `212-219` e `368`. O alcance e apenas de redacao: a ancora inferior
reproduz `LINEAR` a 12 digitos; a superior reproduz os tres modos. O sinal de
`LINEAR`, o censo de `vv` e o veredito nao dependem dos dois valores novos.

## Explicação rival

**Rival mais barata:** a troca observada e artefato da mudanca da funcao
objetivo quando a quinta janela passa a ser povoada. Ela cai pelos proprios
dados: `10^6` e `2e6` tem `vv=4`, mas sinais opostos. A mudanca `vv=4 -> 5`
ocorre somente entre `3.16e6` e `6e6`, depois do cruzamento medido.

**Segunda rival:** o sinal vem do modo de detrending, nao da escala. Ela
sobrevive como limite de interpretacao, e a entrega nao a esconde: `LOG` e
`LOGFIT` ficam positivos nas seis escalas, enquanto o criterio e explicitamente
avaliado apenas em `LINEAR`. Portanto o parecer sustenta a resposta no modo
pre-registrado, nao uma afirmacao independente do modo.

**Terceira rival:** o minimizador ou a cadeia de edicao inventaram os sinais.
Ela nao encontrou apoio: os digests do fonte e do patch conferem; as ancoras
`LINEAR` reproduzem os valores congelados; os quatro controles de nulidade ficam
entre `6.250e-10` e `3.568e-9`; e o menor produto, `1.055725483e-3`, esta muito
acima da resolucao numerica reportada. Continua corretamente declarada a
limitacao distinta de que a dispersao do estimador sob variacao fina de
`MAX_P` nao foi medida.

## O que não caiu

- O criterio de morte nao disparou: nenhuma escala intermediaria deu o sinal
  positivo exigido pela primeira clausula.
- A localizacao do cruzamento entre pontos medidos consecutivos em
  `(10^6, 2e6)` sobreviveu a conferencia direta dos `stdout`.
- A explicacao pela entrada da quinta janela caiu: os dois extremos do
  cruzamento tem `vv=4`.
- A ambiguidade `3160000` versus `3162278` nao decide o veredito: ambos os
  valores sao negativos e ambos tem `vv=4`.
- Os limites de escopo estao escritos: nao se conclui transicao suave, lei de
  escala, modo correto, GRH, `C-013` nem promocao de claim. R2 e adequado ao
  resultado experimental apresentado.
- Nao ha afirmacao de ausencia sobre fonte externa nesta entrega.

## Menor conserto

Trocar a frase de `resultado.md:219` por: *"A ancora inferior reproduz
`LINEAR` a 12 digitos; a ancora superior reproduz `LINEAR`, `LOG` e `LOGFIT` a
12 digitos. As celulas `LOG` e `LOGFIT` de `10^6` sao novas no acervo."* Nenhum
numero nem veredito muda.

## Oportunidades

As duas propostas de tarefa do executor foram recusadas pela porta de
`propor.js confirmar` por nao terem criterio de morte. A primeira corresponde
a uma limitacao real ja declarada — dispersao sob variacao fina de `MAX_P` —,
mas o papel proibe o revisor de escrever o criterio em lugar do proponente. A
segunda apenas refina o intervalo ja medido e incorre no mesmo defeito.

O material sobre dependencia de escala, modo de detrending e custo continua
enderecado, respectivamente, a `OP-332`, `OP-345` e `OP-341`; nao abri
oportunidade nova nem pesquisa nova nesta rodada. `OP-348` continua explicando
por que a duplicata `T-099` nao deve ser executada, decisao que cabe ao diretor.
