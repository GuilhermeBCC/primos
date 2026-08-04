# Estado do loop — Inevitabilidade Estrutural (IPR)

Atualizado em: 2026-08-03 (ciclo do diretor — `N-008` processada; linha
`δ_k` arquivada por medida; estado condensado abaixo do teto de 150 linhas)

Prefixo de proposta: `IPR` (`_governanca/LABS-INSCRITOS.md`)
Fase atual: **sem linha científica ativa; passe de consolidação obrigatório**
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

Executar **passe de consolidação**, sem delegar tarefa:

1. reduzir a seção "O que NÃO fazer" do `LOG_PESQUISA.md` ao teto de 15 itens;
2. fundir/retirar entradas superadas de `pesquisa/direcoes.md`;
3. consolidar lições duplicadas em `_governanca/LICOES-TRANSFERIVEIS.md`;
4. somente no ciclo posterior decidir entre formalizar H1/H2/H4 com critério de
   morte ou encerrar o lab.

O passe não conta como ciclo sem ganho, não consome tentativa e não autoriza
reabrir `δ_k`.

## Portão do brain — tabela condensada

| ciclo | termos buscados | achados/IDs | ausência relevante |
|---|---|---|---|
| 8 (30/jul) | `Isaev`, `McKay`, `subgraph`, `degree sequence`, `Toth`, `Ryser` | nenhum hit específico | linha `δ_k` ausente |
| 9 (01/ago) | `coprimal`, `clique`, `grau-preserv`, `Paley`, `δ_k` | `C-074`, `C-075` (Paley); `C-100`/`C-101` (espectro de coprimalidade), objetos distintos | nenhum claim cobre a razão real/nulo |
| 10 (02/ago) | `enumerat`, `mixing`, `swap`, `mistura`, `delta_k` | somente claims de objetos vizinhos | nenhuma retração toca a linha |
| 12 (03/ago) | `δ_k`, `TCG`, `Ramsey`, `déficit`, `mistura`, `Mertens` | `R-01`/`R-02` usam outro `δ`; `C-100`/`C-101` tratam espectro, não esta razão | nenhum claim confirmado ou retratado cobre `δ_k`; ausência não prova originalidade |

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
- ciclos não ociosos da semana: **9**, contador informativo, sem teto de ritmo

## Tarefa delegada

- id: (nenhuma)
- tipo: (nenhuma)
- referencia:
- instrucoes:
- status:
- resultado:

> Nenhuma tarefa viva. O próximo ato é consolidação diretiva, não execução.

## Histórico e auditoria

Histórico de `T-001`–`T-011`, decisões anteriores e textos de despacho:
`estado-historico.md`. Resultado terminal: `lab/notas/N-008-*`.

## Pendências de escalada ao usuário

Nenhuma. Não houve promoção, contradição com `avancos.md`, tentativa de anular
veredito, alteração constitucional ou inserção no `REGISTRY`.
