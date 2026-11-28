---
id: AUD-MIG-2026-08-05-002
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Auditoria de fidelidade — linhagem `crivo_tensorial_bridge` → `validada`

Segunda auditoria do piloto. A primeira
([[research/migracao/auditorias/ctb-preparada-2026-08-05.md]]) registrou a preparação e
identificou o travamento do protocolo. Este documento certifica **fidelidade** e sustenta a
transição das 5 entidades de `preparada` para `validada`.

## 1. O que mudou na norma antes desta auditoria

`OP-005` foi aceita pelo dono e resolvida em
[[research/governanca/FLUXO.md]] §11 (antes `protocolos/migracao-entidade.md`, commit 348f3182). O protocolo passou a separar
**fidelidade** de **autoridade**:

- `validada` responde *"esta cópia é fiel ao original?"* — mecânica, decidível por digest;
- `migrada` responde *"esta cópia pode ser a fonte autoritativa?"* — exige classificação
  canônica atribuída por revisor.

Esta auditoria cobre exclusivamente a primeira pergunta.

## 2. Verificações

| verificação | método | resultado |
|---|---|---|
| corpo idêntico ao original | `dest.endsWith(orig)` em UTF-8 | **5/5** |
| digest da origem | SHA-256 recomputado contra o registrado em `propriedade.md` | **5/5 conferem** |
| transcrição fiel | bloco de proveniência confere com o status declarado no original | **5/5** |
| IDs históricos preservados | `N-001` e `CTB-P-001` mantêm o ID local; os 3 sem ID receberam namespace `CTB-` | **nenhum renumerado** |
| relações resolvidas | busca por Wikilinks e block IDs nos 5 originais | **nenhum existe** — nada a resolver |
| reescrita | comparação byte a byte acima | **nenhum documento reescrito** |
| dual-write | nenhuma escrita em `obsidian/` durante o piloto | **conforme** |

O validador da camada reforça: a partir de `preparada`, deriva de hash é **erro bloqueante**,
não aviso. As 5 entidades passam no `research:preflight` com a checagem estrita ativa.

## 3. O que esta auditoria NÃO certifica

Explicitamente fora de escopo, e a distinção é o ponto da norma nova:

- **não** atribui `tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade` nem
  `modo_sustentacao`;
- **não** julga se as conclusões dos documentos se sustentam;
- **não** move claim algum. `SRC-BRAIN-REGISTRY` continua em fase `legado`;
- **não** transfere autoridade. `obsidian/` segue autoritativo para as 5 entidades.

Leitura parcial foi suficiente aqui porque a pergunta é de fidelidade, não de mérito: a
comparação é entre dois arquivos, não entre uma afirmação e o mundo.

## 4. Transição registrada

As 5 entidades passam de `preparada` para `validada` em
[[research/migracao/propriedade.md]], numa única alteração, em 2026-08-05.

| entidade | destino |
|---|---|
| `CTB-ANALISE-CUN` | `research/linhagens/ctb/CTB-analise-asintotica-cun.md` |
| `CTB-RELATORIO-C035` | `research/linhagens/ctb/CTB-relatorio-r3-c035.md` |
| `CTB-VERIFICACAO-CUN` | `research/linhagens/ctb/CTB-verificacao-cun-assintotica.md` |
| `CTB-N-001` | `research/linhagens/ctb/CTB-N-001.md` |
| `CTB-P-001` | `research/linhagens/ctb/CTB-P-001.md` |

## 5. Bloqueios conhecidos para `migrada`

Nenhuma das 5 pode avançar sem classificação por revisor. Duas têm impedimento além disso:

- **`CTB-RELATORIO-C035`** sustenta o claim `C-035`, cuja inserção indevida no registro
  originou o piso de rigor R3. O documento migra; o claim **não**. Classificá-lo como se
  carregasse o claim repetiria o erro que ele próprio documenta;
- **`CTB-P-001`** está em revisão adversarial **aberta** desde 2026-08-03. Não há estado
  epistemológico honesto a atribuir enquanto o parecer não sai: o estado é "em disputa".

## 6. Rollback

Continua completo. Reverter é apagar `research/linhagens/ctb/`, remover as 5 linhas de
`propriedade.md` e as duas auditorias. Nada em `obsidian/` foi tocado em nenhuma das fases.
