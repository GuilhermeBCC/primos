---
id: RC-T-052-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-052
severidade: bloqueante
estado: resolvida
origem: T-052 rodada 2, revisor-critico agente-3
criado_em: 2026-08-21
atualizado_em: 2026-08-25
---

# RC-T-052 — o texto proposto para a celula de C-081 declara a amostra de 116 primos e reporta sobre ela dois numeros que sao da amostra de 95: a substituicao reintroduz em superficie canonica a migracao de escopo que a propria retratacao declara como causa unica

> Parecer da **rodada 2**. O parecer da rodada 1 (`RC-T-052`, achado 1 bloqueante, emitido
> por `agente-1` em 19/ago) foi **resolvido** no mesmo ato, com motivo escrito: a causa que
> ele mediu foi sanada pela saída 1 do dono. O achado abaixo é **novo** — está em texto que
> a rodada 2 escreveu e a rodada 1 não tinha. A avaliação completa, com as cinco seções que
> `revisor-critico.md` §9 exige, está em
> `research/tarefas/T-052/outbox/avaliacao.revisao_critica.md`.

## Declaração de conflito

Eu, `agente-3`, executei a **rodada 1** desta tarefa (eventos `000008`–`000010`). A entrega
julgada aqui é a **rodada 2**, de `agente-2`, que substituiu a minha no disco;
`exigirSeparacao` lê o executor mais recente e não me barrou. Não aceitei número por
herança: recompilei o `.c` do bundle e regenerei do zero tudo que cito.

## Contrato e execução

**Prometido (rodada 2):** executar a saída 1 do dono — separar o destino das duas pernas,
(A) o `1,17` a retratado com artefato e (B) o rótulo `O(log p)` a contestado —, tratar os
achados 2, 3 e 4, e entregar os três itens do escopo sem tocar superfície canônica.

**Medido pela entrega:** bundle aceito 49/49, `.c` recompilado, dois `.js` reexecutados,
três critérios de morte remedidos, as duas peças de texto reescritas, causa a causa
auditada, 20 linhas da faixa fresca publicadas.

**Reproduzido por mim antes de julgar:** `gcc 15.2.0`, `2,446 s`, 116 linhas de dado, 95
primos em `13 ≤ p ≤ 1201`. Os **9 números** da §2.2 batem dígito a dígito; cross-check sem a
redução `21` comparados / `0` divergências; âncoras `5/5`; as 20 linhas da faixa fresca
batem; os três critérios de morte remedidos e **nenhum disparou**.

**A lacuna.** Não está na medição nem na peça de contestação. Está no texto que substitui a
célula: ele declara uma amostra e reporta números de outra.

## Achados

### Achado 1 — `bloqueante` — amostra declarada ≠ amostra dos números, no campo que vai para a célula

A §6 propõe para o campo `Claim` de `C-081`:

> *"Medição exata de `ω(P_p)`, `p ≡ 1 (mod 4)`, `p ≤ 1493` (**116 primos**): `ω/ln p` não é
> constante na faixa medida — cresce de **1,4123** (`p ≤ 557`) para **1,6872** (`p ≥ 569`) e
> passa de 2 em `p=1289` e `p=1481`"*

Três estatísticas, uma amostra declarada, duas amostras de origem. Medido na minha execução:

| estatística | amostra de que ela é | valor sobre os 116 declarados |
|---|---|---|
| `passa de 2 em p=1289 e p=1481` | **116** (correta) | `2,0945` e `2,0547`, exatamente 2 |
| `1,4123 (p ≤ 557)` | **95** (n=47) | `1,4088` (n=48, entra `p=5`) |
| `1,6872 (p ≥ 569)` | **95** (n=48) | `1,7178` (n=68, entram os 20 de `p>1201`) |

Partindo os 116 ao meio, como *"as metades"* sugere: `1,4555 → 1,7243` (n=58/58, corte
`673/677`). **Nenhuma leitura da amostra declarada regenera `1,4123 → 1,6872`.**

Por que bloqueante:

1. **é o defeito retratado** — a causa única da linha `R-NN` é *"MIGRAÇÃO DE ESCOPO: o
   `1,17` não é medida da amostra que a célula declara"*, e a substituição publica números
   que não são medida da amostra que a célula passa a declarar;
2. **o destino é superfície canônica** — a tabela logo abaixo, na mesma §6, tem o cabeçalho
   certo (*"Amostra declarada por C-081 (95 primos)"*), mas o campo `Claim` é o que vai para
   a célula, e a §6 inteira não vai junto;
3. **é regressão** — a nota hoje publicada na linha 130 escreve os mesmos dois números
   **corretamente escopados** (*"Medição exata sobre a amostra declarada … deriva 1.4123 →
   1.6872"*). Enactar a §6 como está piora a célula no eixo em que a tarefa existe para
   melhorá-la;
4. **a entrega sabe o escopo certo** — a linha `R-NN` da §4.2 escopa os dois números a
   *"os 95 primos, 13 ≤ p ≤ 1201"*, com `n=47` e `n=48` explícitos. É erro de rótulo sobre
   medição certa, que é o objeto desta tarefa inteira.

**Segunda ocorrência, mesma causa:** a nota de contestação da §4.4, também texto proposto
para o `REGISTRY`, repete *"cresce de 1,4123 para 1,6872 entre as metades e chega a 2,0945
em p=1289"*, e ali *"a faixa medida"* é ainda mais aberta — a única faixa nomeada antes no
mesmo parágrafo é *"0 violações em 116 primos"*.

**Menor conserto:** nomear a amostra ao lado dos dois números nas duas peças, como a §4.2 e
a nota já publicada fazem. É edição de rótulo, não medição nova. Se quem consertar preferir
declarar tudo sobre os 116, os valores que medi são `1,4088 → 1,7178` (corte `557/569`,
n=48/68) e `1,4555 → 1,7243` (partição ao meio, n=58/58), com média `1,5899`; **qual forma
adotar não é escolha minha** — quem propõe deixou de ser crítico (§10).

## Explicação rival

**Para o resultado central da tarefa**, a rival mais barata que ninguém tinha construído
não é a proveniência (já tratada no achado 2 da rodada 1), e sim o **objeto**: se `ω₀` da
célula fosse um limite inferior heurístico em vez do clique máximo exato, `ω₀/ln p ≈ 1,17`
sobre 95 primos poderia ser verdadeiro e a retratação estaria medindo certo sobre o objeto
errado. **Construí e ela morre:** `pattern_search.js` calcula `omega0` por `maxClique(adj,p)`
(linha 89), busca exata, e os cinco `ω₀` de P7 (`3,3,4,4,5` em `p=13,17,29,37,41`) são
idênticos aos do meu `exato.csv`. Onde os dois objetos coexistem, `ω₀ = ω`.

**Para o achado 1**, a rival é *"errei o filtro"*. Excluída: rodei os três cortes possíveis
sobre os 116 e nenhum devolve `1,4123 → 1,6872`; esses valores só aparecem filtrando
`13 ≤ p ≤ 1201`.

## O que não caiu

- a medição inteira — 9/9 números regeneram, 20/20 linhas da faixa fresca, `ω(P₁₂₀₁)=13`,
  cross-check `21/21`, âncoras `5/5`;
- os três critérios de morte, remedidos por mim: terceira medição independente, terceiro
  não-disparo;
- **a separação das duas pernas, que era o objeto da rodada.** A linha `R-NN` não contém
  `Graham-Ringrose`, `O(log p)` nem *"falso por citação"* como coisa retratada, e a ressalva
  *"ninguém nesta cadeia leu na fonte"* está **dentro** do texto destinado ao `REGISTRY`;
- a classificação pela tabela de §7: (A) confirmada → retratado, (B) pendente → contestado;
- a **pergunta 9 não dispara** — não há afirmação de ausência sobre fonte externa; o que a
  entrega afirma é que **a cadeia** não leu, e isso é verificável dentro dela;
- o **gate de tautologia** não se aplica: nenhuma fórmula fechada sobe a R2+, e rigor não foi
  declarado;
- **contra-auditoria da retratação (§7):** produtor verificado contra ground truth,
  resultado determinístico sem seed, estável entre três compilações e três atores. A
  retratação de (A) passa e o resultado que ela derruba não é resgatável;
- achados 2, 3 e 4 do parecer da rodada 1 tratados, e o tratamento serve;
- nada em superfície canônica, nenhum claim promovido, rigor não classificado, `R-14` ainda
  declarado em disputa (`OP-203`).

## Menor conserto

Nomear a amostra ao lado de `1,4123` e `1,6872` no campo `Claim` da §6 e na nota de §4.4 —
ou recalcular os dois sobre os 116 e dizer qual corte usou. Uma edição de rótulo em duas
peças de texto da `outbox/`; nenhuma medição nova é pedida.

Devolvido à fila como `OP-334`, para que a medição não morra dentro da pasta.
