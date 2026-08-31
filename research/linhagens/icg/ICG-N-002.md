---
id: ICG-N-002
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-002-hazard-informacional-proximo-primo.md`
> - **digest da origem:** `1f8be012c01665ff…`
> - **o original declara:** *"Nível: R1 exploratório"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: b002_hazard_runner.js

---
# N-002. Hazard informacional para o próximo primo

**Briefing:** `B-002-hazard-informacional-proximo-primo.md`  
**Data:** 2026-08-02  
**Autor da pesquisa:** Guilherme Farias Lima  
**Papel do agente:** execução numérica delegada  
**Nível:** R1 exploratório  
**Faixas contaminadas:** `[10^6,2*10^6]`, `[10^8,10^8+2*10^6]`,
`[10^10,10^10+2*10^6]`

## Hipótese testada

Para `r_y(n)=1` se nenhum primo `p<=y` divide `n`, foram comparadas:

\[
h_K(n)=r_y(n)\min\left(1,\frac{2^{I(y)}}{\ln n}\right)
\]

e

\[
h_B(n)=r_y(n)\min\left(1,\frac{1}{u\omega(u)}\right),
\qquad u=\frac{\ln n}{\ln y}.
\]

A hipótese prévia era que a correção de Buchstab `h_B` melhoraria a calibração
e o log-loss do Cramér crivado de Kim/Mertens `h_K`, inclusive longe do crivo
quase completo.

## Implementação reproduzível

- Runner descartável: `pesquisa/lab/scratch/b002_hazard_runner.js`
- Comando: `node obsidian/labs/informacao_crivo_gaps/pesquisa/lab/scratch/b002_hazard_runner.js`
- Ambiente: Node 25.2.0, Windows 10.0.26200 x64, Intel i5-13420H,
  12 processadores lógicos.
- Runtime: 23,06 s; pico RSS: 638,89 MiB.
- Amostras full-data: 265.776 primos iniciais.
- Red Team: 12.000 pontos por célula, 20 seeds, shuffle do rank verdadeiro entre
  sobreviventes preservando `x mod 30`.

## Ground truth

```text
[VALIDACAO]
hipotese: hazard informacional do proximo primo
arquivo_teorico: B-002-hazard-informacional-proximo-primo.md
arquivo_teste: b002_hazard_runner.js
pi(10^6): esperado=78498 obtido=78498 PASSOU
pi(10^7): esperado=664579 obtido=664579 PASSOU
pi(10^8): esperado=5761455 obtido=5761455 PASSOU
pi(10^9): esperado=50847534 obtido=50847534 PASSOU
omega(3): esperado=0.564382393520 obtido=0.564382393728
erro omega(3): 2.08e-10 PASSOU
status_ground_truth: PASSOU
nivel_rigor: R1
```

## Alcance exato da tabela

Se a tabela contém todos os primos até `y` e `q` é o primeiro primo maior que
`y`, todo sobrevivente menor que `q^2` é primo. O runner verificou que `q^2` é
composto e não tem divisor na tabela.

| `y` | primos | `I(y)` bits | próximo `q` | exato para `n<q²` |
|---:|---:|---:|---:|---:|
| 31 | 11 | 2,709791 | 37 | 1.369 |
| 211 | 47 | 3,273661 | 223 | 49.729 |
| 2.311 | 344 | 3,790194 | 2.333 | 5.442.889 |
| 11.701 | 1.405 | 4,061265 | 11.717 | 137.288.089 |
| 30.047 | 3.249 | 4,199332 | 30.059 | **903.543.481** |

Assim, com a tabela completa até `30.047`, buscar o primeiro sobrevivente é um
procedimento **determinístico exato** abaixo de `903.543.481`. Isto é crivo, não
previsão estatística.

## Resultado no regime probabilístico

`LL` é log-loss médio em bits; `MAE` é erro absoluto médio da mediana prevista.
As células de teto exato foram excluídas desta tabela.

| janela | `y` | `y/sqrt(n)` | LL Poisson | LL `h_K` | LL `h_B` | MAE Poisson | MAE `h_B` | top-1 `h_B` |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `10^6` | 31 | 0,0253 | 4,1633 | **2,1601** | 2,1659 | 8,359 | 7,140 | 45,99% |
| `10^6` | 211 | 0,1723 | 4,1633 | **1,3417** | 1,3421 | 8,359 | 4,618 | 67,76% |
| `10^8` | 31 | 0,0031 | 4,5653 | **2,6436** | 2,6485 | 11,205 | 9,964 | 35,39% |
| `10^8` | 211 | 0,0210 | 4,5653 | **1,9007** | 1,9010 | 11,205 | 8,762 | 52,62% |
| `10^8` | 2.311 | 0,2300 | 4,5653 | 1,0501 | **1,0497** | 11,205 | 4,450 | 75,85% |
| `10^10` | 31 | 0,0003 | 4,9041 | **3,0313** | 3,0356 | 14,379 | 13,437 | 28,23% |
| `10^10` | 211 | 0,0021 | 4,9041 | **2,3383** | 2,3385 | 14,379 | 11,793 | 41,90% |
| `10^10` | 2.311 | 0,0231 | 4,9041 | 1,62811 | **1,62807** | 14,379 | 9,263 | 59,72% |
| `10^10` | 11.701 | 0,1170 | 4,9041 | 1,16525 | **1,16524** | 14,379 | 6,285 | 72,67% |
| `10^10` | 30.047 | 0,3005 | 4,9041 | 0,80937 | **0,80469** | 14,379 | **3,976** | **82,66%** |

Para `10^10` e `y=30.047`, a lista ranqueada cobriu o primo correto em:

- top-1: 82,6647%;
- top-3: 99,4678%;
- top-5: 99,9862%;
- custo médio até o primo real: 1,20965 sobreviventes.

Esse ganho operacional é real, mas vem principalmente de eliminar compostos
com a tabela. Não constitui informação nova sobre os primos.

## Calibração

Nenhuma célula probabilística de `h_B` errou a taxa observada em mais de 10%.
Entretanto, nos cortes pequenos `y=31`, a taxa foi subestimada por cerca de 6,5%
em todas as escalas (`previsto/observado` entre 0,9347 e 0,9353). `h_K` ficou
praticamente calibrado nesses mesmos cortes.

Na célula `10^10, y=30.047`, `h_B/observado=0,9999967`, enquanto
`h_K/observado=0,96509`. Esta convergência aparentemente impressionante foi
enviada ao Red Team antes de interpretação.

## Red Team — 20 seeds

Quantidade principal: `delta = LL(h_K)-LL(h_B)`; positivo favorece Buchstab.

| célula | delta real | nulo média ± sigma | range do nulo | conclusão |
|---|---:|---:|---:|---|
| `10^6,31` | -0,006814 | -0,006712 ± 0,000030 | [-0,006779,-0,006669] | Buchstab pior, fora do nulo na direção negativa |
| `10^6,211` | -0,000701 | -0,000701 ± 0,000004 | [-0,000709,-0,000691] | indistinguível |
| `10^8,31` | -0,005593 | -0,005593 ± 0,0000004 | [-0,0055934,-0,0055918] | indistinguível |
| `10^8,211` | -0,000410 | -0,000410 ± 0,0000002 | [-0,0004102,-0,0004095] | indistinguível |
| `10^8,2311` | +0,000497 | +0,000496 ± 0,000003 | [0,000489,0,000503] | indistinguível |
| `10^10,2311` | +0,000423 | +0,000423 ± 0,000000006 | [0,00042339,0,00042341] | indistinguível |
| `10^10,11701` | -0,000117 | -0,000117 ± 0,000000012 | [-0,00011654,-0,00011648] | indistinguível |
| `10^10,30047` | +0,002935 | +0,002935 ± 0,000000063 | [0,0029352,0,0029355] | indistinguível |

Todos os ganhos positivos de `h_B` ficaram dentro do range produzido pelo nulo
pareado. Logo a vantagem de Buchstab é explicada pela distribuição dos ranks dos
próprios sobreviventes do crivo; não foi detectado residual específico dos
primos reais.

## Anomalias procuradas

- Nenhuma probabilidade fora de `[0,1]`.
- Zero log-loss infinito.
- Zero violação de monotonicidade da pmf.
- A moda foi sempre o primeiro sobrevivente, como previsto.
- Todas as células de teto exato tiveram calibração exatamente 1.
- **Convergência suspeita detectada:** `h_B/observado=0,9999967` em
  `10^10,y=30047`; o Red Team mostrou que não é sinal adicional dos primos.

## Avaliação dos critérios

1. `h_B` vencer Poisson e `h_K` nas três janelas: **FALHOU**.
2. Mediana melhorar MAE de Poisson em duas janelas: **PASSOU**, mas empatou com
   `h_K`; o ganho vem da lista de sobreviventes.
3. Ganho com `y/sqrt(n)<0,10`: **PASSOU numericamente** em `10^10,y=2311`, mas
   **não sobreviveu ao nulo**.
4. Features disponíveis antes do próximo primo: **PASSOU**.
5. Resultado distinguir-se do nulo por construção: **FALHOU**.

## Avaliação crítica

**O que funciona:** a tabela produz um ranking operacional forte. Em `10^10`,
os cinco cortes elevam top-1 de 28,23% para 82,66%; com `y=30.047`, top-5 chega
a 99,986%. A hazard de Kim/Mertens já é bem calibrada.

**Ponto frágil:** a correção de Buchstab não adiciona poder específico dos
primos. Nos cortes pequenos ela piora o log-loss; nos cortes grandes seus ganhos
são reproduzidos pelo nulo.

**Isso invalida tudo?** Não. Invalida a hipótese de uma vantagem informacional
nova de `h_B`. Sobrevive uma técnica conhecida e útil: crivar, ordenar os
sobreviventes e usar `h_K` como distribuição probabilística.

**Classificação:** **REFUTADO/PIVOTAR** para a superioridade de `h_B`; **resultado
operacional conhecido validado** para `h_K` + crivo parcial.

## Limitações e próximo passo

- Três janelas, sendo uma nova; isto é R1 e não promoção.
- O nulo preservou `spoke`, mas não toda a máscara local. Um controle ainda mais
  forte só pode reduzir a interpretação residual, não salvar o ganho já nulo.
- Não foi implementado `S2(d)` para evitar dupla contagem sem uma derivação
  truncada formal.
- Próximo teste útil: comparar `h_K` com um modelo Hardy--Littlewood/LOS que use
  fatores locais apenas acima de `y`. Critério: ganho fora do range de dois nulos
  distintos e em faixa limpa; do contrário, encerrar previsão como crivo + modelo
  conhecido.

## Exploração proativa

**Resultado obtido:** o produto informacional calibra a probabilidade condicional
dos sobreviventes, mas a correção de Buchstab não revelou sinal primo-específico.

**3 perguntas que ninguém fez:**

1. A singular series truncada acima de `y` altera o ranking entre sobreviventes,
   ou toda a vantagem pairwise já foi consumida pelo crivo abaixo de `y`?
2. O erro de calibração por `y` obedece à solução finita exata de Buchstab quando
   condicionado à janela, em vez da assintótica global?
3. Em teoria da informação, qual é a informação mínima suficiente da máscara:
   o rank do primeiro sobrevivente comprime `mask8` sem perder log-loss?

**Conexão inesperada mais promissora:** compressão/suficiência estatística da
máscara pelo vetor de ranks de sobreviventes.

**Por que pode ser real:** o Red Team mostrou que o ganho acompanha exatamente a
geometria de ranks, não a identidade dos primos.

**Teste mínimo:** comparar log-loss de `mask8`, rank-only e controle pareado pela
lista completa de sobreviventes.

**Custo:** médio.

## Desfecho

arquivada em 2026-08-02 como hipótese refutada/pivotar. A superioridade de
`h_B` não sobreviveu ao Red Team; `h_K` + crivo parcial permanece como método
operacional conhecido e validado em R1, sem claim de novidade.
