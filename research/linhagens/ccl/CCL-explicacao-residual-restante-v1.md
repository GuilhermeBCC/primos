---
id: CCL-explicacao-residual-restante-v1
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/explicacao_residual_restante_v1.md`
> - **digest da origem:** `3e27031e97b632e2…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_sintese_explicacao_residual_restante.py

---
# Explicacao Candidata para o Residual Restante

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e relacionando resultados ja existentes no projeto.  
> Versao: `v1`  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/validar_sintese_explicacao_residual_restante.py
```

Relatorio gerado:

```text
../../resultados/sintese_explicacao_residual_restante_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_sintese_explicacao_residual_restante.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

Depois de descontar:

```text
1. fundo squarefree;
2. resposta quadratica p2 prevista;
3. densidade local de primos;
```

ainda sobra um residual instavel.

A pergunta desta sintese e:

```text
quais pesquisas do projeto ja apontam para uma explicacao desse residual restante?
```

---

## Fontes relacionadas

| frente | contribuicao para o residual |
|---|---|
| `relacao_quadrado_primo/P9-Deep` | gaps pequenos alteram a densidade squarefree por restricoes modulares |
| `relacao_quadrado_primo/P14` | bacias CRT mostram fragilidade, cobertura e squarefree como geometria local |
| `contadores_primoriais/C10` | hiperplanos/ponteiros explicam fertilidade por giro |
| `contadores_primoriais/C11` | hiperplanos parciais explicam parte relevante antes da cascata completa |
| `ponte_mat_cs/roda_vs_correlacao` | roda explica grande parte; correlacoes extras explicam o resto |
| `ponte_mat_cs/fase1_decomposicao` | crivo progressivo deixa assinatura persistente e autocorrelacao negativa |

---

## Evidencia validada

| metrica | valor | leitura |
|---|---:|---|
| cos condicionado `Q2310` por densidade | 0.107385 | densidade local e insuficiente |
| cos condicionado `Q30030` por densidade | 0.127403 | lupa amplia, mas nao estabiliza |
| erro medio P9 gap-squarefree | 0.006300 | gaps explicam contaminacao squarefree |
| C10 corr `load` vs primos/giro | -0.661635 | ponteiros explicam fertilidade local |
| C10 ganho com `load+collision+gap_anterior` | 12.89% | gaps dependem de geometria local |
| C11 giros exatos com `Q=223` | 59.92% | assinatura parcial captura muita estrutura |
| C11 melhoria `dead` com `Q=223` | 6.62% | hiperplanos parciais sao explicador util |
| correlacoes extras alem da roda | 24.30% | residual nao vem so da roda |
| limite `R_crivo` | -0.034000 | crivo progressivo deixa assinatura persistente |

---

## Sintese

O residual restante nao parece ser uma unica assinatura simples dos primos.

A leitura mais coerente com as frentes relacionadas e:

```text
residual_restante =
  efeito de gaps locais
  + assinatura parcial de hiperplanos do crivo
  + carries/acoplamento entre niveis primoriais
  + correlacao residual da roda/crivo progressivo.
```

Essa formulacao explica por que:

1. a densidade local melhora pouco;
2. `Q30030` amplia a microestrutura mas nao estabiliza;
3. `Q2310` permanece melhor como dominio-base;
4. gaps locais devem ser melhor condicionador que densidade bruta;
5. usar a cascata completa resolveria o residual, mas viraria o proprio crivo.

---

## Explicador 1: gaps locais

A frente `P9-Deep` mostrou que gaps entre primos alteram a densidade squarefree dos intermediarios.

O erro medio da previsao teorica por gap foi:

```text
0.0063
```

Isso e forte porque o residual atual nasceu justamente da diferenca entre:

```text
primos;
squarefree compostos;
nao-squarefree.
```

Se gaps mudam a contaminacao quadratica, entao o residual corrigido precisa ser condicionado por:

```text
gap anterior;
gap posterior;
gap medio local;
densidade de pares proximos.
```

Conclusao:

```text
gap local e o proximo condicionador mais promissor.
```

---

## Explicador 2: hiperplanos parciais

A frente `contadores_primoriais` mostrou que a divisibilidade por cada primo `q` vira hiperplano modular.

No C10:

```text
Pearson(load, primos/giro) = -0.661635
```

No C11, usando apenas hiperplanos parciais ate `Q=223`:

```text
giros exatos = 59.92%
melhoria dead = 6.62%
```

Isso e uma pista importante: o residual restante pode ser a parte que ainda nao foi explicada pela resposta `p2`, mas ja e visivel em hiperplanos de divisibilidade simples `q`.

Conclusao:

```text
o residual restante deve ser medido contra assinatura parcial de hiperplanos,
nao apenas contra densidade de primos.
```

---

## Explicador 3: carries/acoplamento entre niveis

A frente de contadores tambem registrou que carries entre niveis propagam informacao.

O ponto relevante para os dominios:

```text
sem carry, niveis seriam quase independentes;
com carry, a informacao atravessa fronteiras da roda.
```

Isso ajuda a explicar por que `Q30030` amplia o residual mas nao estabiliza. Ao refinar o modulo, ele tambem expoe mais acoplamentos de fronteira.

Conclusao:

```text
o residual pode depender de transicoes entre classes,
nao apenas da classe Q_M isolada.
```

---

## Explicador 4: correlacao extra da roda/crivo

A frente `ponte_mat_cs` separou:

```text
roda primorial;
correlacoes extras;
crivo progressivo.
```

Resultado:

```text
correlacoes extras alem da roda = 24.3%
R_crivo -> -0.034
```

Isso indica que a roda nao explica tudo. Existe uma assinatura persistente do crivo progressivo, isto e, dos primos que entram depois da base.

Conclusao:

```text
o residual restante provavelmente e a parte fina do crivo progressivo,
vista por Q2310/Q30030 apos remover o fundo p2.
```

---

## Ranking dos proximos testes

| prioridade | teste | razao |
|---:|---|---|
| 1 | condicionar por gaps locais | P9 mostrou relacao direta gap-squarefree |
| 2 | adicionar assinatura parcial de hiperplanos `Q=53,101,223` | C11 mostrou explicacao parcial forte sem crivo completo |
| 3 | medir transicoes/carries entre classes `Q2310` | residual pode viver em transicoes, nao em classes isoladas |
| 4 | comparar contra `R_crivo` local | ponte_mat_cs mostra assinatura persistente do crivo progressivo |

---

## Hipotese de trabalho

A explicacao mais forte agora e:

```text
O residual restante nao e uma assinatura pura de classe Q_M.
Ele e uma assinatura dinamica de fronteira:
  gaps locais + hiperplanos parciais + carries entre niveis.
```

Isso muda a busca:

```text
de "qual classe Q_M e especial?"
para "qual estado local do crivo faz a classe Q_M desviar?"
```

---

## Proxima validacao

Criar uma validacao com as features:

```text
gap_anterior;
gap_posterior;
gap_medio_subbloco;
pares_proximos;
load_Q;
dead_Q;
collision_Q;
carry_Q2310;
```

e medir se elas explicam o residual corrigido melhor que:

```text
densidade local de primos.
```

---

## Conclusao

As pesquisas relacionadas indicam que o residual restante deve ser explicado por geometria local do crivo, nao por densidade escalar.

O melhor caminho e testar:

```text
residual_corrigido_p2
  condicionado por gap local
  e por hiperplanos parciais.
```

Se esse teste melhorar o alinhamento, teremos a primeira explicacao concreta do residual restante sem recorrer ao `SPF` completo nem clonar o crivo.
