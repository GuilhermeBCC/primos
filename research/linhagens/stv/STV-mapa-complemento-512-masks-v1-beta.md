---
id: STV-mapa-complemento-512-masks-v1-beta
tipo_documento: formal.derivacao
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v1_beta.md`
> - **digest da origem:** `37ad801c8ac56b01…`
> - **o original declara:** *"Status: Mapa diagnostico R1 executado. Nao e prova."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: mapa_maquinas_complemento_512.py

---
# Mapa beta do complemento das 512 masks

## Autor

Guilherme Farias Lima

## Status

Mapa diagnostico R1 executado. Nao e prova.

## Nivel de Rigor

R1.

## Hipotese

Fora das 36 masks centrais ja fechadas em R3, nao ha componente `T5`; o
complemento das 512 masks deve ser roteavel por maquinas de baixa ordem:
separacao de vertices, Lema 0, momentos lineares, bordas e somas triangulares
sem momento quadratico.

## Predicao

Ao agrupar as 512 masks por assinatura `(vertex,pair)` e ajustar cada grupo na
base

```txt
[p^3, p^2, p, 1, u*p, u, T5],
```

o coeficiente de `T5` deve aparecer apenas nas assinaturas centrais:

```txt
(4,3), (5,2), (6,2).
```

## Validacao Computacional

- Arquivo: `validacoes/mapa_maquinas_complemento_512.py`
- Resultado: `resultados/mapa_maquinas_complemento_512.txt`
- Status: `PASSOU`

Resultado principal:

```txt
total_masks: 512
central_masks_R3: 36
complement_masks: 476
assinaturas_com_ajuste_falho: []
T5_fora_do_bloco_central: []
```

Resumo por maquina candidata:

```txt
L0_soma_quadratica_em_uma_variavel: 192 masks
momentos_lineares_e_bordas: 126 masks
separavel_vertices/Jacobi_baixa_ordem: 64 masks
duas_diferencas_sem_T5_aparente: 45 masks
triangulo_de_diferencas_com_bordas: 42 masks
triangulo_alto_sem_T5_aparente: 7 masks
```

As classes prioritarias para refino por orbitas sao:

```txt
(4,2): 45 masks, formula p=45, 1=-291, u=-24
(5,3): 6 masks,  formula 1=-24, u=-12
(6,3): 1 mask,   formula u*p=2, u=-8
```

## Interpretacao dos rotulos de maquina

Os rotulos sao guias de prova, nao teoremas:

- `separavel_vertices/Jacobi_baixa_ordem`: sem fatores de diferenca; deve
  reduzir por produtos/somas de baixa ordem.
- `L0_soma_quadratica_em_uma_variavel`: uma diferenca; fixando duas variaveis,
  uma soma quadratica completa deve aplicar.
- `momentos_lineares_e_bordas`: duas diferencas mas poucos fatores de vertice;
  candidato a lemas lineares de `a_v` e bordas.
- `triangulo_de_diferencas_com_bordas`: tres diferencas e poucos vertices;
  candidato a Lema 0 mais bordas/Jacobi.
- `duas_diferencas_sem_T5_aparente` e `triangulo_alto_sem_T5_aparente`:
  blocos que podem exigir prova dedicada, mas o teste nao detecta `T5`.

## Red Team

- Ajuste em amostra finita nao prova ausencia de `T5`; apenas torna improvavel
  que a mesma base simples esteja escondendo outro termo `T5` fora do bloco
  central.
- Agrupar por assinatura pode esconder cancelamento entre orbitas distintas.
  Proximo passo deve refinar por orbitas `S_3` dentro das assinaturas de maior
  risco.
- A classificacao por maquina e heuristica. Promocao para R3 exige prova ou
  auditoria independente por orbita.

## Proximo Passo

Refinar as assinaturas de maior risco por orbitas `S_3`, priorizando as 52
masks de `(4,2)`, `(5,3)` e `(6,3)`. O criterio de sucesso e obter formulas por
orbita sem coeficiente `T5` e com roteamento claro para lemas existentes.
