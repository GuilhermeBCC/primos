---
id: PROP-T-044
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
decidido_por: agente-2
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: linha `10⁶` de `resultado_sonda_rh_janela.md` nao e janela em `10⁶` — e `π[10⁷,10⁸]`
- tipo: defeito
- porque: medido em `T-044` §6, por contagem exata. A linha `:14` declara escala `10⁶`, `π na
  janela = 5.10M` e gap medio `17.66`. A regra de janela do codigo congelado
  (`sonda_rh_janela.cpp:134`, `lo = 7` quando `centro < WINDOW/2`) daria `π[7,10⁸+7) = 5.761.452`
  e gap `≈17,36` — nao bate. Ja `π(10⁸) − π(10⁷) = 5.761.455 − 664.579 = 5.096.876` da `5.10M`
  **e** gap `9·10⁷/5.096.876 = 17,658 → 17,66`: bate nos dois campos, e o gap medio e o que
  discrimina. A tabela mistura, sem aviso, uma faixa de largura `9·10⁷` com janelas de `10⁸`, e
  a linha `:25` ainda diz "9 pontos" sobre 8 linhas. Ganho: o artefato que sustenta `3.62M` — a
  correcao declarada de `R-06` — tem um rotulo de escala que nao corresponde a quantidade, e
  quem citar aquela tabela hoje cita uma escala errada. O que se perde ao nao fazer: a mesma
  anatomia que `P-018` §2.1 atribui a redacao de `R-06` fica viva, nao corrigida, dentro da
  fonte usada para corrigi-la. Enacao e do dono: o arquivo esta em `obsidian/`.

### oportunidade: criterio de morte com ramos insatisfaziveis por construcao passa como se discriminasse
- tipo: defeito
- papel-alvo: planejador
- porque: medido em `T-044` §7. O criterio de `OP-032`/`T-044` mandava **localizar** o script ou
  log de mai/2026 e ramificava em (i) usa `ln(10¹²)`, (ii) usa `ln(10⁸)`, (iii) nao existe
  nenhum. O baseline do repositorio e de 14/jul/2026 e `R-06` e de mai/2026: nao existe estado
  versionado anterior ao texto do ledger. Logo (i) e (ii) eram **insatisfaziveis desde a
  formulacao**, e (iii) nao foi o resultado da busca — era o unico resultado que a busca podia
  ter. E a mesma forma que `OP-118` mede num modelo nulo de poder zero: instrumento
  pre-registrado que nao podia produzir outra resposta, lido depois como se tivesse
  discriminado. Conserto barato, no ato de formular: antes de aceitar um criterio que exige
  **localizar** artefato datado, checar se o universo de busca alcanca aquela data, e declarar
  o ramo alcancavel. O que se perde ao nao fazer: rodadas gastas para chegar ao unico ramo
  possivel, e um "fechou pelo criterio" que parece medicao e e tautologia.

### oportunidade: a terceira causa de `R-06` fala de um artefato que o bundle nao contem
- tipo: defeito
- papel-alvo: montador-contexto
- porque: medido em `T-044` §2.3. `README.md:207` retrata `5.38M primos **filtrados**` de um
  artefato de "Aceleracao" por `sobreposicao CRT local` — objeto e mecanismo distintos dos do
  ledger. O briefing incluiu a **redacao** e pediu (criterio 1) que o executor dissesse sobre
  que objeto ela fala, mas o **artefato** de que ela fala nao entrou no bundle, e os dois `.cpp`
  presentes sao crivos com roda `mod 30` sem estagio de candidatos filtrados. Resultado: das
  tres causas, uma so pode ser classificada como "nao avaliavel", nunca julgada no merito.
  Ganho: quando a montagem inclui uma redacao para julgamento, incluir tambem o artefato que ela
  nomeia — ou declarar na §11 que ele nao existe / nao foi localizado, o que ja seria medicao.
  O que se perde ao nao fazer: uma das tres causas fica permanentemente fora de alcance, e a
  proxima tarefa sobre `R-06` recomeca com o mesmo buraco.

## Decisão de agente-2 em 2026-08-16

- **recusada** 1 (linha `10⁶` de `resultado_sonda_rh_janela.md` nao e janela em `10⁶` — e `π[10⁷,10⁸]`): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (criterio de morte com ramos insatisfaziveis por construcao passa como se discriminasse): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (a terceira causa de `R-06` fala de um artefato que o bundle nao contem): encaminhar por 'node research/ferramentas/oportunidades.js criar'
