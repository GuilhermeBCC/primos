---
id: AUD-FIDELIDADE-CES
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-021
prefixo: CES
ator: agente-2
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Auditoria de fidelidade — linhagem CES (T-021)

Preparação da linhagem `curvas_elipticas_schoof` para a fase `preparada`. **Ato 1 de 2**:
os documentos estão na `outbox/`, não na superfície canônica. Quem integra é o
`revisor-integrador`, com `preparar-linhagem.js aplicar`, e é ele quem reverifica a
procedência contra o legado antes de mover.

Comando executado:

```
node research/ferramentas/preparar-linhagem.js --prefixo CES \
  --lista research/migracao/inventario-bruto/labs-curvas-schoof.jsonl \
  --destino research/tarefas/T-021/outbox/linhagens --ator agente-2
```

## 1. Escopo

O inventário `labs-curvas-schoof.jsonl` classifica **74** arquivos do lab: 13 `migrar=sim`,
2 `migrar=talvez`, 59 `migrar=nao`. Foram preparados os **13** marcados `sim`.

Os 2 `talvez` **não** foram preparados — dependem de decisão do dono, e a ferramenta filtra
por `migrar === "sim"`, então a exclusão é da ferramenta, não da minha mão:

- `obsidian/labs/curvas_elipticas_schoof/RESUMO.md` (`operacao.estado`);
- `obsidian/labs/curvas_elipticas_schoof/hipoteses/termo_archimedeano_gaussiano_logwindow_12528a1_beta.md` (`formal.derivacao`).

Ausência verificada por varredura: nenhum documento na `outbox/` declara qualquer um dos
dois como origem legada.

## 2. Conferência arquivo a arquivo

Verificação **independente da ferramenta** — o script de auditoria releu origem e destino do
disco e refez os digests, em vez de confiar na asserção interna do `preparar-linhagem.js`.

| destino (outbox) | origem legada (sob `obsidian/labs/curvas_elipticas_schoof/`) | digest SHA-256 da origem | bytes | IDs no corpo |
|---|---|---|--:|--:|
| `CES-compilado-descobertas` | `COMPILADO_DESCOBERTAS.md` | `642c80fedc9b7af5…` | 19144 | 0 |
| `CES-motor-sea-cm-kernel` | `MOTOR_SEA_CM_KERNEL.md` | `4bbeb474393d742d…` | 22219 | 0 |
| `CES-r3-review` | `R3_REVIEW.md` | `47ccf9ec23eb8a44…` | 6388 | 0 |
| `CES-relatorio-final-ecdlp-patterns` | `RELATORIO_FINAL_ECDLP_PATTERNS.md` | `6f7e2c27b47d8e39…` | 5693 | 0 |
| `CES-resultados` | `RESULTADOS.md` | `faeb7f914b21deb8…` | 2736 | 0 |
| `CES-sintese-e-proximos-passos` | `SINTESE_E_PROXIMOS_PASSOS.md` | `84c2fd9e2e2cd0a4…` | 4873 | 0 |
| `CES-N-001` | `pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md` | `6abde44233783821…` | 25179 | 12 |
| `CES-auditoria-m2-ec-2026-05-19` | `resultados/auditoria_m2_ec_2026-05-19.md` | `9d129774652b1965…` | 4324 | 3 |
| `CES-resultados-curve-profiles-2026-05-18` | `resultados/resultados_curve_profiles_2026-05-18.md` | `fb036cd1fad64ed0…` | 6167 | 0 |
| `CES-resultados-np-cm-transition-2026-05-15` | `resultados/resultados_np_cm_transition_2026-05-15.md` | `e8a5dc0dbd87ec59…` | 4341 | 0 |
| `CES-resultados-schoof-256bit-secp256k1-2026-05-22` | `resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md` | `b1fb90bd17cffc5b…` | 3741 | 1 |
| `CES-secp256k1-flint-256bit` | `resultados/secp256k1_flint_256bit.md` | `b36e93cd4f048482…` | 3239 | 0 |
| `CES-verify-r09-wall-resultado` | `verify_r09_wall_resultado.md` | `62a1e2b203458f32…` | 3269 | 5 |

## 3. Critérios de aceitação

| # | critério | método | resultado |
|--:|---|---|---|
| 1 | corpo verbatim (`dest.endsWith(orig)`) | releitura de origem e destino, comparação de sufixo byte a byte | **13/13** |
| 2 | digest SHA-256 da origem registrado e conferido | digest declarado no cabeçalho do preparado vs. `sha256` da origem recalculado agora | **13/13** |
| 3 | nenhum ID histórico renumerado | conjunto de `C-/R-/B-/N-/P-/OP-/PP-/exp-NNN` extraído de origem e destino, comparado ordenado | **13/13 idênticos** (21 ocorrências em 4 documentos) |
| 4 | nenhum campo epistemológico no front matter | chaves do front matter contra a allowlist `id, tipo_documento, estado_documental, autoria, criado_em, atualizado_em` | **13/13, zero campo extra** |
| 5 | nenhuma escrita em `obsidian/` | as 15 origens (13 `sim` + 2 `talvez`) conferidas contra as cópias congeladas em `bundle/arquivos/`; `git status` | **15/15 idênticas, `obsidian/` sem nenhuma alteração** |
| 6 | escrita restrita à `outbox/` | destinos conferidos contra a allowlist de `bundle/outbox/MANIFESTO.md` | **13/13 na allowlist** |

Superfície canônica conferida como **não tocada**: `research/linhagens/ces/` não existe, e
`research/migracao/propriedade.md` não contém nenhuma linha `CES-`.

`2 com declaracao de estado transcrita` — apenas 2 dos 13 originais trazem linha de `status`
ou `nível de rigor` reconhecível pelos padrões da ferramenta. Isso é **transcrição**, não
atribuição: os outros 11 saem com *"o original declara: nada sobre status ou rigor"*, e
nenhum recebeu classificação de mérito minha. A classificação canônica é do revisor, e a
decisão da fase `migrada` é do dono.

## 4. Conflito registrado — a auditoria não foi para `research/migracao/auditorias/`

As instruções de T-021 pedem *"auditoria registrada em `research/migracao/auditorias/`"*, e
esse caminho está **fora da minha outbox**. Nenhum papel do fluxo escreve fora da própria
outbox (é a mesma restrição que `OP-017` comprou, e a razão pela qual a ferramenta tem dois
atos). Cumprir a letra do critério exigiria violar o limite que o critério ao lado — *"nenhuma
escrita fora da outbox"* — impõe.

Escolha, e ela é declarada em vez de silenciosa: a auditoria fica em
`research/tarefas/T-021/outbox/auditoria-fidelidade-ces.md`, que está na allowlist do bundle.
**Movê-la para `research/migracao/auditorias/` é ato do `revisor-integrador`**, no mesmo
segundo ato em que ele aplica a linhagem — não meu.

O mesmo conflito já havia sido registrado por `agente-1` ao congelar o bundle (evento 000004).
Esta é a segunda vez que ele aparece na mesma tarefa, o que sugere defeito no gerador de
tarefas de migração, não na execução.

## 5. O que esta auditoria não afirma

- **não afirma que o conteúdo científico está correto.** A preparação transcreve; mérito é do
  `revisor-critico`;
- **não promove nem rebaixa claim algum.** O corpo cita `C-106`, `C-108`, `R-09`, `R-10` e
  outros exatamente como o legado os cita, e a citação não é endosso;
- **não avança para `validada` nem para `migrada`.** O legado continua autoritativo até a fase
  `migrada`, e a fase `preparada` só existe na `outbox/` até a integração.

## 6. Próximo ato — `revisor-integrador`, ator distinto de `agente-2`

```
node research/ferramentas/preparar-linhagem.js aplicar \
  --outbox research/tarefas/T-021/outbox --ator <ele>
```

A reverificação de procedência é dele: cada preparado declara origem e digest, e a integração
para se o legado tiver mudado depois desta preparação.
