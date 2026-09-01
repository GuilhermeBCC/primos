---
id: OP-202
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: RC-T-049 (parecer bloqueante de agente-2 sobre RES-T-049)
papel_alvo: curador
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-049/bundle/arquivos/legacy/brain/REGISTRY.md@6b62cde389b4
atualizado_em: 2026-08-31
---

# OP-202 — a convencao da coluna Evidencia do REGISTRY nunca foi escrita: nas quatro linhas nao-aprovadas (C-004, C-012, C-034, C-046) ela carrega a evidencia do status e nao suporte ao claim, e nas aprovadas carrega suporte

## Oportunidade

A coluna `Evidência` do `REGISTRY.md` é usada com dois sentidos opostos e a convenção não está escrita em lugar nenhum: nas linhas aprovadas (`✅`) ela carrega suporte ao texto da coluna `Claim`; nas linhas não-aprovadas (`❌`, `⚠️`) ela carrega a evidência **do status** — o que justifica a marca.

## Por que vale

Medido sobre o `REGISTRY.md` congelado no bundle de `T-049`, cabeçalho `REGISTRY.md:96-97` (`| ID | Claim | Status | Evidência | Data |`). As quatro linhas com status `❌` do arquivo:

| linha | id | status | célula `Evidência`, verbatim |
|--:|---|:--:|---|
| 92 | `C-004` | `❌ R-04` | `Red team: β=1.38, depois k log k` |
| 100 | `C-012` | `❌ R-09` | `3 somas comparadas em C++ (10⁸); variância trivial O(X/ln X), não sinal GRH` |
| 153 | `C-034` | `❌ R-08` | `Drift ln(x) + confirmation bias` |
| 168 | `C-046` | `❌ R-03` | `π-li dominado por zeros` |

Nas quatro, a célula é a razão da retratação, não suporte ao claim. Nas linhas `✅` do mesmo bloco (`C-010`, `C-011`, `C-015`, `C-016`, `C-017`, `C-018`) ela é suporte: contagens, nomes de programa, número de testes.

O que se perde ao não fazer: **todo leitor futuro do REGISTRY escolhe a leitura sozinho, e a escolha muda o veredito.** Foi o que aconteceu com a linha 101 (`C-013`, status `⚠️`, célula `Drift residual é logarítmico`): `OP-057` e `T-049` a leram como *citação de suporte que se autoinvalida*; sob a convenção que as quatro linhas `❌` praticam, ela é apenas *o motivo do `⚠️`*, e a linha é coerente. Três tarefas já passaram por essa linha sem que ninguém medisse a convenção da coluna.

## Custo estimado

Baixo. É leitura do arquivo que já está no repositório mais uma linha de convenção escrita onde ela possa ser encontrada. O que a torna cara: decidir a convenção é ato de curadoria sobre o acervo legado, e `obsidian/` não é escrivível pelo fluxo de pesquisa — a convenção tem de ser registrada do lado de `research/` (taxonomia ou mapeamento de legado) e não no próprio REGISTRY.

## Critério de morte

Classificar as células `Evidência` de **todas** as linhas do `REGISTRY.md` por status. Se as linhas não-aprovadas usarem a coluna com o mesmo sentido das aprovadas — suporte ao claim — a ambiguidade não existe e esta oportunidade morre. Se a separação `✅` = suporte × `❌`/`⚠️` = razão do status se mantiver, a convenção é real e não escrita, e o defeito é real.

## Busca de duplicata

Buscado por `Evidência`, `coluna`, `convencao` e `REGISTRY` nas peças de research congeladas no bundle de `T-049` (`OP-033`, `OP-136`, `OP-156`, `RC-T-045`): zero acertos. `OP-033` e `OP-057` operam **dentro** da leitura "suporte ao claim" sem a questionar; `OP-136` e `OP-156` medem a retratação de `C-013` afirmada e não registrada, que é o eixo do ledger, não o da coluna. Nenhuma duplicata.

## Decisão

**Encerrada em 2026-08-31.** Consertado: adicionada secao 7 a research/migracao/MAPEAMENTO-LEGADO.md documentando a convencao (nunca escrita antes) da coluna Evidencia do REGISTRY.md legado -- suporte ao claim nas linhas aprovadas, razao do status nas linhas nao-aprovadas -- com os quatro verbatim das linhas C-004/C-012/C-034/C-046 e o alerta sobre a leitura invertida ja ocorrida na linha C-013. Historico registrado.
