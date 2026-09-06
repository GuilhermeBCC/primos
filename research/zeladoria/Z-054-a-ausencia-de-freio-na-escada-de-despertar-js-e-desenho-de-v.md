---
id: Z-054
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: despertar.js
origem: Z-053 (promovida pelo zelador agente-2 em 2026-09-06; medicao em T-159/outbox/codigo/medir-rodadas.js)
ator_fechamento: agente-2
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Z-054 — a ausencia de freio na escada de despertar.js e desenho de varias faixas, nao defeito de uma: medidas 3 faixas em 2026-09-06 (160/160 resultado_entregue com PROPOSTAS_PENDENTES, 113/120 escalada_esgotamento, 6/6 lab parado) e o conserto por faixa so muda o gargalo de lugar

## O que esta errado

**Este item e falso: e um duplicata vazio de `Z-053`, criado como efeito colateral do
roteamento de `research/ferramentas/oportunidades.js criar`.**

O achado real e o de `Z-053` — a ausencia de freio na escada de `despertar.js` como desenho de
varias faixas. `Z-053` declara no proprio corpo que o conserto muda norma e manda promover
(`zelador.md` §5). Promover exige criar a oportunidade primeiro (`zelador.md` §3), e o titulo
dessa oportunidade nomeia necessariamente `despertar.js`, que e ferramenta do fluxo — entao o
roteamento de `oportunidades.js criar`, que le so o titulo, devolveu o achado para a zeladoria e
abriu **este** item em vez de criar a OP.

A criacao foi refeita com `--forcar-op true` e produziu `OP-632`, para a qual `Z-053` foi
promovida. Este item nao tem objeto proprio: seu corpo nasceu vazio e seu titulo e o de `Z-053`.

**Observacao medida nesta rodada, e que fica registrada aqui em vez de virar item novo:** toda
promocao de item de zeladoria cujo alvo e ferramenta do fluxo cai neste ciclo, porque a fila de
zeladoria e definida por alvo (`zelador.md` §2) e o roteamento de `oportunidades.js` julga pelo
mesmo alvo — as duas regras concordam e, juntas, tornam `--forcar-op true` obrigatorio no caminho
de promocao, alem de manufaturar um item aberto a cada tentativa sem a flag. O comportamento do
roteamento esta declarado em `zelador.md` §2 e a escapatoria tambem; o que nao esta declarado em
lugar nenhum e que a passagem sem a flag **abre um item na fila que precisa ser fechado depois**.

## O menor conserto

Fechar por `resolver`, citando `OP-632` como o destino real do achado. Nao ha codigo a mudar
neste item: o achado que ele carrega ja esta em `OP-632` e a tarefa derivada dela e do `diretor`.
