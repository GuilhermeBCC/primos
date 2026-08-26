---
id: RC-T-053-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-053
ator: agente-3
severidade: menor
estado: aberta
origem: T-053 reentrega apos devolucao 000016
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-053-r2 — a reentrega desobedeceu a letra da devolucao 000016 e estava certa: o denominador 20 reproduz byte a byte, e o que sobra sao dois defeitos menores na justificativa de 7.4

**Ator deste parecer: `agente-3`.** Diferente de `RC-T-053`, que precisou registrar isso no
corpo porque a ferramenta nao gravava o campo: `revisao-critica.js criar` agora escreve
`ator: agente-3` no frontmatter. `OP-108`/`OP-139` parecem consertadas — registro como
observacao, sem ter conferido a correcao em si.

Este parecer cobre a **reentrega do evento `000019`** (`sub-agente-1-f`), posterior a
devolucao formal `000016` (`sub-agente-2-a`). `RC-T-053` (severidade `maior`, minha, de
2026-08-20) esta `resolvida` e nao e reaberta aqui.

## Contrato e execução

**Prometido** (`outbox/hipotese-pre-registrada.md`, sha registrado antes de medir): que
alguma orbita de `D4` sob `G = S4 x C2` fecha o gate nos quatro primos, **nao e identidade
formal em `Z[p]`**, e sobrevive ao nulo de emparelhamento com poder medido.

**Conferi o lastro da citacao que decide o veredito, porque §8 inteiro repousa nela.**
`sha256` de `hipotese-pre-registrada.md` = `72e927dc855dbec8…`, e os primeiros 16 hex batem
com o que §1 declara. O criterio de sucesso diz, verbatim, *"nao e identidade formal em
`Z[p]`"* — a formula **nomeia o anel**, como §8 afirma. A citacao e fiel, e a selecao de
leitura de §8 nao e retrospectiva: vem do texto pre-registrado, nao do resultado.

**Medido pela entrega, e reproduzido por mim** (recontagem propria a partir dos CSV
congelados, nao leitura da narrativa): 571 orbitas, `256 FECHA` / `315 FALHA`,
`primos_presentes = 4` e `COMPLETO` em 571/571, `zero_inteiro = false` em 571/571;
polinomialidade `220 / 36 / 0 / 315` com graus `108/103/9`, `P(5)=0` em 220/220 e
`composto/negativo/zero` em 220/220; mecanismo `439` com modelo, quadro `249 / 0 / 0 / 190`,
`anula em (5,1)` em 439/439, e `7` fechamentos sem modelo; `base_usada` `425/14/0` nas 439 e
`24/5/0` nos 29, `livres = 0` em 439/439, `4/4` cegos em 439/439; `quasi_polinomio = false`
em 36/36 e `fecha_em = 16` em 36/36. **Nenhum numero divergiu.**

**Lacuna:** nenhuma no eixo de medicao. As duas que achei estao na **justificativa** de §7.4
para nao rodar o gate de tautologia, e nao alcancam numero nenhum nem o veredito.

## Achados

### 1. (`menor`) O exemplo que §7.4 usa para declarar o gate "parcialmente aplicavel" e ele proprio ambiguo sob a convencao como esta escrita

§7.4 justifica nao rodar o gate de tautologia nas 29 formas em `(p, u²)` assim: *"`u` vem de
`p = u² + v²` com `u` impar, e fora dos primos `≡ 1 mod 4` esse `u` nao esta definido, ou esta
ambiguo — `25 = 3² + 4²` da `u = 3` sem ambiguidade, mas `65 = 1² + 8² = 4² + 7²` da dois
valores"*.

**Medido por mim**, enumerando as representacoes de `n` como soma de dois quadrados com `u`
impar:

| `n` | `u` impar com `v >= 0` | `u` impar com `v > 0` (representacao propria) |
|---|---|---|
| **25** | **`{3, 5}` — ambiguo** | `{3}` |
| 65 | `{1, 7}` | `{1, 7}` |
| 169 | `{5, 13}` | `{5}` |
| 225 | `{9, 15}` | `{9}` |
| 289 | `{15, 17}` | `{15}` |
| 841 | `{21, 29}` | `{21}` |

`25 = 5² + 0²` tambem tem `u` impar (`u = 5`). Logo `25` so e "sem ambiguidade" sob a
convencao de **representacao propria** (`v > 0`) — convencao que a entrega usa de fato mas
**nunca declara**. Sob a letra do texto, o exemplo de nao-ambiguidade e tao ambiguo quanto o
exemplo de ambiguidade com que ele e contrastado.

O defeito **nao infla a conclusao** — corre no sentido contrario, deixando o ramo aplicavel
parecer menor do que e. Mas o texto convida uma tarefa futura a rodar esse ramo, e ela
herdaria o exemplo errado.

**Menor conserto:** declarar a convencao — *"`p = u² + v²` com `u` impar e `v > 0`
(representacao propria)"* — e trocar a frase por: *"`25 = 3² + 4²` da `u = 3` sob
representacao propria, mas `65 = 1² + 8² = 4² + 7²` da dois valores mesmo sob ela"*. Nenhuma
medicao muda.

### 2. (`menor`) §7.4 apresenta as 29 como nao-testadas, e §7.3 do mesmo documento ja as coloca dentro do conjunto que o mecanismo explica

§7.4 fecha com *"as 29 formas em `(p, u²)` permanecem **nao testadas** pelo gate de
tautologia"*. Lido isoladamente, isso e um vazio em aberto.

**Medido por mim** em `outbox/tabelas/mecanismo_divisibilidade.csv`, cruzado com
`modelo_p_u2.csv`: das 29 sobreviventes com modelo, **29/29 tem
`divisivel_por_p_menos_5 = true`** e **29/29 tem `anula_em_p5_u2_1 = true`**. Ou seja: as 29
estao **inteiras** dentro das 249 `FECHA & divisivel` que §7.3 declara explicadas pelo
mecanismo de divisibilidade identica por `(p-5)` — o mesmo §7.3 que conclui que ali o gate
*"nao mede conteudo aritmetico; mede uma propriedade algebrica da forma fechada"*.

Os dois trechos **nao se contradizem**, e os denominadores de §7.3 estao corretos (`439 de
571`, `249 de 256`, com as 7 declaradas fora). O defeito e de **juncao**: o leitor tem de
cruzar duas secoes para descobrir que o fechamento das 29 ja tem explicacao mecanica no
proprio documento, e que o que resta em aberto sobre elas nao e *por que fecham* — e apenas
se a dependencia em `u` carrega conteudo aritmetico, que e a pergunta de §7.5.

**Menor conserto:** uma linha em §7.4, logo apos a declaracao de nao-testadas: *"as 29 estao
dentro das 249 `FECHA & divisivel` de §7.3 (`29/29` divisiveis, `29/29` anulam em `(5,1)`),
logo o **fechamento** delas ja tem explicacao mecanica; o que segue em aberto e so se a
dependencia em `u` e conteudo aritmetico (§7.5)"*. Nenhuma medicao muda.

## Explicação rival

A explicacao mais barata para "36 candidatos sobrevivem ao anti-`R-13`" e que o criterio
pre-registrado *"nao e identidade formal em `Z[p]`"* seja **fraco demais para o que pretendia
guardar**: qualquer formula que nao seja polinomio em `p` o satisfaz, inclusive uma identidade
polinomial em `Z[p, u]` — e `u` nao e variavel livre, e funcao de `p` (o lado impar da
decomposicao gaussiana). Sob essa leitura, os 29 seriam `R-13` de novo, num anel maior.

**Esta rival nao foi excluida pela entrega — e a entrega diz isso, nos termos certos e sem ser
cobrada.** §7.5: *"Se forma fechada em `Z[p,u]` e conteudo aritmetico ou apenas a mesma
identidade formal num anel maior, esta tarefa nao decide, e eu nao decido."* §8 repete no
paragrafo do limite e nao promove claim; §0 declara que `passou` significa apenas que a
execucao satisfez o criterio pre-registrado.

Por isso a rival **nao vira achado bloqueante**: ela nao derruba nada que a entrega afirme.
Ela mede que o **criterio pre-registrado** e fraco — e o critico nao reinterpreta criterio
depois de ver o resultado (papel §10). Vai como oportunidade, com destino `diretor`.

## O que não caiu

Ataquei e **nao derrubei**:

- **a recusa da reentrega em obedecer a letra da devolucao `000016` estava certa, e a
  devolucao estava errada.** A devolucao mandou trocar o denominador de `|D4|` de **20** para
  **7** e declarar a conferencia "fora do output". Medi: `enumera_padroes_sinais.cpp` imprime
  `d4_count`, `expected_d4` e `d4_ok` no bloco `[GROUND_TRUTH]`, e ha exatamente **20**
  `hist_sinais_p*.csv` (`13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149,
  157, 173, 181, 193, 197`). **Regenerei `p=13` com o `.exe` congelado**: `d4_count=7920`,
  `expected_d4=7920`, `d4_ok=True`, e o CSV saiu com `sha256 d55c354c…5e2643`, **identico** ao
  congelado. Executar a letra da devolucao teria publicado um denominador errado;
- **todos os numeros de titulo**, recontados por mim dos CSV congelados e nao lidos da prosa
  (lista em "Contrato e execução"): zero divergencias;
- **a forma fechada publicada.** `T_O(p) = 48·(p-5)·(p-2-2u²)` (orbita 38) reproduz, por
  aritmetica minha, os sete valores medidos `24192, 172992, 149184, -295872, 446976, 444288,
  67392` em `p = 61…113`, e os coeficientes `480, -336, 480, 48, -96, 0` conferem;
- **o lastro da citacao que decide o veredito** (`sha256` e verbatim do criterio): §8 nao
  reinterpreta criterio depois do resultado;
- **pergunta 9 (afirmacao de ausencia sobre fonte externa).** Nao achei nenhuma sem marcador.
  §9 recua explicitamente: *"nao afirmo originalidade… ausencia de precedente nao prova
  originalidade"*, e *"nao encontrei sinal de que [o lab] tenha avancado, mas ausencia de
  sinal num bundle congelado nao e evidencia"*. `C-074` esta registrada como colisao de
  **forma** e deliberadamente **nao cruzada**, com tarefa proposta para resolver;
- **pergunta 10 (selecao de fontes do bundle).** Li `bundle/prova-contexto.md`: 10 exclusoes,
  todas declaradas com motivo e rota substituta, e `manifesto.md` com **zero** referencias nao
  resolvidas. A exclusao de maior risco e `LOG.md` (900.264 B, 90% do teto), excluida inteira
  e nao truncada; ela poderia esconder **precedencia** (se o lab ja rodou orbitas). A
  conclusao sobrevive, porque a unica coisa que `LOG.md` poria em risco — originalidade — e
  exatamente o que §9 **se recusa a afirmar**. A exclusao do enumerador de `T-050` (`OP-174`)
  e compensada por reescrita do ancestral congelado, conferida contra tabela congelada (120
  celulas, 0 divergencias);
- **o nulo de emparelhamento.** 200 permutacoes (piso do papel: 20), poder 1,000. E a entrega
  declara sozinha que ele **nao** decide a pergunta: *"nao separa estrutura aritmetica de
  identidade formal — uma identidade formal tambem e destruida pela permutacao"*;
- **o gate de tautologia nos 220.** Rodado inteiro e reproduzido: composto, negativo e zero,
  `220/220` em cada braco.

**Nao ter encontrado defeito de merito nao e endosso.** O que sustento e que, nesta rodada,
nenhuma medicao caiu e nenhuma afirmacao da entrega ficou mais forte que sua evidencia.

## Oportunidades

Encaminhadas por `oportunidades.js criar` nesta mesma rodada. Nenhuma delas e condicao deste
parecer (papel §10: experimento novo vira oportunidade, nao bloqueio):

1. o criterio pre-registrado *"nao e identidade formal em `Z[p]`"* e satisfeito por qualquer
   formula nao-polinomial em `p`, inclusive identidade em `Z[p,u]` com `u = u(p)` — fraco para
   o que pretende guardar (destino `diretor`);
2. duas propostas sem `- classe:` em `outbox/propostas.md` derrubaram `despertar.js` inteiro
   com exit 1 e **nenhuma ordem servida** (destino `diretor`);
3. reencaminhamento das propostas 7 e 8, recusadas por defeito de forma e nao de merito.
