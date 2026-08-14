---
id: AUD-MIG-2026-08-11-006
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Auditoria — lotes 2 e 3 de claims, e fechamento da espinha elegível

Encerra a preparação dos claims migráveis. **70 de 79** preparados; 9 fora, cada um por
motivo nomeado.

## 1. Rito aplicado

Os três lotes seguiram o mesmo desenho: o arquiteto classifica sob autorização do dono, e um
**revisor-crítico independente** ataca a classificação, instruído a refutar e não a
concordar. Quem classifica não valida a própria classificação.

| lote | claims | mantidos | corrigidos | bloqueados |
|---:|---:|---:|---:|---:|
| 1 | 24 | 20 | 3 | 1 |
| 2 | 24 | 20 | 4 | 0 |
| 3 | 24 | 22 | 1 | 1 |
| **total** | **72** | **62** | **8** | **2** |

**As 8 correções foram todas contra o classificador.** Nenhuma foi o revisor concordando com
algo que o classificador já tinha certo.

## 2. O que as correções ensinaram

- **lote 1** — o classificador inflou rigor **contradizendo a régua que ele mesmo declarou**
  (R3 para "664K primos, 0 falhas" em configuração única). Lição: a régua vale contra quem a
  escreveu;
- **lote 2** — o revisor foi ao **código-fonte** e derrubou um R3 onde os "dois scripts
  independentes" não validavam a mesma coisa. Lição: contar artefatos não é verificar
  independência;
- **lote 3** — o revisor mostrou que `ground truth` já está embutido no piso **R1** da
  escala (*"teste exploratório com ground truth quando aplicável"*), e não é cláusula que
  salta para R3. Derrubou o argumento de "certeza epistêmica" usado em `C-065`.

O terceiro merece registro porque é o mais sutil: o classificador tentou criar uma exceção
de régua para um resultado exato e auto-conferível (chave de puzzle verificada por
`k·G == Q`). A exceção soava principiada, mas contrariava o texto da norma. **Régua nova não
se inventa no meio da classificação.**

## 3. Os 9 claims fora, e por quê

| claim | motivo | fonte do bloqueio |
|---|---|---|
| `C-012`, `C-013` | alinhar às retratações `R-09`/`R-10` | `pendencias.md` |
| `C-044` | preservar retratação parcial por cláusula | `pendencias.md` |
| `C-083` | separar conjectura de claim confirmado | `pendencias.md` |
| `C-092`–`C-094` | aplicar rebaixamento e escopo aprovados | `pendencias.md` |
| `C-020` | evidência é uma frase; nenhuma classificação válida | `OP-007` |
| `C-043` | evidência citada **refuta** o claim | `OP-010` |

Os sete primeiros já estavam bloqueados antes desta migração. Os dois últimos foram achados
por ela.

## 4. O padrão dominante do corpus

Dos 10 defeitos registrados nesta sessão, **6 são de rastreabilidade** — o elo entre a
afirmação e o artefato que a sustenta:

| defeito | forma da falha |
|---|---|
| `OP-002` | pasta do lab que estabeleceu a retratação não existe |
| `OP-006` | veredito inapelável cita caminho absoluto morto |
| `OP-008` | claim afirma 50,8M primos citando script que varre 10⁷ |
| `OP-010` | claim cita script que conclui o oposto do claim |
| `C-020`, `C-045`, `C-050`, `C-051`, `C-084` | evidência declarada é uma frase, não um artefato |

**Nenhum é erro de matemática.** São todos falhas do vínculo entre afirmação e evidência —
exatamente o que a camada nova endereça exigindo caminho relativo e digest em cada
referência, e o que o legado não tinha como exigir.

A severidade cresce na lista. `OP-002` falha alto: quem segue o caminho não acha nada.
`OP-010` falha em silêncio: quem segue o caminho acha um programa que roda, produz números
coerentes — e nega o claim.

## 5. O que o corpus tem de bom, e vale nomear

Migrar só apontando defeito seria retrato falso. Cinco claims fazem, **antes da norma
existir**, o que a arquitetura nova exige:

- **`C-106`** declara que o teorema é clássico (Deuring; Ireland–Rosen) e que a reivindicação
  é só a verificação computacional;
- **`C-109`** declara **R4** e, no mesmo fôlego, que o resultado é **conhecido** — separando
  rigor de originalidade;
- **`C-090`** declara o próprio tipo (*"verificação numérica, não teorema novo"*) e que as
  frequências foram preditas **a priori**, não ajustadas;
- **`C-091`** declara que a constante é exata **e** que a convergência numérica é lenta,
  mostrando o bracket;
- **`C-105`** registra uma correção de truncagem preservando o valor antigo.

E **`C-101`** declara *"R3 numérico; R4 aguarda truncagem"* — diz o que falta para subir.

## 6. Estado

70 claims em `research/evidencias/brain/C-NNN/evidencia.md`, fase `preparada`, cada um com
`legado_claim_sha256`, `legado_evidencia_sha256` e `legado_registry_sha256`.
`SRC-BRAIN-REGISTRY` continua em `legado` e **autoritativo**.

## 7. O que esta auditoria NÃO faz

Não promove claim, não altera o `REGISTRY`, não transfere autoridade, não reavalia mérito
científico e **não retrata nada** — inclusive `C-043`, cuja retratação é decisão do dono,
não consequência da migração.

A classificação atribuída é proposta em fase `preparada`. Avançar para `validada` exige
decisão do dono sobre cada atribuição.
