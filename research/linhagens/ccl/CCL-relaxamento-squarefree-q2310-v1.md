---
id: CCL-relaxamento-squarefree-q2310-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/relaxamento_squarefree_q2310_v1.md`
> - **digest da origem:** `508799393e611908…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: analisar_relaxamento_squarefree_q2310.py

---
# Relaxamento do Fundo Squarefree em Q2310

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a decisao.  
> Versao: `v1`  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/analisar_relaxamento_squarefree_q2310.py
```

Relatorio gerado:

```text
../../resultados/relaxamento_squarefree_q2310_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analisar_relaxamento_squarefree_q2310.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

Depois que o residual `primos - squarefree compostos` nao estabilizou em `Q2310` nem na lupa `Q30030`, a pergunta mudou:

```text
Q2310 tem uma dinamica de relaxamento para o fundo squarefree
apos o corte de 24.000?
```

Ou seja:

```text
o fundo squarefree estabiliza?
os primos se aproximam desse fundo por escala?
```

---

## Protocolo

```text
limite = 60.000.000
corte = 24.000
bloco = 3.000.000
dominio = Q2310 dentro de U2310
```

Medidas:

```text
densidade squarefree em U2310;
TV primos vs squarefree compostos;
TV primos vs esperado Q2310;
TV squarefree compostos vs esperado Q2310;
TV nao-squarefree vs esperado Q2310.
```

---

## Resultado 1: o fundo squarefree e extremamente estavel

| esperado condicionado | media medida | erro media | ultimo bloco | erro ultimo | slope por bloco |
|---:|---:|---:|---:|---:|---:|
| 0.977756019 | 0.977755500 | 0.000000519 | 0.977734116 | 0.000021903 | -0.000000217779 |

Leitura:

- a densidade squarefree em `U2310` ficou muito perto do valor condicionado por `6/pi^2`;
- o erro medio foi cerca de `5.19e-7`;
- mesmo no ultimo bloco, o erro ficou em cerca de `2.19e-5`;
- isso confirma que `6/pi^2` governa muito bem o fundo squarefree condicionado pela roda.

---

## Resultado 2: os primos nao relaxaram monotonicamente para o fundo

Resumo de tendencias:

| medida | primeiro | ultimo | media | min | max | slope por bloco |
|---|---:|---:|---:|---:|---:|---:|
| primo vs sq comp | 0.002210 | 0.003699 | 0.003816 | 0.002210 | 0.004929 | 0.000036972 |
| primo vs esperado | 0.001414 | 0.002687 | 0.002707 | 0.001414 | 0.003442 | 0.000034999 |
| sq comp vs esperado | 0.000809 | 0.001029 | 0.001122 | 0.000809 | 0.001497 | 0.000001711 |
| sq all vs esperado | 0.000103 | 0.000146 | 0.000148 | 0.000103 | 0.000191 | 0.000000382 |
| nao-sq vs esperado | 0.005083 | 0.006423 | 0.006537 | 0.004624 | 0.008621 | 0.000012188 |

Leitura:

- o fundo `squarefree all` fica muito perto do esperado `Q2310`;
- `squarefree compostos` tambem ficam relativamente perto;
- os primos ficam mais distantes que o fundo squarefree;
- a distancia `primo vs esperado` nao caiu por blocos nesta escala;
- a distancia `primo vs squarefree compostos` tambem nao caiu por blocos.

Portanto:

```text
o fundo squarefree estabiliza;
os primos nao mostram relaxamento monotono forte para esse fundo ate 60M.
```

---

## Resultado 3: o papel real de Q2310

O teste reforca a interpretacao atual:

```text
Q2310 e uma janela natural excelente para o fundo squarefree.
Q2310 nao e, por si so, seletor direto de primalidade.
```

Isso explica por que:

- `Q2310` venceu no ranking de equilibrio;
- o residual puro nao estabilizou;
- `Q30030` ampliou detalhes, mas nao estabilizou o sinal;
- os dominios com `SPF/cofactor` continuam necessarios para perguntas composicionais.

---

## Decisao

A pesquisa deve manter a prioridade v2:

```text
Eixo natural:
  Q2310 + squarefree/nao-squarefree.

Eixo composicional:
  M2310 q2 cofactor.
  M2310 quadratico_spf.
```

Mas a leitura do eixo natural fica mais precisa:

```text
Q2310 mede estabilidade do fundo,
nao convergencia monotona dos primos ao fundo.
```

---

## Proxima frente

O proximo teste deve comparar a mesma dinamica entre:

```text
Q210;
Q2310;
Q30030.
```

Pergunta:

```text
em qual resolucao o fundo squarefree e mais regular
e em qual resolucao os primos ficam menos volateis?
```

Isso deve confirmar se `Q2310` e realmente o melhor equilibrio dinamico, nao apenas o melhor ranking estatico.

