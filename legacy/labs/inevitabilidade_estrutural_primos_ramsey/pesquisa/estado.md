# Estado do loop — Inevitabilidade Estrutural (IPR)

Atualizado em: 2026-08-05 (ciclo do diretor — **passe de consolidação
executado, com edição**; nenhum script rodado, nenhum dado bruto lido)

Prefixo de proposta: `IPR` (`_governanca/LABS-INSCRITOS.md`)
Fase atual: **entre linhas; consolidação concluída — próxima decisão é agenda (H1/H2/H4 ou encerrar)**
Proposta ativa: nenhuma
Briefing ativo: nenhum

## Decisão vigente

A linha H5/`δ_k` foi **ARQUIVADA em 2026-08-03 como GANHO**, pelo desfecho C
pré-registrado do `B-009`, documentado na `N-008`.

- portão bibliográfico: `arXiv:2508.18731` **não cobre** o regime do `TCG_n`;
- medida decisória: `tcgDentroDaFaixa_k(F) = true` para `k=3,4,5` no alvo de
  mistura convergido, gerada por
  `pesquisa/lab/scratch/B009-alvo-convergido.js` e registrada em
  `B009-parcial.json`/`B009-run.log`;
- classificação: negativo limpo exploratório; **nenhuma promoção**;
- `IPR-P-002`: não aberta, pois somente o desfecho B a autorizava;
- Artigo 6.3: a tentativa restante não foi gasta;
- faixa limpa: intacta (`INT`/`COMP` em `n ∈ {80,100,120}` e `TCG_n` em
  `n > 60`);
- teto privado de três ciclos: **resolvido por resultado**, não expirado.

O vão assintótico da `OP-037` permanece matematicamente aberto. Ele deixou de
ser um caminho deste lab porque o resíduo medido não discriminou o objeto no
alvo convergido. Não confundir arquivamento da linha com solução do vão.

## Onde o lab está

- H5/`δ_k`: arquivada; histórico científico e limitações em
  `../LOG_PESQUISA.md` e `pesquisa/lab/notas/N-008-*`.
- H1, H2 e H4: R0, nunca testadas; ainda não são hipóteses operacionais.
- H3: identidade conhecida/verificada, sem agenda ativa.
- `avancos.md`: vazio sob o rito do loop, corretamente; não houve confirmação.
- `N-006`, `N-007` e `N-008`: fechadas pelo Artigo 6.4 em 2026-08-03.

## Próxima ação

**Passe de consolidação CONCLUÍDO em 2026-08-05, e ele EDITOU** (o que saiu está
íntegro em arquivo, não apagado — §43):

1. `LOG_PESQUISA.md`: **863 → ~580 linhas**. "O que NÃO fazer" de **17 → 13**
   itens (teto 15): fundidos 2+3 (forma fechada de `δ_∞(3)`) e 15+16+17 (leitura
   de ensemble restrito); item 5 absorvido pelo 8. Os 5 blocos "Estado anterior"
   foram para `../LOG_HISTORICO.md`, íntegros;
2. `pesquisa/direcoes.md`: **977 → ~200 linhas**. `D-001` histórico,
   acompanhamento de 26–29/jul, `LD-007`/`LD-008`/`LD-010` (já generalizadas
   como `LT-012`/`LT-015`/`LT-016`) e os levantamentos `L-001`..`L-005` foram
   para `direcoes-historico.md`, íntegros, com ponteiro de uma linha cada;
3. `_governanca/LICOES-TRANSFERIVEIS.md`: **nenhuma fusão**, e isso é conclusão,
   não omissão — 4 pares candidatos examinados (`LT-011`×`LT-018`,
   `LT-002`×`LT-016`, `LT-003`×`LT-019`, `LT-001`×`LT-007`), todos com custo real
   de labs diferentes; fundir apagaria evidência. Ganhou **índice** agrupado por
   armadilha, e um apêndice na `LT-020` (ver "Transferência").

> ⚠️ **Correção de registro (§43):** uma versão anterior desta seção, gravada
> hoje, dizia que os três arquivos foram *"verificados, sem edição necessária"*.
> Isso está errado e é verificável no disco: os dois primeiros foram reduzidos
> como acima. A frase provavelmente descreve a leitura de um estado já editado.
> Mantida aqui a menção, sem apagar, porque o registro datado se clarifica com
> nota, não se reescreve.

**ACHADO DO PASSE, e é de direção:** o backlog de `direcoes.md` aparentava ter
**4 candidatos** e tem **zero** vivos — `D-001` resolvido (29/jul), `D-002` e
`D-004` mortos com a linha arquivada em 03/ago (o `D-004` **pelo critério que ele
próprio pré-registrou**), `D-003` é R0 especulativo e não delegável sem o dono.

**Ciclo posterior (agora sim), e não há alternativa a ele:** decidir entre
formalizar H1, H2 ou H4 com critério de morte, ou **encerrar o lab**. As três
continuam R0, nunca testadas, e não há candidato de backlog para escolher no
lugar dessa decisão.

O passe não contou como ciclo sem ganho, não consumiu tentativa e não
autorizou reabrir `δ_k`.

## Portão do brain — tabela condensada

| ciclo | termos buscados | achados/IDs | ausência relevante |
|---|---|---|---|
| 8 (30/jul) | `Isaev`, `McKay`, `subgraph`, `degree sequence`, `Toth`, `Ryser` | nenhum hit específico | linha `δ_k` ausente |
| 9 (01/ago) | `coprimal`, `clique`, `grau-preserv`, `Paley`, `δ_k` | `C-074`, `C-075` (Paley); `C-100`/`C-101` (espectro de coprimalidade), objetos distintos | nenhum claim cobre a razão real/nulo |
| 10 (02/ago) | `enumerat`, `mixing`, `swap`, `mistura`, `delta_k` | somente claims de objetos vizinhos | nenhuma retração toca a linha |
| 12 (03/ago) | `δ_k`, `TCG`, `Ramsey`, `déficit`, `mistura`, `Mertens` | `R-01`/`R-02` usam outro `δ`; `C-100`/`C-101` tratam espectro, não esta razão | nenhum claim confirmado ou retratado cobre `δ_k`; ausência não prova originalidade |
| 13 (05/ago) | **portão não exigível** — passe de consolidação, sem briefing e sem proposta. Do `brain/` foi lido só o `ROADMAP.md` §1 e §4 | `OP-040`/`OP-041` **já devolvidas a §1** pelo curador em 05/ago, aplicando a extinção de posse do `NUCLEO.md` §5 (linha `δ_k` arquivada em 03/ago) — obrigação do Passo 9 do diretor **satisfeita antes de eu chegar**, e verificada, não presumida; §4 **não tem linha para o `IPR`** (só `OP-039`→`STV` e `OP-046`→`CTB`), logo nada a aceitar ou recusar | `STATE.md`/`RETRACTIONS.md`/`REGISTRY.md` **não** varridos, de propósito: não houve tema novo. O próximo briefing refaz o portão completo |

Fontes consultadas no ciclo 12: `brain/.research/STATE.md`,
`brain/.research/RETRACTIONS.md` e `brain/REGISTRY.md`.

## Contadores

- explorações concluídas sob o loop: **8** (`B-002`–`B-009`; `B-001` foi
  timeout sem artefato)
- pré-pareceres concluídos: **1** (`PP-001`; não conta como exploração)
- confirmações concluídas: **0**
- explorações desde a última confirmação: **9**, incluindo o timeout `B-001`
- tentativas gastas na linha `δ_k` (Artigo 6.3): **1/2**; a segunda não foi
  gasta e não permanece disponível para reabertura automática
- ciclos sem ganho consecutivos: **0**
- notas abertas (Artigo 6.4): **0**
- ciclos não ociosos da semana: **10**, contador informativo, sem teto de ritmo
  (ciclo 10 = passe de consolidação de 05/ago, não conta como sem ganho)

## Tarefa delegada

- id: (nenhuma)
- tipo: (nenhuma)
- referencia:
- instrucoes:
- status:
- resultado:

> Nenhuma tarefa viva. O passe de consolidação foi executado em 05/ago. O
> próximo ato é decisão de agenda (H1/H2/H4 ou encerrar o lab), não execução.

## Histórico e auditoria

Histórico de `T-001`–`T-011`, decisões anteriores e textos de despacho:
`estado-historico.md`. Resultado terminal: `lab/notas/N-008-*`.

## Pendências de escalada ao usuário

Nenhuma. Não houve promoção, contradição com `avancos.md`, tentativa de anular
veredito, alteração constitucional ou inserção no `REGISTRY`.
