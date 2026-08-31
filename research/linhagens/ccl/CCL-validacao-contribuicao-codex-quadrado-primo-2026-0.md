---
id: CCL-validacao-contribuicao-codex-quadrado-primo-2026-0
tipo_documento: estudo.registro_execucao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/validacao_contribuicao_codex_quadrado_primo_2026-05-09.md`
> - **digest da origem:** `26c113d7237f2ffe…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_contribuicao_codex_quadrado_primo.py

---
# Validacao da Contribuicao Tecnica — Quadrado e Primo

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/validar_contribuicao_codex_quadrado_primo.py`

## Protocolo

- Limite: `2000000`.
- Corte de estabilidade: `24000`.
- Janela: `250000`.

## Fundo squarefree

| universo | elegiveis | squarefree | densidade medida | densidade esperada | erro abs |
|---|---:|---:|---:|---:|---:|
| todos | 1976000 | 1201285 | 0.607937753 | 0.607927102 | 0.000010651 |
| U30 | 526934 | 500537 | 0.949904542 | 0.949886097 | 0.000018445 |
| U210 | 451657 | 437963 | 0.969680532 | 0.969675390 | 0.000005142 |
| U2310 | 410598 | 401464 | 0.977754397 | 0.977756019 | 0.000001621 |

## Estabilidade dos dominios intrinsecos

| dominio | celulas | TV pre primo vs squarefree | TV media pos | TV max pos | razao pre/pos |
|---|---:|---:|---:|---:|---:|
| `Q30` | 2 | 0.001370 | 0.001012 | 0.002205 | 1.35 |
| `Q210` | 6 | 0.002722 | 0.002675 | 0.005225 | 1.02 |
| `Q2310` | 30 | 0.011850 | 0.008272 | 0.010315 | 1.43 |
| `U210` | 48 | 0.021200 | 0.010098 | 0.011169 | 2.10 |

## Resultado

A densidade squarefree medida acompanha `6/pi^2` e suas versoes condicionadas por rodas primoriais.
A faixa pre-24000 segue mais instavel que as janelas posteriores nos dominios testados.
Esta validacao sustenta a tese de que `pi^2/6` atua como normalizador do fundo squarefree, nao como seletor direto de primos.
