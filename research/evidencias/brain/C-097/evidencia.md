---
id: EVD-A-BRAIN-C-097
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-21
alvo: "[[research/evidencias/brain/C-097/evidencia.md#^A-BRAIN-C-097]]"
tipo_enunciado: equivalencia
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - evidencia_computacional
legado_id: C-097
legado_status: CONFIRMED
legado_claim_sha256: 07a47bf5397a9b0907e3ba6745a956aa667c9caf23454591fdf538c2c42e2aa4
legado_evidencia_sha256: fb4e42560506bae5213887bfbbd22c856bd48fafb24c3463251c5b6f2565a6c4
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY.md]]'
---

# Dossiê preparado — C-097

> [!afirmacao] A-BRAIN-C-097 — tese_argumentativa
> Equivalência algébrica 𝒫_k ≡ f(A, A²,…, Aᵏ)
> Evidência: [[research/evidencias/brain/C-097/evidencia.md]]
^A-BRAIN-C-097

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 30/mai

## Evidência registrada no legado

`TEOREMA_COMPLETUDE.md` §6 (Teorema 2, Equivalência com A²) e §7 (Teorema 3, Hierarquia de Completude)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY.md]]. SHA-256 do arquivo: `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`.

## Divisão de 2026-08-21 — a barreira espectral saiu para C-112

O enunciado legado empacotava dois enunciados sob um `+`: esta equivalência e a barreira
espectral para SRGs cospectrais. `RC-C-097` achado 1 (`bloqueante`) media que um único status
não decide dois enunciados. O passo 1 do menor conserto foi executado — verificar em §6/§8 se
a barreira é corolário ou resultado próprio — e deu **resultado próprio**, por três medições
no `TEOREMA_COMPLETUDE.md`:

1. está rotulada **Teorema 4**, num documento que reserva "Corolário" para a §5 (Corolários 1,
   2 e 3): o autor distingue os dois e escolheu teorema;
2. a prova acrescenta um ingrediente que a equivalência não contém — o fechamento em dimensão
   3 da álgebra `span{I, A, J−I−A}` do SRG;
3. carrega hipótese própria e mais estreita (SRGs cospectrais de mesmos parâmetros).

Logo o passo 2 se aplicou: `C-097` fica com a equivalência (`equivalencia`), e a barreira
recebeu ID novo, **`C-112`** (`no_go`), com `depende_de: C-097`.

**Consequências declaradas, e o que não foi feito:**

- `tipo_enunciado` deixou de ser `tese_argumentativa`. O achado 3 (`menor`) do parecer
  registra que essa classificação era paliativo — o único tipo que acomodava dois enunciados;
- `rigor` **não** foi mexido e continua `R2`. O achado 2 (`maior`) pede que cada metade receba
  o rigor que a sua própria evidência sustenta, e atribuir rigor é do revisor-integrador na
  migração, não deste ato;
- **`C-112` ainda não tem dossiê preparado.** `migrar.js prepare-claim` aborta com `ENOENT`
  desde a renomeação de `obsidian/` para `legacy/` — registrado em `OP-317`. Preparar o dossiê
  à mão seria fabricar artefato de migração, e não foi feito;
- `algebraic_hierarchy.py`, citado pela evidência legada desde maio, **não existe neste
  repositório** (`AUD-REGISTRY-79` §3; reconferido em 21/ago). Saiu da célula por isso, e o
  que sustenta a equivalência são as seções do `TEOREMA_COMPLETUDE.md`.
