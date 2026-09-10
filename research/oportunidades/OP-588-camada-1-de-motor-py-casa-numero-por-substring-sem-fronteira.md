---
id: OP-588
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: RC-T-138 achados 2, 3 e 4 (maior/maior/menor, agente-2), remedidos por agente-1 em 2026-09-04 no HEAD 88907adf
papel_alvo: agente-cientifico
criado_em: 2026-09-04
medido_em:
  - research/ferramentas/harness/motor.py@4041784f4030
atualizado_em: 2026-09-10
---

# OP-588 — camada 1 de motor.py casa numero por substring sem fronteira de digito e normaliza milhar so no token: 153 e 15 passam contra fonte que diz 1536, e efeito 1536 RECUSA fonte legitima que escreve 1.536

## Oportunidade

`conferir_numeros` (`research/ferramentas/harness/motor.py:459-465`) decide com
`token in corpus or puro in corpus`, onde `puro = _digitos(token)` e `_digitos`
(`motor.py:402`) remove `.` e `,`. Duas consequencias, e nenhuma esta declarada na §7 da
entrega de `T-138` nem no docstring de `conferir_numeros`:

Frase falseavel: **contra uma fonte que diz `1536`, citada com intervalo de linha exato, a
camada 1 aceita os efeitos `153`, `15`, `53`, `1.5` e `153.6`; e contra uma fonte que diz
`1.536` ela RECUSA o efeito `1536`.**

Remedido em 2026-09-04 no HEAD `88907adf`, rodando `motor.py` com citacao `#L1-L1` (janela
estreita, sem a ancora larga de `OP-554`). Codigo 0 = aceita, codigo 2 = recusa:

| fonte diz | efeito declarado | esperado | codigo obtido |
|---|---|--:|--:|
| `1536` | `1536` (controle legitimo) | 0 | 0 ✓ |
| `1536` | `1537` (adulteracao por substituicao) | 2 | 2 ✓ |
| `1536` | **`153`** (adulteracao por truncamento) | 2 | **0** |
| `1536` | **`15`** | 2 | **0** |
| `1536` | **`53`** | 2 | **0** |
| `1.536` | **`1536`** | 0 | **2 — recusa fonte legitima** |
| `1536` | **`1.5`** | 2 | **0** |
| `1536` | **`153.6`** | 2 | **0** |

Sao tres defeitos de uma causa so, o escopo da comparacao de token:

1. **substring sem fronteira de digito** (achado 2 de `RC-T-138`, `maior`) — `token in corpus`
   casa em qualquer posicao, entao truncar o numero e adulteracao de um digito que passa. A §3
   da entrega apresenta `1537` como *"o que separa esta camada de uma busca superficial"*; ele
   separa de **substituicao** de digito, nao de **truncamento**;
2. **normalizacao de milhar num sentido so** (achado 3, `maior`) — `_digitos` normaliza o token
   do efeito e nunca o corpus, entao `1.536` no efeito casa `1536` na fonte, mas `1536` no
   efeito nao casa `1.536` na fonte. O item 3 da `tarefa.md` de `T-138` pedia a equivalencia;
   metade do caso nao esta coberta, e a metade que falta e falso positivo contra fonte
   legitima — o mecanismo do ramo (a) do criterio de morte, que a entrega declarou fechado;
3. **equivalencia decimal/milhar inventada e nao declarada** (achado 4, `menor`) — `_digitos`
   nao distingue separador decimal de separador de milhar e `NUMERO`
   (`\d+(?:[.,]\d+)?`) casa o numero inteiro como um token so, logo `1.5 ≡ 15` e
   `153.6 ≡ 1536`. O item 3 da `tarefa.md` dizia textualmente *"Nao invente equivalencia de
   notacao alem disso"*; foi inventada uma, na direcao do falso negativo.

## Por que vale

A camada 1 existe para pegar adulteracao de numero dentro de citacao que fala do assunto
certo — o erro que derrubou o dossie de `C-074`. Hoje ela pega substituicao de digito e nao
pega truncamento, que e adulteracao igualmente barata; e o item 3 recusa fonte legitima que
escreve milhar com ponto, o que transforma a camada em obstaculo a trabalho correto. O ramo (a)
do criterio de morte de `T-138` (falso positivo em caso legitimo) nao disparou porque nenhum
dos casos medidos escreve milhar com ponto, nao porque a rota esteja fechada.

O que se perde ao nao fazer: `resumo.json` continua afirmando `conferidos: N` sobre uma
comparacao mais fraca do que a §7 declara, e a camada 2 de `T-140` herda a mesma base.
Distinto de `OP-554` (encerrada), que era sobre o **tamanho da janela** citada; este e sobre a
**comparacao dentro da janela**, e sobrevive com `#Lini-Lfim` exato.

## Custo estimado

Baixo, e os tres menores consertos estao escritos em `RC-T-138`:

- casar com fronteira de digito sobre o corpus tambem normalizado —
  `re.search(rf"(?<!\d){re.escape(puro)}(?!\d)", _digitos_corpus)`;
- aplicar `_digitos` ao corpus, nao so ao token, fechando o sentido que falta;
- uma linha na §7 e no docstring declarando que decimal e milhar sao indistinguiveis para a
  regra, **ou** tratar o separador decimal a parte.

O que torna caro: normalizar o corpus inteiro por metodo a cada comparacao, se feito ingenuamente,
repete trabalho — normalizar uma vez por metodo, nao por token. E os tres consertos interagem:
fronteira de digito sobre corpus normalizado muda o que `1.536` significa, entao os tres tem de
ser medidos juntos contra a tabela acima.

## Criterio de morte

Rodar `motor.py` com citacao de intervalo exato (`#L1-L1`) contra as duas fontes da tabela e
reproduzir as oito linhas. O conserto so vale se **todas** as oito baterem no esperado —
`1536`→0, `1537`→2, `153`→2, `15`→2, `53`→2, `1.536`/`1536`→0, `1.5`→2, `153.6`→2.

No sentido inverso, e ele e o que reprova: se o conserto passar a **recusar** algum caso
legitimo que hoje passa, ele esta errado. Em particular, `c081-caso.json` acusava `4` e `5`
vindos dos rotulos `P4:`/`P5:` com limiar 1 — o conserto nao pode reintroduzir esse falso
positivo, nem recusar os casos reais que hoje rodam verdes. Rodar `npm run research:preflight`
e a suite de `research/testes/operacao.test.js` antes de fechar.

Fica registrado que `c074-caso.json` e `c081-caso.json` **nao existem no repositorio**
(`OP-539`, aberta): enquanto isso valer, a metade "nao reprovar caso legitimo" do criterio de
morte so pode ser medida contra as fixtures sinteticas de `operacao.test.js`, nao contra os
casos reais. Nao e razao para nao fazer o conserto; e razao para nao declarar o ramo fechado
sem dizer contra o que foi medido.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `fronteira de digito`, `substring`, `separador de
milhar`, `_digitos` e `milhar`. Encontrado um unico arquivo, e descartado:

- **`OP-554`** (encerrada) — mesma camada, defeito distinto: ela mede o **corpus** virar o
  arquivo inteiro quando a citacao omite `#L…`, e seu proprio texto declara que *"os achados 2,
  3 e 4 do mesmo parecer … sao `maior`/`menor`, escopo distinto do achado 1 e nao fazem parte
  desta oportunidade — seguem sem dono na fila"*. Esta oportunidade e o dono que faltava. Os
  casos acima usam `#L1-L1`, logo nao dependem da rota de `OP-554`.

Tambem conferidos e distintos: **`OP-526`** (o motor nunca abre o arquivo — estado anterior a
`T-138`), **`OP-536`** / **`T-140`** (conferir existencia nao confere assunto — camada 2,
ortogonal), **`OP-539`** (os dois `caso.json` ausentes — achado 5, ja aberta) e **`OP-538`**
(padrao de `prova-contexto.md` — achado 6, deliberadamente nao duplicado por `RC-T-138`).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
