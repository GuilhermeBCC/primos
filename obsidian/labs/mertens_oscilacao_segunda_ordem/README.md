# 🧪 Oscilação de Mertens e correção de segunda ordem de `total_inf`

**Status:** 🟡 Em andamento — loop pausado por orçamento (Artigo 6.2)
**Migrado para cá em:** 26 jul 2026 (ver "Nota de migração" no fim)
**Objeto:** a sequência `total_inf(p)` do projeto, seu complemento
`restante(p) = 1 - total_inf(p) = ∏_{q≤p}(1 - 1/q)`, e a estrutura do resíduo
depois de removida a escala principal de Mertens.

## O que este lab é

Um laboratório **autônomo e auto-arbitrado**: dois agentes agendados (diretor e
executor) rodam o ciclo de pesquisa sozinhos, sob uma constituição estatística
que nenhum deles pode editar. A ideia central é que o rigor seja *mecânico*, não
uma questão de boa vontade do agente:

- **separação de poderes** — quem propõe não calibra. O diretor escreve
  propostas *sem* o bloco de critérios; um revisor adversarial em contexto limpo
  escreve os critérios com mandato de máxima severidade; o diretor só pode
  aceitar ou retirar, nunca reinterpretar;
- **pré-registro** — os critérios viram JSON legível por máquina *antes* de
  qualquer execução;
- **veredito mecânico** — emitido só por `codigo/pesquisa-veredito.js` e
  **inapelável**; tentar anulá-lo escala automaticamente ao dono do projeto;
- **faixas limpas** — dados tocados em exploração ficam contaminados; a
  confirmação roda em faixa nunca tocada;
- **distribuição nula obrigatória** — nada é promovido sem superar o percentil
  99 de ≥ 2 modelos nulos (Cramér e paridade).

Ver `pesquisa/constituicao.md` (regras invioláveis) e `pesquisa/protocolo.md`
(o ciclo e a coordenação entre os agentes).

## Estado atual

| item | valor |
|---|---|
| Confirmações concluídas | **1** (P-004) |
| Veredito de P-004 | **REFUTADO** (10 de 13 regras passaram) |
| Hipótese H4 | **aberta** — o refutado foi a proposta, não a hipótese |
| Linhas arquivadas (Artigo 6.3) | 2 — resíduo absoluto (P-001/P-002); erro de contagem (P-003/P-004) |
| Ciclos sem ganho consecutivos | 4 de 5 (gatilho de escalada obrigatória) |
| Orçamento | **esgotado** (10/10 ciclos na semana) — loop pausado |

### O resultado que mais importa até agora

P-004 pré-registrou que a oscilação `O(p) = restante(p)·ln(p) − e^{−γ}` é
carregada pelo erro de contagem `E* = (π(p) − li(p))·ln(p)/√p`, e não por
lacunas locais. Na faixa limpa `10^6..10^7`, fora da amostra, a separação
apareceu forte — `R²` de **0,965/0,967** para o erro de contagem contra
**0,00044/0,00015** para lacunas.

**E mesmo assim foi REFUTADO.** As réplicas nulas mataram: a vantagem preditiva
real (0,381) ficou no percentil 65,3 contra nulas de Cramér e **45,9 contra
nulas de paridade — abaixo da mediana**. Sequências pseudo-primas de mesma
densidade produzem a mesma vantagem, porque a relação decorre de uma
quase-identidade analítica (`ln ∏(1−1/q) = −Σ1/q − …`, ligada por somação
parcial à função de contagem) que vale para *qualquer* sequência.

A lição, que vale mais que a hipótese: **nenhuma estatística testada até hoje
neste lab distingue primos de sequências aleatórias de mesma densidade.**
Qualquer linha futura só vale o esforço se tiver poder discriminante contra as
nulas *por construção*.

## Estrutura

```
codigo/            8 scripts permanentes (exportar, analisar, ciclo,
                   segunda-ordem, nulos, oráculo, confirmar, veredito)
pesquisa/
  constituicao.md  regras invioláveis (só o dono edita — protegido em .claude/settings.json)
  orcamento.md     limites de ciclo/computação (só o dono edita)
  protocolo.md     o ciclo e a coordenação dos dois agentes
  estado.md        checkpoint + seção "Tarefa delegada" (canal entre diretor e executor)
  diario.md        registro cronológico de cada ciclo
  hipoteses.md     H0–H4 e seus status
  avancos.md       só o que resistiu a verificação
  direcoes.md      backlog, acompanhamento e levantamentos bibliográficos (L-001..L-004)
  propostas/       P-001..P-004 + fila.md (pendentes / concluídas / retiradas, com motivos)
  lab/             briefings/, notas/, scratch/
  dados/           métricas de confirmação, nulas e oráculo (evidência dos vereditos)
  relatorios/      saídas legíveis dos scripts
  vereditos/       vereditos mecânicos emitidos
```

Os scripts leem o `lib/pesquisa.js` da raiz do projeto e gravam em
`pesquisa/dados/` **deste lab** — o laboratório é autocontido, conforme a
diretriz mestra de `obsidian/labs/README.md`.

Sequências brutas (`pesquisa/dados/sequencia-*.json`, ~52 MB) estão no
`.gitignore` local: são regeneráveis por `npm run research:export`. As métricas
pequenas **não** são ignoradas — são a trilha de auditoria dos vereditos.

## Comandos

```bash
npm run research:export -- 1000000     # gera a sequência
npm run research:analyze -- <arquivo>  # resumo estatístico
npm run research:nulos -- <limite> <replicas> <seed>
npm run research:oraculo -- <limite>   # erro de float exato (Artigo 4)
npm run research:veredito -- <proposta.md> <metricas.json>
```

## Como retomar

O loop está pausado por orçamento. Para religar, edite
`pesquisa/orcamento.md` (arquivo que os agentes não podem alterar) e renove os
ciclos da semana. Há três decisões registradas para o dono do projeto no fim de
`pesquisa/estado.md`, incluindo a convenção de contagem de "ciclo sem ganho" —
adotei a leitura conservadora de propósito, porque ela leva o loop mais cedo à
supervisão humana.

## Nota de migração (26 jul 2026)

Este lab nasceu por engano em `C:\projects\javascript\primos`, um clone parcial
do projeto fora do repositório real, e foi migrado para cá com a árvore de
pesquisa intacta. Verificação da migração: o veredito de P-004 foi reproduzido
bit a bit a partir do novo local (REFUTADO, mesmas 13 regras, mesmos valores).

Ajustes feitos na migração: os `require` dos scripts passaram de `../lib/…` para
`../../../../lib/pesquisa`; o `lib/` do projeto real é superset estrito do que o
clone usava (`iterarPrimosSegmentados`, `media`, `desvioPadrao`,
`correlacaoPearson` a mais), então nada de biblioteca foi trazido junto.
