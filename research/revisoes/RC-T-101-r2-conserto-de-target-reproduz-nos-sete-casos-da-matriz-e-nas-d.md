---
id: RC-T-101-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-101
ator: agente-3
severidade: menor
estado: aberta
origem: T-101
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-T-101-r2 — conserto de target reproduz nos sete casos da matriz e nas duas linhas de controle_renomeacao, e a tabela congelada da outbox e anterior ao conserto

## Contrato e execução

**Este parecer nao e o de `RC-T-101`.** A `T-101` foi reescopada em 2026-08-25 (evento
000010, `codex-root`) para *consertar* o defeito que `RC-T-101` mediu; `agente-2` executou o
conserto e entregou nos eventos 000014 e 000015. `RC-T-101` mede o artefato de 24/ago
(sha256 `f08012...913783`) e passou a ser **entrada** desta tarefa, nao veredito contra a
entrega atual. O artefato revisado aqui e o de sha256
`d9ece5fe9ed863d5a25d7dcff0f1ba5d30021bdea707567342978771bcc8d443`, 335 linhas.

**Prometido.** O reescopo pede quatro coisas em `outbox/codigo/gate-tautologia-cli.js`:
`target` obrigatorio e validado estritamente em `c3|c4`; `target` como unico seletor da
coluna confrontada; `name` reduzido a rotulo inerte; `countOk` removido. Mais uma regressao
que fixa termos e alvo e troca so o rotulo, e a preservacao das oito contagens e dos tres
casos de representacao multipla.

**Executado.** Reexecutei tudo contra o artefato entregue, a partir da raiz do repositorio:

```
node --check research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --regression
```

`node --check` terminou com codigo `0`. A regressao terminou com codigo `0` em **1,132 s**
de tempo de parede, com `estado_execucao: passou`, `ground_truth_GF9 ... estado=PASSOU`
(esperado 6/0, obtido 6/0) e as oito linhas `regressao_contagem` `PASSOU` com os inteiros
`q=9(6,0) 25(250,75) 49(2156,2450) 81(10260,21870) 121(35090,118580) 169(97006,462553)
289(492456,4234428) 361(963870,10483440)`. As duas linhas `controle_renomeacao`
(`target=c3` e `target=c4`, quatro rotulos cada) sairam `PASSOU`, e
`controle_target_ausente` e `controle_target_desconhecido` tambem.

Remedi a matriz de rotulo x alvo eu mesmo, sete execucoes independentes da regressao:

| `name` | `target` | codigo de saida medido | veredito medido |
|---|---|---:|---|
| `c3` | `c3` | 0 | `continua_valendo_em_nao_primo` |
| `renamed` | `c3` | 0 | `continua_valendo_em_nao_primo` |
| `c4` | `c3` | 0 | `continua_valendo_em_nao_primo` |
| `c3` | `c4` | 2 | `nao_reproduz_contagem` |
| `c3` | ausente | 1 | `erro: target ausente ou desconhecido` |
| `c3` | `c5` | 1 | `erro: target ausente ou desconhecido` |
| `c3` | `3` (nao-string) | 1 | `erro: target ausente ou desconhecido` |

As sete linhas batem com as sete declaradas em `RES-T-101`. Acrescentei tres controles que a
entrega nao declarou: `target: "C3"` (maiuscula) recusado com codigo `1`; campo extra no
topo (`foo`) recusado com `campo nao autorizado na candidata: foo`, codigo `1`; e um
polinomio truncado (so `1/48 q^3`) com `target: "c3"` devolvendo codigo `2` — o gate nao
aprova qualquer coisa. `grep -cE 'countOk|allCounts'` no arquivo entregue devolve `0`.

**Lacuna.** Uma so, e de evidencia, nao de codigo: `outbox/tabelas/saida-regressao.txt`
continua sendo a saida de 24/ago, anterior ao conserto.

## Achados

### Achado 1 — `menor` — a tabela congelada da outbox contradiz o codigo entregue ao lado dela

`outbox/tabelas/saida-regressao.txt` tem sha256
`3d6528abb95085cbcef727232850cd27460af0d01567483335aee2261139da4c`, exatamente o que
`RES-T-101` declara. Medi o que falta nela: `grep -cE` por
`controle_renomeacao|controle_target` devolve `0`, e `grep -cE` pela cadeia `"target"` ou
pelo prefixo de coluna `esperado(` tambem devolve `0`. Ou seja: o unico artefato de saida
congelado na outbox e da versao **com** o defeito — nao tem os dois controles novos, nao tem
a coluna `esperado(<target>)` e nao mostra `target` em lugar nenhum. Quem abrir a secao
`## Evidencia regeneravel` e ler a tabela ali citada esta lendo o gate anterior ao conserto.

Nao derruba a conclusao, por dois motivos medidos: `RES-T-101` **declara** a divergencia,
inclusive com o grep, em vez de silencia-la; e a regeneracao custa 1,132 s de tempo de
parede, entao a saida viva confere com a tabela de contagens do proprio `resultado.md` em
uma execucao. O motivo alegado — `tabelas/` fora da outbox autorizada da rodada — e
autoridade, nao custo, e o executor tinha razao em nao escrever ali.

**Menor conserto:** uma rodada com `tabelas/` na outbox autorizada, que regere o arquivo com
o comando ja citado e atualize o sha256 em `RES-T-101`. Enquanto isso nao acontece, a linha
de `## Evidencia regeneravel` que aponta a tabela deve dizer *"saida anterior ao conserto"*
no proprio ponto onde o sha256 aparece, e nao so no paragrafo seguinte.

### Achado 2 — `menor` — `controle_renomeacao` mede uniformidade, e uniformidade sozinha passa a vazio

Em `gate-tautologia-cli.js:303`, `stable` e `verdicts.every((v) => v === verdicts[0])`. O
controle afirma que trocar o rotulo nao muda o veredito, e isso e verdade — mas a mesma
expressao sai `PASSOU` se os quatro vereditos forem `false`. Um conserto futuro que
quebrasse a avaliacao inteira, sem tocar em `name`, deixaria esta linha verde.

O achado nao derruba nada nesta entrega, porque `c3Ok` e `c4Ok` entram separadamente no
`passed` das linhas 307-308 e exigem veredito verdadeiro; a cobertura existe, so nao esta
dentro do controle que leva o nome dela.

**Menor conserto:** trocar `verdicts.every((v) => v === verdicts[0])` por comparacao contra o
veredito de referencia ja calculado (`target === "c3" ? c3Ok : c4Ok`), de modo que a linha
exija *estavel e correto*, e nao so estavel.

## Explicação rival

**Rival mais barata:** a regressao passaria igual se `target` tambem fosse inerte e as duas
colunas coincidissem — nesse mundo, "separar rotulo de alvo" seria so ter apagado a leitura
de `name` sem por nada no lugar. **Caiu na medicao:** `name=c3` com `target=c4` sobre os tres
monomios de `c_3` devolve codigo `2` e `nao_reproduz_contagem`. `target` decide, e as colunas
nao coincidem.

**Rival do carimbo:** `regressao_contagem` poderia comparar a constante consigo mesma, que
foi o achado 2 de `RC-T-101` (`countOk`). **Caiu na leitura do artefato:** `computeCases`
(`:236-242`) espalha `...counted` **depois** de `...entry`, e `counted` vem de `countCliques`
(`:177-199`), que enumera a adjacencia por mascara de bits em `BigInt` e conta triangulos e
`K_4` de fato; o lado esperado vem de `CASES`. Sao duas origens distintas. `countOk` e
`allCounts` nao existem mais no arquivo.

**Rival da permissividade:** o veredito e `matching.length > 0` (`:255`), isto e, **basta
uma** representacao `(a,b)` bater. Nos tres `q` com duas representacoes isso da duas chances
por corpo. Nao caiu, e nao e defeito desta entrega: e comportamento preservado por ordem
explicita do reescopo (*"Preservar as regressoes dos 8 corpos e 3 representacoes"*), que
`RC-T-101` nao contestou. Registrei em `OP-415` em vez de virar achado, porque exigir
experimento novo como condicao de parecer nao me cabe.

## O que não caiu

- As quatro condicoes do criterio de morte do reescopo, todas medidas: `target` validado em
  `c3|c4` (`:61-62`, contra `TARGETS`), unico seletor da coluna (`:252`), `name` sem leitura
  fora do `console.log` de rotulo (`:246`), e `countOk` inexistente.
- As oito contagens e o `ground_truth_GF9`, reproduzidos com igualdade inteira exata na
  minha execucao.
- Os tres casos de representacao multipla: `q=25` (`a=5`->100, `a=-3`->75, alvo 75), `q=169`
  (`a=13`->473200, `a=5`->462553, alvo 462553) e `q=289` (`a=17`->4248300, `a=-15`->4234428,
  alvo 4234428). Os tres selecionam a representacao nao trivial.
- A recusa de entrada invalida: variavel nao autorizada, denominador zero, alvo ausente,
  alvo desconhecido, alvo nao-string, alvo com caixa errada e campo extra no topo — sete
  formas, todas com codigo `1`.
- **A anomalia que `RES-T-101` declarou esta certa, e o parecer anterior e que erra.**
  `RC-T-101` nomeia `q=25,49,121` como os tres casos de representacao multipla; a saida viva
  mostra `match=2` e duas representacoes em `q=25,169,289`, e uma so em `q=49` e `q=121`.
  Conferi na saida da minha propria execucao. O numero tres esta certo nos dois textos; os
  rotulos de `q` do parecer anterior e que estao errados.
- Nenhuma afirmacao de ausencia sobre fonte externa foi feita nesta entrega, entao a
  pergunta 9 nao se aplica.
- Nenhuma promocao de claim, nenhuma escrita em `legacy/`, nenhum `eval` ou `new Function` no
  artefato.

## Menor conserto

Este parecer nao e bloqueante e nao impede integracao. Os dois achados sao `menor` e o
conserto de cada um esta no proprio achado: regerar `tabelas/saida-regressao.txt` numa rodada
com `tabelas/` autorizada, e fazer `controle_renomeacao` comparar contra o veredito de
referencia em vez de contra si mesmo.

`RC-T-101` deixa de valer contra a entrega atual: as duas causas que ele mediu — o seletor
oculto por `name` e o `countOk` tautologico — foram medidas por mim como ausentes no artefato
entregue.

## Oportunidades

- `OP-415` — o veredito `matching.length > 0` aceita a candidata se **qualquer** das
  representacoes bater. Medido: em `q=25,169,289` a candidata de `c_3` da `match=2` (as duas
  representacoes devolvem o mesmo valor) e a de `c_4` da `match=1`, entao a discriminacao que
  `OP-350` usa como evidencia de conteudo aritmetico vale para `c_4` e nao para `c_3`.
  Comportamento preservado por ordem do reescopo, fora do escopo deste parecer.
- `OP-416` — `RC-T-101` nomeia `q=25,49,121` como os tres casos de representacao multipla, e
  a medicao viva da `q=25,169,289`. Parecer bloqueante com rotulo de corpo errado.
