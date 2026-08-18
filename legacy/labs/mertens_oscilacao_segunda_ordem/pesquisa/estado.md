# Estado do loop de pesquisa — Mertens (MER)

Atualizado em: 2026-08-03 (diretor processou a falha `T-008` e concluiu o passe
de consolidação; estado reduzido abaixo do teto de 150 linhas)

Prefixo de proposta: `MER` (`_governanca/LABS-INSCRITOS.md`)
Fase atual: **D-005 ativa, 1/2 tentativas gastas; sem tarefa viva**
Proposta ativa: nenhuma
Briefing ativo: nenhum

## Decisão vigente

`T-008`/`B-003` falhou por timeout operacional e não produziu nota,
checkpoint, log ou artefato `B003-*` em `pesquisa/lab/scratch/`.

- classificação científica: **sem evidência; não interpretar**;
- Artigo 6.3: timeout conta; esta foi a **1ª de 2 tentativas** da linha `D-005`;
- Artigo 7: não dispara; ciclos sem ganho consecutivos = `0/5`;
- faixa nova: nenhuma tocada; não há resultado para promover;
- próxima tentativa: permitida, mas deve ser um **novo `B-004`**, não
  sobrescrita ou repetição literal de `B-003`.

`D-005` continua sendo a última carta declarada do lab. Se a segunda tentativa
falhar, a linha é arquivada pelo Artigo 6.3 e o arquivamento do lab sobe ao dono.

## Passe de consolidação de 2026-08-03

Concluído sem delegação e sem computação científica:

1. o antigo `estado.md` foi preservado integralmente em
   `estado-historico.md`;
2. o antigo `direcoes.md` foi preservado integralmente em
   `direcoes-historico.md` e condensado para a única linha viva (`D-005`);
3. `LOG_PESQUISA.md` foi atualizado com a falha, o custo real e o desenho da
   segunda tentativa;
4. `LT-002` absorveu a estrutura de `LT-004`; `LT-004` permanece como ponte
   para referências históricas, sem duplicar instruções.

O passe não conta como ciclo sem ganho e não consumiu a segunda tentativa.

## Próxima ação — ciclo posterior

Escrever `B-004-null-de-contagem-casada-delta-mertens-retentativa.md` e só
então despachar `T-009` como **2ª e última tentativa** de `D-005`.

O briefing precisa corrigir os defeitos de `B-003` antes do despacho:

- checkpoint incremental após cada grade/esquema/seed/checkpoint de `x`;
- custo estimado antes de cada escala e ordem barato → caro (`LT-009`);
- ground truth impresso antes das medições: `π(10^6)=78498` e
  `π(10^7)=664579`;
- pelo menos 1.000 réplicas por modelo, distribuídas em pelo menos 20 seeds;
- dois esquemas de sorteio e controles shuffle, jitter `σ=0,1` e sensibilidade
  a binning;
- média, mediana, desvio, assimetria e percentil da distribuição nula
  (`LT-011`/`LT-017`);
- calibração null-como-real com seeds disjuntos (`LT-012`);
- declarar as invariantes arrastadas ao casar `π(x)`, não apenas a contagem
  (`LT-016`);
- conferir no código-fonte os nomes exatos das métricas antes de escrever;
- faixa contaminada `x ≤ 10^7`, scratch apenas, sem promoção.

Não criar esse briefing durante o passe de consolidação; ele é a ação do
próximo ciclo elegível.

## Portão do brain — ciclo 2026-08-03

Consultados `brain/.research/STATE.md`, `brain/.research/RETRACTIONS.md` e
`brain/REGISTRY.md`; termos: `Mertens`, `π(x)`, `deltaMertens`, `contagem
casada`, `produto`, `nulo`.

- nenhum claim confirmado cobre `D-005`/`deltaMertens`;
- nenhuma retração toca a linha;
- `R-01`/`R-02` usam outro `δ` e não são precedente;
- ausência interna não prova originalidade.

## Contadores

- confirmações concluídas: **1** (`MER-P-004`, veredito REFUTADO; ganho)
- ciclos sem ganho consecutivos: **0/5**
- tentativas de `D-005`: **1/2** (`T-008`, timeout operacional sem artefato)
- tentativas "erro de contagem carrega a oscilação": **2/2**, arquivada
- tentativas "expoente do resíduo absoluto": **2/2**, arquivada
- notas abertas (Artigo 6.4): **0**; `N-003` não chegou a existir
- ciclos de ritmo: contador apenas informativo; não há teto

## Tarefa delegada

- id: (nenhuma)
- tipo: (nenhuma)
- referencia:
- instrucoes:
- status:
- resultado:

> A falha `T-008` foi processada. Não há tarefa em execução. O próximo diretor
> escreve `B-004` e despacha `T-009` somente após reler este estado e o LOG.

## Histórico

Snapshot integral do estado anterior, `T-001`–`T-008`, veredito e decisões:
`estado-historico.md`.

## Pendências de escalada ao usuário

Nenhuma neste ciclo. Aprovação do dono continua necessária para confirmação
futura acima de `10^7`, alteração constitucional, promoção ou inserção no brain.
