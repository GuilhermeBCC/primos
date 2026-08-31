---
id: STV-anomalia-mod7-red-team
tipo_documento: avaliacao.red_team
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/anomalia_mod7_red_team.md`
> - **digest da origem:** `ab8f0bafdd93f98f…`
> - **o original declara:** *"Status: protocolo de red team. Nao executado ainda."*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: red_team_mod7_t5_residual.py

---
# Red Team - Anomalia Mod 7

Autor intelectual da frente: Guilherme Farias Lima.

Status: protocolo de red team. Nao executado ainda.

Nivel de rigor esperado: R1 para formulacao; R2 somente apos execucao com controles.

## Hipotese avaliada

Certos primos, inicialmente listados como `701, 1093, 1289, 1373`, apresentam desvios sistematicos em uma metrica vertical associada a Sato-Tate/Cliques, e esses desvios poderiam estar relacionados a uma estrutura residual modulo 7.

## Problema de red team

A anomalia pode ser real, mas tambem pode ser:

1. artefato de normalizacao;
2. efeito de outra congruencia mais forte;
3. selecao posterior de exemplos;
4. efeito de tamanho finito;
5. vazamento de uma forma modular/nivel/conductor nao controlado;
6. consequencia do fator incorreto de incidencia ja detectado em `c_5`.

## Pre-condicao obrigatoria

Antes de testar mod 7, definir a metrica residual exata.

Metricas candidatas:

1. residuo normalizado de `c_3(Gamma)` apos remover parte polinomial, Gaussiana e `T_5`;
2. valor normalizado de `T_5(p)`;
3. residuo futuro de `c_6/W_3(p)`;
4. distancia entre distribuicao vertical empirica de `a_v/(2sqrt(p))` e uma referencia.

Sem metrica fixa, a anomalia permanece R0.

## Predicao

Se a anomalia mod 7 for real, entao a metrica residual predefinida deve separar classes `p mod 7` de forma robusta apos controlar:

- `p mod 4`;
- `p mod 8`;
- `p mod 20`;
- `p mod 28`;
- tamanho de `p`;
- termos `u=a^2-b^2`;
- valores de `T_5(p)`;
- possiveis niveis/conductors de formas modulares candidatas.

## Controles obrigatorios

### Controle 1 - Classes aleatorias pareadas

Para cada classe `p mod 7`, amostrar conjuntos aleatorios de primos com o mesmo tamanho e mesma faixa de `p`.

Sucesso da anomalia: classe mod 7 fica fora do envelope de 95% dos controles aleatorios.

Morte da hipotese: classe mod 7 cai dentro do envelope dos controles.

### Controle 2 - Congruencias alternativas

Comparar poder explicativo de:

```txt
p mod 7
p mod 8
p mod 20
p mod 28
p mod 56
p mod nivel_candidato
```

Sucesso da anomalia: `mod 7` explica residuo apos controlar as outras.

Morte da hipotese: outra congruencia explica melhor e elimina o sinal mod 7.

### Controle 3 - Shuffle control

Embaralhar os valores residuais entre primos preservando a distribuicao marginal.

Sucesso da anomalia: sinal real fica significativamente acima do shuffle.

Morte da hipotese: sinal observado e comum no shuffle.

### Controle 4 - Faixas independentes

Testar pelo menos 3 faixas disjuntas de primos.

Exemplo:

```txt
[100, 1000]
[1000, 5000]
[5000, 20000]
```

Sucesso da anomalia: o sinal aparece com mesmo sentido em todas ou quase todas.

Morte da hipotese: sinal aparece apenas na faixa onde foi descoberto.

### Controle 5 - Normalizacao c5 corrigida

Recalcular qualquer metrica derivada de `K_5` usando:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40
```

Morte automatica de resultados antigos: se a anomalia dependia do fator `/20`, ela deve ser reclassificada como artefato de normalizacao.

## Numero minimo de realizacoes

Se houver amostragem aleatoria:

- no minimo 20 seeds;
- reportar media ± desvio padrao;
- reportar minimo e maximo.

## Saida minima esperada

```txt
[RED_TEAM_MOD7]
metrica: ...
primos_testados: ...
faixas: ...
controles: ...
classe_mod7_observada: ...
shuffle_media_sigma: ...
congruencia_alternativa_vencedora: ...
status: PASSOU | FALHOU | INCONCLUSIVO
nivel_rigor: R1 | R2
```

## Criterio de morte da hipotese

Abandonar a formulacao "anomalia mod 7" se qualquer um ocorrer:

1. o sinal desaparecer com a normalizacao `/40` de `K_5`;
2. o sinal nao sobreviver a shuffle control;
3. o sinal aparecer em apenas uma faixa;
4. outra congruencia explicar melhor;
5. a metrica residual ainda contiver componente polinomial/Gaussiano nao removido;
6. a conclusao depender dos quatro primos iniciais sem amostra ampliada.

## Execucao R1 - metrica `T_5`

Metrica fixada em `red_team/metrica_mod7_t5_residual.md`.

Script:

```txt
validacoes/red_team_mod7_t5_residual.py
```

Resultado:

```txt
resultados/red_team_mod7_t5_residual.txt
```

Resumo:

```txt
primos_testados: 116
limite_primos: 1500
eta2_mod7: 0.03261406
shuffle_eta2_range: [0.00468462, 0.09248388]
mod7_acima_shuffle_max: False
congruencia_alternativa_vencedora: mod56
status: FALHOU
motivo: efeito_mod7_nao_superou_shuffle
```

Primos suspeitos na metrica `T_5`:

```txt
p=701:  abs_percentile=0.2586
p=1093: abs_percentile=0.5690
p=1289: abs_percentile=0.7931
p=1373: abs_percentile=0.9741
```

Conclusao limitada:

A hipotese mod 7 falhou nesta metrica `T_5/p` residualizada por `1, 1/p, u/p`. Isso nao refuta uma hipotese mod 7 em `c_6/W_3`, mas impede usar a camada `T_5` como evidencia positiva da anomalia.

## Status atual

Executado parcialmente em R1 para a camada `T_5`.

Conclusao operacional: nao usar a anomalia mod 7 como motivacao para `c_6/W_3` com base em `T_5`. Qualquer nova formulacao deve definir outra metrica antes do teste.
