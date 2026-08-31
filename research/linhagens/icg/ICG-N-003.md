---
id: ICG-N-003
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
> - **origem legada:** `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-003-e6-varredura-y-pipeline-original.md`
> - **digest da origem:** `83af005473e1b9eb…`
> - **o original declara:** *"Validade: encerrada neste ciclo"* · *"Status: INCONCLUSIVO por orçamento computacional; R1."*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: b003_e6_original_y_sweep.py

---
# N-003. E6 — varredura de `y` no pipeline original

Briefing de origem: `B-003-e6-varredura-y-pipeline-original.md`
Executada em: 2026-08-02
Validade: encerrada neste ciclo

## Status

**INCONCLUSIVO por orçamento computacional; R1.** Nenhuma afirmação sobre a
curva completa do `B_excesso` original foi promovida ou retratada.

## Faixas de dados tocadas (contaminadas)

- crivo e amostra histórica completos em `N=300.000.000`;
- célula completa `y=47`, janelas `0..29`, teste `20..29`, horizontes 5/10;
- início incompleto da célula `y=211`, sem número interpretado;
- 20 seeds nos dois controles para `y=47`.

## Ground truth e equivalência do wrapper

Passaram antes de qualquer resultado:

- `pi(10^6)=78.498`;
- `pi(10^7)=664.579`;
- `pi(10^8)=5.761.455`;
- `pi(10^9)=50.847.534`;
- `pi(300M)=16.252.325` no crivo original;
- amostrador em dois passes versus o pipeline literal `C26→C41→C50` em `10^6`:
  igualdade exata de `spokes`, alvos, inícios, fins e contagens.

## Tentativas e orçamento

1. A execução literal materializou todos os gaps e foi interrompida antes de
   qualquer célula ao atingir **5,16 GiB RSS**, acima do teto de 4 GiB.
2. O amostrador exato em dois passes estabilizou em **~2,69 GiB**, mas a primeira
   célula levou **556,37 s**; o preparo levou o total parcial a **743,30 s**. A
   projeção do grid completo excedia 60 minutos, portanto a execução foi
   interrompida pelo orçamento antes de gastar a cauda cara.

O máximo pré-registrado de duas tentativas foi atingido. Grid e critérios nunca
foram alterados.

## Observação numérica completa

| `y` | `q_count` | estados `mask8` | `B_excesso` h=5 | `B_excesso` h=10 | `B/q` h=5 | `B/q` h=10 |
|---:|---:|---:|---:|---:|---:|---:|
| 47 | 12 | 252 | 0,543267150 | 0,549352688 | 0,045272262 | 0,045779391 |

Controle primário `shuffle_by_spoke`, 20 seeds:

- horizonte 5: loss `3,863199769 ± 0,000973423`, range
  `[3,861666836; 3,865158355]` bits;
- horizonte 10: loss `3,783971875 ± 0,000783531`, range
  `[3,782288133; 3,785605847]` bits;
- `mask8` venceu o máximo do controle nos dois horizontes.

O ponto histórico `y=11691` tem `B≈1,563/1,565`, sugerindo razão de cerca de
`2,88x` contra a célula nova. Isso **não satisfaz o critério do briefing**, pois
o ponto histórico não foi regenerado pelo mesmo wrapper nesta execução. É pista,
não veredito.

## Anomalias

1. O valor absoluto em `y=47` é cerca de cinco vezes o da reconstrução
   JavaScript (`~0,1085`). Isso confirma que reconstrução e pipeline original
   não podem ser misturados numericamente.
2. `B/q≈0,045` em `y=47` é muito maior que o valor histórico `~0,0011` perto de
   `y=11691`; a queda por primo parece forte, mas falta a curva regenerada.
3. A materialização histórica de todos os gaps é o gargalo de memória; os
   controles supervisionados são o gargalo de tempo.

## Red Team

- `y` foi usado diretamente como `q_cut`, não como `alpha` renomeado;
- folds, amostra, classes, `lambda=20` e seeds foram mantidos;
- o bitmask foi produzido pelas funções originais `mark_q`;
- a única otimização foi o amostrador provadamente equivalente no caso de
  ground truth;
- não houve leitura post hoc da célula incompleta `y=211`.

## Arquivos e comando

- wrapper: `pesquisa/lab/scratch/b003_e6_original_y_sweep.py`;
- saída parcial/checkpoint:
  `pesquisa/lab/scratch/b003_e6_original_y_sweep_checkpoint.json`;
- comando: `python -B obsidian/labs/informacao_crivo_gaps/pesquisa/lab/scratch/b003_e6_original_y_sweep.py`;
- ambiente: Python 3.14.0, Windows 11, 12 CPUs lógicas.

## Recomendação

Arquivar esta implementação de `E6`. Reabrir somente com avaliador compilado ou
vetorizado que seja validado célula a célula contra o `C50`; não gastar uma
terceira tentativa Python. Prosseguir para o `E7` reformulado, cujo alvo é mais
discriminante e pode ser executado por blocos.

## Achado não previsto

A formulação antiga do `E7`, comparando separadamente
`I(mask8; primo)` e `I(mask8; P2)`, é tautológica quando os rótulos são
complementares. O teste correto é o ganho OOS para o rótulo binário
`primo versus P2` acima de baselines pareados.

## Desfecho

Arquivada em 2026-08-02 por atingir duas tentativas e o orçamento computacional,
sem regenerar o grid completo. O dado parcial permanece R1 e não decide H-A.
