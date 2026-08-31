---
id: CCL-lupa-q30030-candidatas-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/lupa_q30030_candidatas_v1.md`
> - **digest da origem:** `c9a1e2329ce69a5c…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_lupa_q30030_candidatas.py

---
# Lupa Q30030 nas Classes Candidatas de Q2310

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a decisao.  
> Versao: `v1`  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/testar_lupa_q30030_candidatas.py
```

Relatorio gerado:

```text
../../resultados/lupa_q30030_candidatas_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_lupa_q30030_candidatas.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

O teste anterior em `Q2310` encontrou classes com algum sinal residual:

```text
2209;
841;
1549;
379.
```

A pergunta desta etapa foi:

```text
Ao abrir essas classes em Q30030, alguma micro-assinatura ganha estabilidade
ou o sinal continua cancelando entre blocos?
```

---

## Protocolo

```text
limite = 30.000.000
corte = 24.000
bloco = 3.000.000
universo = U30030
classes-pai Q2310 = 2209, 841, 1549, 379
filhos por classe-pai = 6
```

Residual medido dentro de cada classe-pai:

```text
distribuicao_Q30030(primos) - distribuicao_Q30030(squarefree compostos)
```

---

## Resultado por classe-pai

| Q2310 pai | filhos Q30030 | primos | sq comps | nao-sq | TV residual | dist media | cos medio | cos min |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 2209 | 6 | 62036 | 126468 | 3151 | 0.001994 | 0.008727 | 0.232533 | -0.356099 |
| 841 | 6 | 61703 | 126800 | 3152 | 0.001512 | 0.009143 | 0.219380 | -0.661890 |
| 1549 | 6 | 61709 | 126801 | 3145 | 0.001543 | 0.008279 | 0.183996 | -0.729156 |
| 379 | 6 | 61925 | 126594 | 3137 | 0.001452 | 0.010245 | 0.257131 | -0.429032 |

Leitura:

- `Q30030` aumentou a amplitude local em relacao ao residual acumulado de `Q2310`;
- a distancia media ao vetor total ficou alta em todas as classes-pai;
- o cosseno medio ficou baixo;
- o cosseno minimo ficou negativo em todas as classes-pai;
- portanto, a lupa aumentou resolucao, mas nao confirmou estabilidade.

---

## Filhos Q30030 com maior consistencia local

| Q2310 pai | Q30030 filho | residual | sinais iguais | razao estabilidade |
|---:|---:|---:|---:|---:|
| 2209 | 2209 | -0.001103005 | 7/10 | 0.383460 |
| 2209 | 6829 | 0.001436235 | 7/10 | 0.359011 |
| 841 | 19321 | -0.000950508 | 7/10 | 0.226468 |
| 841 | 5461 | -0.000549679 | 7/10 | 0.200290 |
| 1549 | 20029 | 0.000407016 | 6/10 | 0.118591 |
| 1549 | 15409 | 0.000336471 | 6/10 | 0.101802 |
| 379 | 18859 | -0.001200750 | 7/10 | 0.256440 |
| 379 | 9619 | -0.000220238 | 7/10 | 0.052636 |

Esses filhos sao candidatos locais, mas o sinal ainda nao e forte o bastante para promocao.

---

## Decisao

O resultado fecha a linha de micro-assinaturas em `Q2310/Q30030` com uma conclusao conservadora:

```text
Q2310:
  continua sendo dominio-base natural.

Q30030:
  amplia detalhe local, mas nao estabilizou o residual.

residual primos - squarefree compostos:
  permanece camada secundaria.
```

Isso significa que o melhor caminho nao e insistir em residual puro como eixo principal.

---

## Consequencia para a pesquisa

A pesquisa deve manter a prioridade v2:

```text
1. usar Q2310 para medir o fundo natural;
2. separar squarefree e nao-squarefree;
3. tratar residual primo como camada secundaria;
4. usar Q30030 apenas quando uma pergunta local exigir lupa;
5. para zeta(3), voltar ao eixo q2 cofactor / quadratico_spf.
```

---

## Proxima frente

Como a lupa `Q30030` nao estabilizou o residual, o proximo passo recomendado e mudar a pergunta:

```text
Em vez de procurar selecao direta de primos,
medir como o fundo squarefree evolui por faixa de escala dentro de Q2310.
```

Objetivo:

```text
entender se Q2310 tem uma dinamica de relaxamento para o fundo squarefree
apos o corte de 24.000.
```

