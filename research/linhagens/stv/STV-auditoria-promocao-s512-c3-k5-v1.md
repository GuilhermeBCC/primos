---
id: STV-auditoria-promocao-s512-c3-k5-v1
tipo_documento: avaliacao.auditoria
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md`
> - **digest da origem:** `4dbdcf90c8defd20…`
> - **o original declara:** *"Status: auditoria de rigor."* · *"Nivel de rigor: R1 documental com decisao de classificacao."* · *"status_global: PASSOU"* · *"Status: status: PASSOU"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_mapa_complemento_512_final.py, auditoria_cadeia_global_512_residuais_fechados.py, auditoria_normalizacao_global_s512_k5.py, red_team_normalizacao_s512_c3_gamma.py, auditoria_incidencia_k5_fator_40.py

---
# Auditoria de Promocao Local - `S_512 -> c_3(Gamma) -> K_5`

Autor intelectual da frente: Guilherme Farias Lima.

Status: auditoria de rigor.

Nivel de rigor: R1 documental com decisao de classificacao.

Data: 2026-07-26.

## Objetivo

Revisar se a cadeia:

```txt
S_512 -> c_3(Gamma) -> K_5(P_p)
```

pode ser classificada com menos dependencias beta, separando:

1. formula bruta `S_512`;
2. normalizacao `S_512/3072 = c_3(Gamma)`;
3. incidencia `K_5=p(p-1)c_3(Gamma)/40`;
4. precedencia historica.

## Decisao

Classificacao atual recomendada:

```txt
S_512 bruto: R3 local
c_3(Gamma)=S_512/3072: R2/R3 mista ate normalizacao v2 explicita
K_5(P_p)=p(p-1)c_3(Gamma)/40: R3 local para a incidencia /40
K_5(P_p)=p(p-1)S_512/122880: R2/R3 mista como composicao final
precedencia historica: aberta, nao R3/R4
```

Decisao conservadora: nao promover a cadeia normalizada inteira como um unico
bloco R3 homogeneo nesta auditoria. Promover apenas o que ja tem status R3
explicito ou prova independente. A passagem `S_512 -> c_3(Gamma)` deve ganhar
uma normalizacao `v2` se for promovida a R3 formalmente.

## Evidencias Centrais

### `S_512` bruto

Artefatos:

```txt
teorias/mapa_complemento_512_masks_final_v1.md
validacoes/auditoria_mapa_complemento_512_final.py
resultados/auditoria_mapa_complemento_512_final.txt
```

Status do resultado:

```txt
nivel_rigor: R3 de contabilidade global, herdando blocos locais R3
status_global: PASSOU
```

Formula:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p).
```

### Cadeia documental dos residuais

Artefatos:

```txt
teorias/cadeia_global_512_residuais_fechados_v1.md
validacoes/auditoria_cadeia_global_512_residuais_fechados.py
resultados/auditoria_cadeia_global_512_residuais_fechados.txt
```

Status:

```txt
status: PASSOU
```

Esta auditoria nao e prova nova, mas confirma que os pares residuais pequeno e
grande foram incorporados ao mapa final.

### Normalizacao `S_512 -> c_3(Gamma)`

Artefatos:

```txt
teorias/normalizacao_global_s512_c3_gamma_k5_v1.md
validacoes/auditoria_normalizacao_global_s512_k5.py
resultados/auditoria_normalizacao_global_s512_k5.txt
red_team/normalizacao_s512_c3_gamma_red_team.md
validacoes/red_team_normalizacao_s512_c3_gamma.py
resultados/red_team_normalizacao_s512_c3_gamma.txt
```

Status dos resultados:

```txt
auditoria_normalizacao_global_s512_k5: status_global PASSOU
red_team_normalizacao_s512_c3_gamma: status_global PASSOU
```

A nota antiga de normalizacao se autodenomina `R2 local`, porque precedeu a
prova combinatoria independente do fator `/40`. A normalizacao
`S_512/3072 = c_3(Gamma)` decorre da contabilidade:

```txt
S_512 = 512 * soma_ordenada_indicadores
soma_ordenada_indicadores = 6 * c_3(Gamma)
```

e foi auditada contra contagem direta. Mesmo assim, para respeitar o
versionamento, a classificacao recomendada nesta auditoria e `R2/R3 mista`
ate uma nota `v2` declarar explicitamente o status R3 e incorporar os red teams
posteriores.

### Incidencia `c_3(Gamma) -> K_5`

Artefatos:

```txt
teorias/prova_incidencia_k5_fator_40_v1.md
validacoes/auditoria_incidencia_k5_fator_40.py
resultados/auditoria_incidencia_k5_fator_40.txt
```

Status:

```txt
nivel_rigor: R3 combinatorio local se passar com a prova
status: PASSOU
```

Resultado:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Compondo formalmente com a normalizacao, obtem-se:

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

Como a composicao usa a normalizacao ainda rotulada R2 no artefato principal,
a formula final em `S_512` deve ser tratada como R2/R3 mista ate a
normalizacao `v2`.

## Precedencia e Red Team Bibliografico

Artefatos de precedencia:

```txt
referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md
referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md
referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md
referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md
referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md
teorias/red_team_base_ciclotomica_ordem20_s512_v1_beta.md
```

Status:

```txt
sem precedente direto encontrado no corpus auditado
artigos principais T/D de Dickson bloqueados sem texto local
rota linear por A_ij de ordem 20 refutada neste modelo
```

Conclusao permitida:

```txt
Nao foi encontrado precedente direto no corpus auditado ate esta data.
```

Conclusao proibida:

```txt
Formula original.
```

## Red Team da Promocao

**Possivel contraexemplo simples:** erro de fator `512`, `6` ou `40`.

Resposta: os fatores errados foram testados/refutados em
`red_team_normalizacao_s512_c3_gamma` e `auditoria_normalizacao_global_s512_k5`;
o fator `/40` tem prova independente por dupla contagem.

**Risco de artefato de implementacao:** medio-baixo para a cadeia local, porque
ha contagens diretas pequenas, formula fechada, red team de fatores e prova
combinatoria separada.

**Risco bibliografico:** medio. Dickson `T/D` segue sem transcricao textual.

**Metrica mede o avanco real?** Sim para rigor local da formula; parcial para
originalidade/precedencia.

**Conclusao:** nao promover a cadeia inteira como R3 homogenea ainda. Manter
`S_512` bruto como R3 local, incidencia `/40` como R3 local, e criar uma
normalizacao `v2` para decidir promocao R3 da composicao `S_512 -> c_3 -> K_5`.

## Limites

1. `R3 local` nao e `R4 publicavel`.
2. A auditoria nao reabre cada prova local dos blocos do mapa `512`.
3. A auditoria depende dos artefatos de resultado existentes.
4. A precedencia historica segue incompleta.

## Proximo Passo

Criar uma nota de normalizacao `v2` incorporando:

```txt
S_512 = 512 * soma_ordenada
soma_ordenada = 6 c_3(Gamma)
red team dos fatores errados
prova de incidencia /40
```

Depois disso, decidir se a composicao `S_512 -> c_3(Gamma) -> K_5` pode ser
promovida a R3 local homogenea.

Em paralelo, a fila pode avançar para:

```txt
buscar K_4(G_2(q)) e four cliques in quadratic-residue induced subgraph
```

como auditoria externa adicional de normalizacao global.
