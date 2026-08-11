---
id: AUD-MIG-2026-08-05-004
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Auditoria de fidelidade — linhagem `mertens_oscilacao_segunda_ordem` → `validada`

Terceira linhagem, executada por [[research/ferramentas/preparar-linhagem.js]]. Certifica
**fidelidade** e sustenta a transição de 7 entidades para `validada`.

## 1. Escopo

36 documentos na linhagem; migram **7** (131 KB). Ficam 5 em `talvez` e 24 em `nao` —
andaime do loop, relatórios de ciclo com leitura genérica e relatórios de oráculo, que são
checagem de integridade numérica, não achado.

| entidade | `tipo_documento` |
|---|---|
| `MER-N-001`, `MER-N-002` | `sintese.nota_tecnica` |
| `MER-P-001` … `MER-P-004` | `investigacao.proposta` |
| `MER-veredito-p-004-…` | `avaliacao.veredito` |

## 2. Verificações

| verificação | resultado |
|---|--:|
| corpo idêntico ao original | **7/7** |
| digest da origem conferido | **7/7** |
| IDs históricos preservados sob namespace `MER-` | **nenhum renumerado** |
| campo epistemológico atribuído | **nenhum** |
| escrita em `obsidian/` | **nenhuma** |

## 3. O que a transcrição revelou

6 dos 7 declaram estado, e juntos contam a história inteira da linhagem:

- `MER-P-001`: *"Status: RETIRADA (2026-07-20) — devolvida pelo revisor adversarial (T-002)"*
- `MER-P-002`: *"Status: RETIRADA em 2026-07-20"*
- `MER-P-003`: *"Status: **RETIRADA** em 2026-07-25 (Artigo 1.3 — o revisor adversarial devolveu…)"*
- `MER-P-004`: *"Status: **CONCLUIDA — veredito REFUTADO** (2026-07-26)"*

**Três propostas retiradas e uma refutada.** Esta linhagem é o registro completo de uma
linha de pesquisa que morreu por inteiro — e morreu pelo rito, não por abandono: cada
retirada nomeia o revisor que devolveu e a data, e a última foi a veredito mecânico.

O veredito, que não declara status em linha rotulada, traz no corpo:

> **REFUTADO** — *"qualquer falha relativa >= 0.25 => REFUTADO … Este veredito e
> inapelavel."*

## 4. Defeito de proveniência achado nesta auditoria

O `MER-veredito-p-004` cita seus dois insumos por **caminho absoluto de um layout que não
existe mais**:

```
Proposta: C:\projects\javascript\primos\pesquisa\propostas\P-004-erro-de-contagem-aninhado.md
Metricas: C:\projects\javascript\primos\pesquisa\dados\confirmacao-P004-2026-07-26T01-10-37-041Z.json
```

`C:\projects\javascript\primos` não existe; o projeto está em
`C:\Users\guilh\projects\javascript\primos`, e a estrutura `pesquisa/` na raiz virou
`obsidian/labs/<lab>/pesquisa/`.

**Nada se perdeu:** o JSON de métricas sobrevive, com o mesmo nome, em
`obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/dados/`. Mas o veredito — o
artefato mais autoritativo da linhagem, declarado *inapelável* — aponta para o vazio.

Um veredito cuja evidência não é alcançável pelo caminho que ele próprio declara é
verificável só por quem já sabe onde procurar. Registrado como `OP-006`, tipo `registro`.

Isto **não bloqueia `validada`**: a fase certifica que a cópia é fiel ao original, e ela é —
o caminho quebrado está no original e foi preservado como estava, que é o correto. Bloqueia
`migrada`, porque fonte autoritativa com evidência inalcançável não satisfaz rastreabilidade.

## 5. O que esta auditoria NÃO certifica

Não atribui classificação canônica, não julga se as conclusões se sustentam, não move claim
algum e não transfere autoridade. Em particular, **não reavalia o veredito**: ele é
inapelável por norma e este documento não o toca.

## 6. Nota sobre o valor desta linhagem

O `MER-P-004` é o caso que originou uma lição transferível do projeto. Tinha
R² = 0,9649/0,9666 fora da amostra e MAE dentro do alvo — e morreu porque réplicas
pseudo-primas de mesma densidade produziram a mesma vantagem preditiva: percentil 65,3
contra nulos de Cramér e **45,9** contra nulos de paridade, ambos exigindo ≥99.

É a demonstração mais limpa do corpus de que **ajuste bom não é evidência**. Preservar a
cadeia `P-003` → `P-004` → veredito é o principal ganho de migrar esta linhagem.

## 7. Transição e rollback

As 7 passam de `preparada` para `validada` numa única alteração, em 2026-08-05. Rollback
completo: apagar `research/linhagens/mer/`, remover as 7 linhas de `propriedade.md` e este
arquivo.
