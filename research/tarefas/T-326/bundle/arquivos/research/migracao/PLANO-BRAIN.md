---
id: research.migracao.plano-brain.v1
tipo_documento: operacao.roadmap
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Plano de migração do `brain/`

## 1. O brain não é um lab, e isso muda tudo

As três linhagens migradas (`CTB`, `IPR`, `MER`) eram conteúdo: cópia verbatim, digest,
pronto. O `brain/` tem **três populações de natureza diferente**, e tratá-las igual seria o
erro mais caro possível.

| população | o que é | como migra |
|---|---|---|
| **espinha** | `REGISTRY` (79 claims), `RETRACTIONS` (13), `ROADMAP` (51 OPs), `STATE` | tem **ID, autoridade e consumidores**; exige classificação e aprovação |
| **conteúdo** | `concluidas` (197), `pesquisas` (90), `shared` (35) | como linhagem: verbatim + digest, ferramenta pronta |
| **navegação** | `objetivos` (46), `fronteiras` (8) | são **projeções da espinha** — ver §5, a proposta é não migrar |

## 2. Números

| área | `sim` | `talvez` | `nao` |
|---|--:|--:|--:|
| `concluidas` | 197 | 12 | 16 |
| `pesquisas` | 90 | 11 | 1 |
| `shared` | 35 | 36 | 14 |
| `propostas_arquivadas` | 9 | 10 | 2 |
| `objetivos` | 3 | **46** | 17 |
| `fronteiras` | 0 | 8 | 0 |
| `propostas` | 3 | 0 | 0 |
| avulsos e `.research` | 4 | 5 | 32 |
| **total** | **341** | **128** | 82 |

Estado atual da espinha: **70 de 79 claims em `preparada`**; 9 fora (7 por
`pendencias.md`, `C-020` por `OP-007`, `C-043` por `OP-010`).

## 3. Duas lacunas de ferramenta, achadas ao medir

### 3.1 Não existe `prepare-retraction`

`migrar.js` tem **só** `prepare-claim` e `compare-claim`. As **13 retratações não têm
caminho de migração** — e retratação é um claim: *"X é falso"* é afirmação sobre o mundo,
com autoria, data, evidência e a possibilidade de estar errada. O projeto já foi mordido
duas vezes por retratação mal fundamentada.

O parser canônico **já as expõe** (`retractions`, `retractionsById`, 13 itens), então o dado
está disponível; falta o comando.

**Sem isso, migrar os claims sem as retratações produziria um registro onde `C-004` aparece
`retratado` e a retratação `R-04` que o derrubou não existe.** Rastreabilidade quebrada por
construção.

### 3.2 `compare-claim` nunca foi executado

O protocolo prevê a comparação de hashes antes de validar, e a ferramenta existe. Preparei
70 claims sem rodá-la. Não é grave — os digests foram gravados na preparação e nada mudou —
mas é passo do protocolo pulado, e pré-requisito de qualquer `validada`.

## 4. O `ROADMAP` não deve migrar como documento

Ele tem 51 OPs numa tabela. A camada nova **já tem fila de oportunidades** com schema, IDs
alocados sob lock e projeção regenerável. Migrar a tabela criaria duas filas — o dual-write
que a arquitetura proíbe.

**Proposta:** as OPs do `ROADMAP` são **histórico**, não fila viva. Quem ainda estiver aberta
e valer, o dono re-registra pelo protocolo novo, com tipo e critério de morte. As demais
ficam onde estão, como registro datado.

Isso troca uma migração de 51 linhas por uma triagem de quantas ainda importam — que é
trabalho menor e decisão sua.

## 5. `objetivos` e `fronteiras` são projeção, não fonte

Somam **54 dos 128 `talvez`** do brain, e não é coincidência: os classificadores hesitaram
porque esses documentos **descrevem o estado dos claims**, não afirmam nada próprio. `F-09`
lista quais claims estão confirmados; `O-06` diz que a rota primorial foi encerrada.

Na arquitetura nova isso é **projeção regenerável**, e projeção não migra — se reconstrói.

**Proposta:** não migrar os 54. Depois que a espinha estiver em `research/`, gerar
`research/projecoes/fronteiras.md` e `.../objetivos.md` a partir dos claims. Se a projeção
gerada divergir do documento legado, a divergência é **achado**, não erro de conversão.

Isso resolve 42 % dos `talvez` do brain por decisão de arquitetura, não caso a caso.

## 6. Fases

### Fase 0 — destravar (bloqueia tudo)

1. rodar `compare-claim` nos 70 preparados — meu, custo baixo;
2. **decidir a regra dos `talvez`** — se aceitar §5, restam 74 no brain em vez de 128;
3. resolver as 6 oportunidades de `DECISOES-PENDENTES.md`, das quais `OP-007` e `OP-010`
   destravam 2 claims.

### Fase 1 — espinha

4. **construir `prepare-retraction`** (§3.1), espelhando `prepare-claim`: o revisor fornece
   a classe da retratação (confirmada × pendente) e o artefato que a sustenta; o sistema não
   inventa;
5. preparar as 13 retratações. Cinco já são conhecidas como confirmadas (`R-08`…`R-13`) e
   oito como pendentes — a triagem existe, é só aplicá-la;
6. triar as 51 OPs do `ROADMAP` (§4);
7. `STATE.md` **não migra**: é projeção. Regenerar depois.

### Fase 2 — conteúdo, na ordem de menor risco

| ordem | área | `sim` | por quê nesta posição |
|---:|---|--:|---|
| 8 | `pesquisas` | 90 | frentes autocontidas, inventário completo, sem retratação envolvida |
| 9 | `shared` | 35 | mais denso cientificamente; **já tem separação canônico × legado declarada** pela reorganização v2, mas com 13 duplicatas byte-idênticas a resolver |
| 10 | `propostas` + `propostas_arquivadas` | 12 | pequeno, mas exige distinguir enactada de abandonada |
| 11 | `concluidas` | 197 | maior bloco; pesquisa encerrada, 5 linhagens completas identificadas no inventário |

Cada uma pela ferramenta `preparar-linhagem.js`, com auditoria de fidelidade registrada
antes de `validada`. É o rito já exercitado três vezes.

### Fase 3 — navegação

12. gerar as projeções de `fronteiras` e `objetivos` a partir da espinha migrada;
13. comparar com os documentos legados e registrar as divergências como achado.

### Fase 4 — autoridade

14. só aqui `migrada` entra em discussão, e ela exige o que nenhuma fase anterior faz:
    classificação canônica por revisor **e** decisão do dono, claim a claim;
15. e exige resolver os **consumidores**: enquanto o frontend ler `obsidian/brain/`, marcar
    algo como `migrada` cria o dual-write que a arquitetura proíbe. Isso é trabalho de
    engenharia que ninguém começou.

## 7. O que este plano NÃO resolve

- **não decide o destino de nenhum claim.** `C-020` e `C-043` continuam fora até o dono
  decidir;
- **não retrata nem promove nada**;
- **não define a regra dos `talvez`** — propõe uma para 54 deles (§5) e deixa 74 em aberto;
- **não estima prazo.** As fases 0 e 1 dependem de decisões que não são minhas, e a fase 4
  depende de trabalho de frontend que não foi escopado.

## 8. Ordem recomendada, em uma linha

Destravar (0) → ferramenta de retratação (4-5) → `pesquisas` (8) → `shared` (9) →
`concluidas` (11) → projeções (12) → e só então discutir autoridade.

O passo que mais destrava por menor custo é a **regra dos `talvez`**. O que mais arrisca se
for pulado é a **ferramenta de retratação**: sem ela, a espinha migra pela metade e o
registro fica com claims retratados cuja retratação não existe do lado novo.
