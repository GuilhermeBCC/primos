# Autoavaliação do loop de pesquisa

Esta pasta mede **o sistema**, não a matemática. Ela existe porque o loop tem
curador para oportunidades, diretor para ciclos e executor para experimentos — e
**nenhum papel que pergunte se o conjunto está produzindo alguma coisa**.

Criada em 2026-07-30, a pedido do dono, com o objetivo declarado do projeto:
**gerar resultados, preferencialmente novos.**

---

## A disciplina, e ela é a mesma que exigimos dos labs

Se o loop obriga cada experimento a pré-registrar predição e critério de morte,
uma mudança no próprio loop não pode ser aprovada por parecer. Então:

1. **Toda mudança pré-registra o efeito esperado e a métrica** que o mediria,
   **antes** de ser aplicada — em `REGISTRO-MUDANCAS.md`;
2. **Toda mudança declara o que a refutaria.** Mudança sem critério de morte é
   opinião com passo extra (é a `LT-001` aplicada a nós mesmos);
3. **A medição tem data marcada** e é feita contra o `BASELINE-*.md`, que é
   congelado e nunca reescrito;
4. **Mudança que não melhorou a métrica é revertida ou declarada neutra** — não
   se reinterpreta o resultado para salvá-la (é o Artigo 2.3 aplicado a nós).

**Vale o mesmo §43:** todo número aqui nomeia o comando ou arquivo que o gera.
Número sem fonte regenerável é NÃO-VERIFICADO, inclusive nesta pasta.

---

## Arquivos

| arquivo | o que é |
|---|---|
| `BASELINE-2026-07-30.md` | o estado medido do sistema no dia em que começamos. **Congelado.** Toda comparação futura é contra ele |
| `REGISTRO-MUDANCAS.md` | cada mudança: `MU-NNN`, hipótese, métrica, data de medição, resultado |
| `AV-001-calibracao-dos-portoes.md` | o Artigo 3 confrontado com o melhor resultado já produzido pelo projeto. Responde: *os portões são atravessáveis?* |
| `DECISOES-PENDENTES-DO-DONO.md` | o que precisa da decisão do dono — inclui contradições de governança que nenhum agente pode resolver sozinho |

---

## A métrica principal, e por que é essa

**Razão notas por proposta**, por lab, medida em janelas de 5 ciclos.

O loop nunca teve problema de produzir trabalho: produz notas longas, corretas e
bem controladas. O que ele não fazia era **concluir**. Uma nota é insumo; uma
proposta é o primeiro artefato que pode virar resultado. Enquanto notas crescem e
propostas não, o sistema está girando.

Métricas secundárias, todas contra o baseline: linhas lidas por ciclo, ciclos até
a primeira proposta de uma linha, número de notas abertas (Artigo 6.4), tamanho do
`estado.md`, e itens ativos em `LOG_PESQUISA.md`/`LICOES-TRANSFERIVEIS.md`.

**O que NÃO é métrica:** número de notas, linhas escritas, lições registradas,
OPs abertas. Todos sobem sozinhos e nenhum indica resultado — foi medindo essas
que o sistema pareceu saudável por sete ciclos.

---

## Cuidado registrado desde o início

O risco desta pasta é virar mais uma camada de governança — exatamente a doença
que ela diagnosticou.

**Teto, e ele já foi corrigido uma vez no primeiro dia:** declarei "400 linhas no
total", entreguei **641**, e a correção honesta não é reinterpretar o número — é
consertar o teto, que estava medindo a coisa errada. Nem todo arquivo daqui cresce:

| tipo | cresce? | teto |
|---|---|---|
| `README.md` + `REGISTRO-MUDANCAS.md` | **sim**, a cada mudança | **≤ 300 linhas somados** |
| `BASELINE-*.md` | **não** — é medição congelada | sem teto, mas **um por rodada** |
| `AV-NNN-*.md` | **não** — análise datada, pontual | ≤ 200 linhas cada |

Ao estourar o teto que cresce, consolida-se antes de acrescentar — mesma regra que
`MU-005` agora impõe aos labs. Registro o episódio porque é o teste mínimo da
disciplina desta pasta: **quem escreve o teto é o primeiro a estourá-lo.**

E o viés a declarar: quem escreveu esta avaliação é o mesmo tipo de agente que
opera o loop, e foi treinado pelo registro dele em uma passagem de leitura. As
mudanças aqui vieram de um ciclo real vivido de dentro (ciclo 6 do `IPR`), não de
inspeção externa — o que dá acesso ao que a documentação esconde e tira a
independência. Um avaliador externo é o próximo passo natural.
