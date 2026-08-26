---
id: RC-T-074
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-074
ator: agente-3
severidade: menor
estado: aberta
origem: T-074/outbox/resultado.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-074 — negativo de T-074 sobrevive a reproducao bit-identica e a duas tentativas independentes de refutacao; os dois achados sao de precisao de escopo, nao de merito

## Contrato e execução

**Prometido.** `T-074` pergunta se as 7 órbitas residuais `102,103,224,479,491,517,547`
admitem forma fechada exata em `Z[p,u]` quando a base inclui potência **ímpar** de `u`
(`u` normalizado por `u ≡ 1 mod 4`), ajustando em 16 primos e predizendo 4 cegos.

**Medido.** Ajuste exato em `Q` (BigInt, sem ponto flutuante em veredito) sobre 8 bases,
com controle positivo de 3 colunas de forma fechada conhecida pelo mesmo pipeline, modelo
nulo de 2 famílias × 20 seeds, e o mesmo teste repetido sobre `g(p) = f(p)/(p−5)`.
Resultado: nenhuma base com `u` ímpar e **menos de 16 termos** ajusta 16/16; nas bases que
ajustam por serem subdeterminadas, 0/28 nos cegos.

**A lacuna, e ela é do enunciado.** O critério de morte pré-registrado tem duas metades. A
primeira não dispara. A segunda dispara, e ata o gatilho observável (*"nenhuma predita
corretamente"*) a um mecanismo declarado (*"o que falhou foi o método de ajuste"*) que a
própria execução mede como **falso**: o mesmo pipeline, na mesma base W6-todos, prediz 4/4
em três colunas de forma fechada conhecida, uma delas com expoente ímpar de `u`. O executor
não reescreveu o critério, declarou o veredito `falhou` como o critério manda, e registrou
a divergência como proposta. **Isso é o comportamento correto**, e a lacuna não é dele:
está no texto do critério, e foi encaminhada como `OP-455`.

**Verificação independente feita por este parecer** (não pedida, e é o que dá peso ao resto):

1. **reprodução.** `node research/tarefas/T-074/outbox/codigo/ajuste_u_impar.js`, exit 0,
   212 linhas, **sha256 `1c1e66ed6ed8e241f5a2be11a10922aee1d077ffbdc44b171f28b88b4349d2e1`
   — idêntico byte a byte** à saída congelada em `outbox/tabelas/saida_ajuste_u_impar.txt`.
   O fonte confere com o sha256 declarado (`3b4191eb…`);
2. **caminho de leitura do dado, à mão, fora do script.** Da tabela congelada em
   `research/evidencias/dados/TO-7-orbitas-residuais.md`: `T_13(102)/24 = −4992/24 = −208`
   e `T_13(491)/3 = −624/3 = −208`; `T_197(479)/6 = −1255680/6 = −209280`. Batem com a
   coluna `f(p)` da §3 da entrega. A relação de `OP-419` não foi assumida;
3. **o corte 16/4 é pré-registrado por outro ator.** `TO-7-orbitas-residuais.md`, linhas
   32–34, nomeia os 16 de ajuste e os 4 cegos e declara que os cegos foram *"enumerados
   DEPOIS de a hipótese de T-053 ser formada"*. A cegueira não é auto-declarada pelo
   executor.

## Achados

### 1 — `menor`: a recomputação de `OP-419` valida a estrutura interna da tabela, não a procedência que ficou herdada

A entrega declara duas vezes (§2 *Limitação declarada*, §8.2) que a conferência célula a
célula das 7 colunas contra `gate_orbitas_s1_311.csv` foi **herdada** de quem persistiu o
dado, porque o CSV não pôde entrar no bundle. Declarar é o certo. O que fica ambíguo é o
peso da §3: o leitor encontra `T_O = |O|·f(p)` exato em **140/140** e pode tomar isso como
cobertura da lacuna da §2. Não é — e a razão é aritmética, não retórica: as 7 linhas da
tabela são 3 linhas distintas multiplicadas por `|O| ∈ {24,12,6,3}` (conferi: as linhas de
102, 224 e 517 são idênticas, e as de 103 e 547 também). Qualquer erro correlacionado de
procedência — colunas de outras órbitas, primos trocados em bloco — sobreviveria intacto ao
teste de proporcionalidade, porque o teste é interno à mesma tabela.

Não altera a conclusão: a conclusão é sobre a coluna `f`, e o que está em jogo é se `f` é
a coluna que se pensa. Mas o rigor **R2** declarado se apoia em *"dado congelado"* cuja
origem não foi reproduzida nesta tarefa.

**Menor conserto:** uma frase na §3, ao lado do 140/140 — *"esta é uma conferência de
estrutura interna da tabela; a procedência das 7 colunas contra o CSV de T-053 continua
herdada, §8.2"*. Nenhum número muda.

### 2 — `menor`: a tabela da §5.3 anuncia grau ponderado 10, e o que foi testado é o subespaço múltiplo de `(p−5)`

A §5.3 traz a coluna *"grau equivalente para `f`"* com a linha `W8-par → 2i+j ≤ 10`.
Lido isolado, isso afirma que nenhuma base de grau ponderado ≤ 10 ajusta `f`. O que o teste
cobre é o subespaço `(p−5)·{base de grau 8}`, que é próprio dentro do grau 10 — o
complemento não foi tocado, e não podia ser, com 16 pontos.

A §8.1 **carrega o qualificador** (*"não cabe em nenhuma base testável até grau ponderado 10
com `(p−5)` removido"*), então a conclusão da entrega está escrita corretamente. O defeito é
só da tabela, que é o que a maioria vai citar.

**Menor conserto:** trocar o cabeçalho da coluna para *"grau equivalente para `f`, dentro do
subespaço múltiplo de `(p−5)`"*. Nenhum número muda.

### Severidade do parecer

`menor`. Nenhum dos dois altera o veredito nem o alcance declarado na §8. Não há achado
`maior` nem `bloqueante`: as tentativas de refutação abaixo falharam.

## Explicação rival

A explicação mais barata que produziria o mesmo resultado **sem** haver achado sobre as
órbitas é: *"`f` tem forma fechada, e a base de T-074 é que está errada"*. Ela tem dois
ramos concretos, e **medi os dois** em código próprio
(ajuste exato em `Q` sobre BigInt, mesmos 16 primos de ajuste, mesmos 4 cegos, e só conta
como teste base com **menos de 16 termos**):

**Ramo A — a forma fechada precisa de `v`, o membro PAR de `p = u² + v²`.** É o ramo
plausível: a base de T-074 é `Z[p,u]`, e `v` não está no span de `{p, u}`. Se `f` vivesse
em `Z[p,u,v]` com `v` de expoente ímpar, nenhuma base da entrega acharia, e o negativo
seria do escopo da base.

| base em `(p,u,v)`, peso `deg p = 2`, `deg u = deg v = 1` | termos | veredito |
|---|---:|---|
| `2i+j+k ≤ 4`, todos | 22 | **não ajusta 16/16** |
| `2i+j+k ≤ 4`, `k` ímpar só | 8 | **não ajusta 16/16** |
| `2i+j+k ≤ 4`, `k` par | 14 | **não ajusta 16/16** |
| `2i+j+k ≤ 5`, `k` ímpar só | 14 | **não ajusta 16/16** |
| `2i+j+k ≤ 5`, `k` par | 20 | **não ajusta 16/16** |
| `2i+j+k ≤ 6`, `k` ímpar só | 20 | **não ajusta 16/16** |
| `2i+j+k ≤ 6`, `k` par | 30 | **não ajusta 16/16** |
| `2i+j+k ≤ 5` / `≤ 6`, todos | 34 / 50 | ajusta por ser subdeterminado; **0/4 nos cegos** |
| `g = f/(p−5)`, `2i+j+k ≤ 6` / `≤ 8`, todos | 50 / 95 | ajusta por ser subdeterminado; **0/4 nos cegos** |

Nenhuma base com menos de 16 termos ajustou. **Ramo A não refuta o negativo** — reforça-o,
porque estende o alcance para fora de `Z[p,u]`.

Achado lateral que vale registrar: `2i+j+k ≤ 4` com **22 colunas contra 16 linhas** ainda
sai **inconsistente**. Colunas em excesso não salvam, porque `u² + v² = p` colapsa o posto —
é a mesma degenerescência que a A-3 da entrega mede em `(p,u)` (posto 15 em 16 termos), e é
mais forte em `(p,u,v)`. Isso **corrobora** a A-3 por caminho independente.

**Ramo B — a normalização do sinal de `u` é a errada.** A tarefa fixa `u ≡ 1 mod 4`.
Fórmulas de somas de Jacobi (o vizinho `C-074`) são notoriamente sensíveis a isso. Duas
observações:

- a troca **global** `u → −u` é irrelevante por álgebra, não por medição: ela só troca o
  sinal dos coeficientes de expoente ímpar, que são livres no ajuste;
- a troca **por-primo** não é absorvível. Testei a normalização alternativa *"sinal de `u`
  amarrado a `v ≡ 0 mod 4`"*: `2i+j ≤ 4` (9 termos) **não ajusta**, `2i+j ≤ 5` (12 termos)
  **não ajusta**, `2i+j ≤ 6` (16 termos, subdeterminado/exato) ajusta e dá **0/4** nos cegos.

**Ramo B não refuta o negativo.**

Conclusão da §6 do papel: **a explicação rival mais barata existe, foi construída, foi medida
e foi excluída.** Não há achado bloqueante por este eixo.

Código desta refutação:
`C:/Users/guilh/AppData/Local/Temp/claude/C--Users-guilh/6b9f2c5d-d9f6-4e9b-ac63-1aa64d044c95/scratchpad/refutar.js`.
Ele é de rodada, não de acervo — a medição está transcrita acima na íntegra, e nada neste
parecer depende de o arquivo sobreviver.

## O que não caiu

- **a reprodutibilidade.** Segundo ator, mesma máquina, saída **bit-idêntica** e sha256
  igual ao declarado. Isso é raro e merece ser dito;
- **o controle positivo, e ele é discriminante — não só positivo.** A crítica óbvia a
  controle positivo é a de `OP-284` (roteada para este papel): *taxa* de acusação, não só
  *se* acusa. Apliquei-a. O controle daqui **falha nos lugares certos**: a família A não
  ajusta em `W4-ímpar-só`, a sonda ímpar não ajusta em `W6-par` nem em `W8-par`, a família
  B não ajusta em nenhuma base de grau < 6. Um controle que passasse em tudo não separaria
  instrumento de objeto; este separa;
- **a cegueira dos 4 primos**, pré-registrada em documento de outro ator (acima);
- **a honestidade sobre o teto.** A §8.1 diz que o alcance é *"não cabe em base testável até
  grau ponderado 10 com `(p−5)` removido"* e **não** *"não existe forma fechada"*. É a
  redação certa, e é o oposto do erro que a §8 do papel chama de conclusão mais forte que a
  evidência;
- **a §3 do papel (gate de tautologia) não se aplica, e a guarda equivalente estava armada.**
  A entrega não promove fórmula fechada nenhuma; a guarda de `R-13` (coeficiente de `j`
  ímpar não nulo em ajuste que desse 16/16 e 4/4) ficou armada e nunca disparou porque
  nenhum ajuste chegou lá. Declarado como não-exercitado, que é o certo;
- **a §3 do papel sobre "7 casos independentes".** A entrega mede 1 coluna, diz que mede 1
  coluna (§3, §8.3), e ainda assim avalia as 7 uma a uma. Conferi na tabela congelada: as 7
  linhas são 3 linhas distintas escaladas por `|O|`. A declaração está correta, e para um
  teste algébrico **exato** a redução de 7 para 1 não enfraquece o veredito — só o descreve.

## Oportunidades

**§12 do papel — propostas do executor decididas nesta rodada** (`decidido_por: agente-3`,
gravado em `outbox/propostas.md`). Cinco propostas, quatro oportunidades encaminhadas e
criadas, uma tarefa recusada:

| # | proposta | decisão |
|---|---|---|
| 1 | critério de morte que ata gatilho a mecanismo declarado | encaminhada → **`OP-455`** (defeito, `divergencia-nao-comparada`, `papel_alvo: diretor`) |
| 2 | `(p−5)` nas 7 residuais e nunca medido nas 571 | encaminhada → **`OP-456`** (pesquisa) |
| 3 | a base de grau total 6 tem posto 15 em 16 primos | encaminhada → **`OP-457`** (defeito, `divergencia-nao-comparada`) |
| 4 | `T_O` em 32 primos, para tirar o teto do corpus | **recusada**: pesquisa nova congelada por `OP-378`. A recusa é do portão, não do mérito — a proposta nasce do resultado, aponta o que a pediu e traz critério de morte. Enquanto `OP-378` estiver `aberta`, esta linha não anda |
| 5 | `artefatoOutboxConcluida` barrou a fonte de origem do enunciado | encaminhada → **`OP-458`** (defeito, `residuo-de-conserto`, `papel_alvo: diretor`) |

As quatro foram criadas com o corpo preenchido a partir do texto do executor e com histórico
registrado no mesmo ato.

**Não abri oportunidade nova pelos dois achados deste parecer.** Ambos são conserto de uma
frase dentro do próprio documento de T-074, e o papel manda registrar o menor conserto aqui,
não fabricar item de fila.

**Uma observação de processo, que fica registrada e não vira bloqueio:** este parecer só
existiu porque o despertar **recusou a ordem** enquanto as 5 propostas estavam sem decisão —
a porta `PROPOSTAS_PENDENTES` funcionou exatamente como `DESPERTAR.md` §5 descreve, e o
canal do executor não somiu. É o contrário do defeito que `OP-027` mediu.
