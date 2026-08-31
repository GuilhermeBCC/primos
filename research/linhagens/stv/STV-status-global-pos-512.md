---
id: STV-status-global-pos-512
tipo_documento: operacao.estado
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md`
> - **digest da origem:** `0c3cd1b840178d61…`
> - **o original declara:** *"Status: R3 local de contabilidade global."* · *"Status: fechada localmente como componente `T5`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Status Global Pos-Fechamento 512

Autor intelectual da frente: Guilherme Farias Lima.

Data: 2026-07-26.

## Status Executivo

A frente tem uma cadeia local fechada para:

```txt
S_512 -> c_3(Gamma) -> K_5(P_p)
```

no escopo:

```txt
p == 1 mod 4.
```

O resultado normalizado atual e:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p),
```

```txt
c_3(Gamma)=S_512/3072,
```

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

## Fechado Localmente

### Mapa bruto `512`

Status: R3 local de contabilidade global.

Evidencia:

```txt
teorias/mapa_complemento_512_masks_final_v1.md
validacoes/auditoria_mapa_complemento_512_final.py
resultados/auditoria_mapa_complemento_512_final.txt
```

Auditoria:

```txt
total_masks=512
total_unique=512
unresolved_total=0
partition_ok=True
status_global: PASSOU
```

### Classe vertical `01ef`

Status: fechada localmente como componente `T5`.

Resultado:

```txt
C_01ef = p(p-1)T5/512.
```

Evidencia:

```txt
teorias/prova_sublema_01ef_t5_v1.md
resultados/validacao_classe_vertical_01ef.txt
resultados/validacao_reducao_afim_01ef_t5.txt
resultados/auditoria_normalizacao_externa_01ef.txt
resultados/validacao_bordas_diagonais_01ef_t5.txt
```

### Par residual pequeno

Status: R3 local.

Resultado:

```txt
00b7 + 03ff = 0.
```

Mecanismo:

```txt
R5=(p-4)R4.
```

Evidencia:

```txt
teorias/prova_r5_r4_via_legendre_lambda_v1.md
resultados/auditoria_fechamento_r5_r4_par_residual.txt
```

### Par residual grande

Status: R3 local.

Resultado:

```txt
00bb + 00ff = 0.
```

Mecanismo:

```txt
6 nucleos zero + 8A_x - 8A_x = 0.
```

Evidencia:

```txt
teorias/prova_fechamento_par_residual_grande_v1.md
resultados/auditoria_fechamento_par_residual_grande.txt
```

## Normalizado Localmente

Status: R3 local de normalizacao/composicao.

Resultado:

```txt
c_3(Gamma)=S_512/3072,
K_5(P_p)=p(p-1)S_512/122880.
```

Evidencia:

```txt
teorias/normalizacao_global_s512_c3_gamma_k5_v1.md
validacoes/auditoria_normalizacao_global_s512_k5.py
resultados/auditoria_normalizacao_global_s512_k5.txt
teorias/normalizacao_global_s512_c3_gamma_k5_v2.md
validacoes/auditoria_normalizacao_global_s512_k5_v2.py
resultados/auditoria_normalizacao_global_s512_k5_v2.txt
```

Auditoria:

```txt
status_global: PASSOU
alternativa_S512_div_512_como_c3_refutada: 11
alternativa_K5_fator20_refutada: 11
alternativa_soma_ordenada_como_c3_refutada: 11
bases_PASSOU=3/3
decisao: R3 local para normalizacao/composicao; precedencia historica permanece aberta
```

## Pendente

### Precedencia historica

Status: aberta.

Conclusao permitida:

```txt
Nao foi encontrado precedente direto no corpus local auditado.
```

Conclusao proibida:

```txt
Formula original.
```

Motivo: ausencia de precedente encontrado nao prova originalidade. Ainda ha
fontes primarias com OCR/transcricao incompleta.

Arquivos relevantes:

```txt
referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md
validacoes/auditoria_plano_precedencia_final_k5_c3_t5.py
resultados/auditoria_plano_precedencia_final_k5_c3_t5.txt
referencias/PRECEDENCIA_C5_T5.md
referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md
referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md
referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md
referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md
validacoes/auditoria_transcricao_katre_rajwade_1985_ordem5.py
resultados/auditoria_transcricao_katre_rajwade_1985_ordem5.txt
referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md
validacoes/auditoria_busca_dickson_1935_cicotomia_ordem5.py
resultados/auditoria_busca_dickson_1935_cicotomia_ordem5.txt
referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md
validacoes/auditoria_transcricao_dickson_1935_composite_e20.py
resultados/auditoria_transcricao_dickson_1935_composite_e20.txt
referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md
validacoes/auditoria_acesso_dickson_1935_t_d.py
resultados/auditoria_acesso_dickson_1935_t_d.txt
teorias/red_team_base_ciclotomica_ordem20_s512_v1_beta.md
validacoes/auditoria_s512_base_ciclotomica_ordem20.py
resultados/auditoria_s512_base_ciclotomica_ordem20.txt
teorias/auditoria_promocao_s512_c3_k5_v1.md
validacoes/auditoria_promocao_s512_c3_k5.py
resultados/auditoria_promocao_s512_c3_k5.txt
referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md
validacoes/auditoria_k4_g2q_equivalencia_k5.py
resultados/auditoria_k4_g2q_equivalencia_k5.txt
referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md
validacoes/auditoria_busca_formula_k4_g2q.py
resultados/auditoria_busca_formula_k4_g2q.txt
referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md
validacoes/auditoria_varredura_citacoes_ablmp_k4_g2q.py
resultados/auditoria_varredura_citacoes_ablmp_k4_g2q.txt
referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md
validacoes/auditoria_busca_termos_sem_notacao_k4_g2q.py
resultados/auditoria_busca_termos_sem_notacao_k4_g2q.txt
referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md
validacoes/auditoria_consolidacao_precedencia_k5_c3_t5.py
resultados/auditoria_consolidacao_precedencia_k5_c3_t5.txt
red_team/metrica_nao_t5_anomalia_mod7_v1.md
validacoes/auditoria_metrica_nao_t5_anomalia_mod7.py
resultados/auditoria_metrica_nao_t5_anomalia_mod7.txt
teorias/gates_c6_w3_v1.md
validacoes/auditoria_gates_c6_w3.py
resultados/auditoria_gates_c6_w3.txt
referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
```

Proxima acao tecnica:

```txt
Buscar por `K_4(G_2(q))` e `four cliques in quadratic-residue induced
subgraph`, pois isso pode ser equivalente historico a uma normalizacao global
de `K_5(P_p)`.
```

Nota: Katre-Rajwade 1985 foi classificado como adjacencia ciclotomica/Jacobi,
nao como precedente direto. A ordem `5` da fonte e ordem multiplicativa de
classes de quinta potencia, enquanto `K_5` no lab e tamanho de clique.

Nota adicional: Dickson 1935 foi localizado como fonte primaria para ciclotomia
quintica, mas ainda sem transcricao local. Isso e precedencia parcial de
linguagem/metodo, nao precedencia direta de `K_5/c_3(Gamma)`.

Nota sobre ordem composta: `Cyclotomy When e Is Composite` foi transcrito
parcialmente no caso `e=20`. A fonte mostra adjacencia real entre ordens `4` e
`5`, mas ainda nao fornece formula direta para `K_5/c_3(Gamma)`.

Nota de acesso: os artigos principais `T` e `D` de Dickson 1935 foram
confirmados por metadados, mas o texto integral nao esta no lab. A auditoria
nao permite concluir nem precedente direto nem ausencia global.

Nota computacional: a rota linear gerador-invariante por orbitas de `A_ij` de
ordem `20` foi refutada neste modelo para `T5` e `S_512`. Isso enfraquece uma
equivalencia linear simples com ciclotomia de ordem composta, mas nao substitui
a leitura textual de Dickson.

Nota estrutural: Atanasov-Budden-Huyck-Wage foi localizado como precedencia
para a equivalencia `K_5(P_q)=q/5 K_4(G_2(q))`, onde `G_2(q)` e o subgrafo de
Paley induzido nos quadrados nao nulos. A auditoria local confirmou
`K_4(G_2(p))=(p-1)S_512/24576` para 15 primos. Ainda nao foi localizada formula
fechada externa para `K_4(G_2(q))`.

Nota de busca negativa: a leitura seletiva de Atanasov-Budden-Lambert-Murphy-
Penland confirmou que a enumeracao explicita da fonte vai ate `K_3(G_2(q))`,
equivalente a `K_4(G(q))`. Isso nao e a formula necessaria para `K_4(G_2(q))`,
equivalente a `K_5(G(q))`. Proxima busca: citacoes e fontes derivadas.

Nota de notacao: a varredura de citacoes encontrou uma colisao critica. Em
ABLMP, `G_2(q)` e o subgrafo induzido nos quadrados nao nulos; em
Dawsey-McCarthy/Gallo-Videla, `Γ(2,q)` ou `G_2(q)` pode denotar o grafo de Paley
completo em `F_q`. Formulas externas para `K_4(Γ(2,q))` nao sao formulas para
`K_4(G_2(q))` no sentido ABLMP.

Nota de busca textual: a busca com termos sem notacao ambigua (`4-cliques in
the subgraph induced by nonzero squares`, `induced subgraph on quadratic
residues`) tambem nao localizou formula fechada externa para `K_4(G_2(q))`
induzido. Conclusao atual permitida: sem precedente direto encontrado no corpus
auditado. Conclusao proibida: ausencia historica global ou originalidade
provada.

Nota consolidada: a etapa automatica de precedencia foi consolidada como R2
documental. Resultado: precedencia estrutural encontrada para
`K_5(P_q)=q/5 K_4(G_2(q))`; formula fechada direta para `S_512/c_3/T5/K_5` nao
foi encontrada no corpus auditado; originalidade nao esta provada. Proximo passo
tecnico sugerido: sair da busca web repetitiva e definir uma metrica nao-`T5`
para a anomalia mod 7, ou preparar os gates de `c_6/W_3`.

Nota mod 7: S1-234 concluiu que nenhuma metrica nao-`T5` admissivel esta
disponivel no estado atual. `S_512`, `c_3(Gamma)`, `K_5(P_p)` e `K_4(G_2(p))`
sao reparametrizacoes de `T5` apos controlar `p,u`; as metricas simples de
irregularidade de `Gamma` seguem inconclusivas. Decisao operacional: abandonar
a anomalia mod 7 como motivacao ativa ate surgir metrica independente com
predicao testavel.

Nota c6/W3: os gates operacionais foram consolidados e auditados. A frente
continua bloqueada para claims positivos de `W_3`; o unico proximo passo
permitido e combinatorio: provar/auditar a incidencia
`K_6(P_p)=p(p-1)c_4(Gamma_e)/60` ou contar diretamente casos pequenos para
validar esse fator.

Nota incidencia K6: S1-236 provou e auditou a normalizacao
`K_6(P_p)=p(p-1)c_4(Gamma_e)/60` por dupla contagem de incidencias
`(aresta,K_6)`. A auditoria direta passou em 10 primos, com contagem direta de
`K_6` em 9 casos e caso nao nulo `p=97` (`K6=10864`, `c4(Gamma_e)=70`). O fator
alternativo `/30` foi refutado no caso nao nulo. Isso nao valida `W_3`.

Nota Xk c6/W3: S1-237 criou e auditou um contrato de entrada para indices
`X_k`. Resultado: `PASSOU`, `termos_admitidos=0`. Isso significa que a
infraestrutura de orbitas continua disponivel, mas nenhum candidato antigo de
`exploratorio_c6` foi admitido como mapa valido de `c_6/W_3`; qualquer termo
futuro deve nascer de `c_4(Gamma_e)` com mudanca de variaveis, bordas e
normalizacao documentadas.

Nota tabela c4/K6: S1-238 gerou tabela bruta de `c_4(Gamma_e)` e `K_6` por
incidencia `/60` para 38 primos `p == 1 mod 4` ate `401`. Resultado:
`PASSOU`, 11 contagens diretas de `K_6` conferidas, uma delas nao nula
(`p=97`). A primeira linha com `c4(Gamma_e)>0` ocorre em `p=97`; a faixa
inicial de zeros foi registrada como anomalia de escala finita, nao como
motivacao modular.

Nota primeiro termo c4: S1-239 isolou o termo constante da expansao de
`c_4(Gamma_e)`. Na escala inteira `M4=24*2^14*c4(Gamma_e)`, o termo constante e
`C0=(p-2)(p-3)(p-4)(p-5)`, isto e, o tamanho do dominio ordenado `D4` apos
remover `0,1` e diagonais. Resultado `PASSOU`. Isso fixa bordas/dominio, mas
nao e termo aritmetico e nao valida `W_3`.

Nota termos lineares c4: S1-240 fechou os 14 termos lineares de `M4`.
Resultado `PASSOU`: os 8 termos ancorados `chi(x_i)` e `chi(x_i-1)` valem
`-(p-3)(p-4)(p-5)` cada; os 6 termos internos `chi(x_i-x_j)` valem
`2(p-4)(p-5)` cada. A soma linear total e
`-4(p-4)(p-5)(2p-9)`. Isso ainda e combinatorio/borda; `W_3` segue bloqueado.

Nota classificacao quadratica c4: S1-241 classificou os 91 termos quadraticos
de `M4` em 7 classes de incidencia sob `S4` e troca global `0<->1`: Q1, Q2,
Q3, Q4, Q5, Q6, Q7, com multiplicidades `4,12,12,24,24,12,3`. A auditoria
confirmou que as orbitas preservam a classe e que os valores sao constantes
por classe em `p=5,13,17,29`. Resultado `PASSOU`. A etapa classifica os termos,
mas ainda nao deriva formulas fechadas e nao valida `W_3`.

Nota formulas Q1/Q2/Q3: S1-242 derivou e auditou as tres classes quadraticas
apenas ancoradas. Resultado `PASSOU` em 7 primos `p == 1 mod 4` ate `53`:
`Q1=Q2=-(p-3)(p-4)(p-5)` e `Q3=2(p-4)(p-5)`. O controle de diagonal mostrou
que nao remover `x1=x2` daria valores errados para Q2/Q3. Isso fecha apenas o
subbloco ancorado; `Q4/Q5/Q6/Q7` e `W_3` permanecem sem validacao positiva.

Nota formulas Q4/Q5/Q6/Q7: S1-243 derivou e auditou as quatro classes
quadraticas com arestas internas. Resultado `PASSOU` em 7 primos `p == 1 mod 4`
ate `53`: `Q4=Q6=-(p-3)(p-4)(p-5)` e `Q5=Q7=2(p-4)(p-5)`. Junto com S1-242,
todo o grau 2 de `M4` colapsa em dois polinomios:
`Q1=Q2=Q4=Q6` e `Q3=Q5=Q7`. Isso sugere que a camada quadratica ainda e
combinatoria/polinomial; nao ha validacao positiva de `W_3`.

Nota bloco quadratico total c4: S1-244 consolidou as multiplicidades das sete
classes quadraticas e auditou a soma direta dos 91 pares. Resultado `PASSOU` em
7 primos `p == 1 mod 4` ate `53`:
`B2=(p-4)(p-5)(234-52p)`. As multiplicidades efetivas sao `52` no polinomio
negativo `-(p-3)(p-4)(p-5)` e `39` no polinomio positivo `2(p-4)(p-5)`. Isso
fecha o grau 2 como camada polinomial; graus `>=3` e `W_3` seguem sem validacao
positiva.

Nota prefixo polinomial c4: S1-245 comparou `C0+L_total+B2` com a tabela bruta
S1-238. Resultado `PASSOU`: `P2=(p-4)(p-5)(p^2-65p+276)` e a tabela residual
`R_ge3=M4-P2` foi salva em `resultados/prefixo_polinomial_c4_gamma.csv`.
Anomalia operacional: `R_ge3` nao e sempre divisivel por `(p-4)(p-5)` e muda de
sinal na tabela. Isso mostra que o saldo de graus `>=3` tem bordas/diagonais
menos triviais; ainda nao ha validacao positiva de `W_3`.

Nota fatores do residuo ge3: S1-246 testou divisibilidades simples de
`R_ge3`. Resultado `PASSOU`: nenhum fator de borda `p-a` ou par `(p-a)(p-b)`
passou em todas as 37 linhas com residuo nao nulo. A unica normalizacao
constante detectada no conjunto foi `gcd=48` (`2^4*3`). Isso indica que nao ha
fator de borda simples a remover antes da proxima etapa; `W_3` segue sem
validacao positiva.

Nota classificacao quartica c4: S1-255 particionou os `binom(14,4)=1001`
termos quarticos de `M4` em 40 orbitas sob `S4` e troca global `0<->1`.
Resultado `PASSOU`: histograma de tamanhos `{2:1, 3:1, 6:2, 8:3, 12:6,
24:17, 48:10}`; valores constantes por orbita foram auditados em `p=5,13,17`.
A classificacao foi salva em `resultados/classificacao_quartica_c4_gamma.csv`.
Ainda nao ha formulas fechadas para grau 4 e `W_3` segue sem validacao
positiva.

Nota quarticas tamanho 48: S1-256 fechou as 10 orbitas quarticas de tamanho
48, cobrindo 480 dos 1001 termos de grau 4. Resultado `PASSOU`: 3 orbitas
valem `(p-5)(p-7)`, 5 orbitas valem `2(p-4)(p-5)` e 2 orbitas valem
`-6(p-5)`. O subtotal agregado corrigido e `48(p-5)(13p-73)`. A auditoria testou
constancia orbital em `p=5,13,17` e formulas/subtotal em
`p=5,13,17,29,37,41,53`. Ainda nao ha consolidacao do grau 4 total e `W_3`
segue sem validacao positiva.

Nota quarticas tamanho 24: S1-257 fechou as 17 orbitas quarticas de tamanho
24, cobrindo mais 408 termos. Resultado `PASSOU`: 7 orbitas valem
`(p-5)(p-7)`, 6 orbitas valem `2(p-4)(p-5)`, 3 orbitas valem `-6(p-5)` e uma
orbita isolada vale `-(p-3)(p-4)(p-5)`. O subtotal e
`-24(p-5)(p^2-26p+127)`. Junto com S1-256, 888/1001 termos quarticos estao
fechados como polinomios de borda. Ainda nao ha consolidacao do grau 4 total e
`W_3` segue sem validacao positiva.

Nota subtotal quartico 48+24: S1-258 consolidou as 27 orbitas fechadas em
S1-256/S1-257. Resultado `PASSOU`: cobertura `888/1001` termos e subtotal
`-24(p-5)(p^2-52p+273)`. A auditoria capturou e corrigiu um erro algebrico no
registro anterior de `S4_48`: a forma correta e `48(p-5)(13p-73)`, nao
`48(13p^2-158p+485)`. Ainda restam 13 orbitas quarticas e `W_3` segue sem
validacao positiva.

Nota quarticas tamanho 12: S1-259 fechou as 6 orbitas quarticas de tamanho 12,
cobrindo mais 72 termos. Resultado `PASSOU`: `S4_12=72(p-7)(p-5)` e a
cobertura acumulada `48+24+12` chegou a `960/1001` termos, com subtotal
`-24(p-49)(p-6)(p-5)`. Ainda restam 7 orbitas quarticas pequenas, totalizando
41 termos, e `W_3` segue sem validacao positiva.

Nota bloco quartico total: S1-260 fechou as 7 orbitas quarticas pequenas
restantes e consolidou todos os `1001/1001` termos de grau 4. Resultado
`PASSOU`: `B4=-33(p-5)(p^2-43p+224)`. As orbitas pequenas foram auditadas por
constancia em `p=5,13,17`; representantes e bloco total passaram em
`p=5,13,17,29,37,41`. Assim, os graus `0..4` de `M4` estao polinomiais; `W_3`
segue sem validacao positiva e qualquer residuo aritmetico deve ser procurado
em grau `>=5`.

Nota prefixo quartico c4: S1-261 comparou
`P4=C0+L_total+B2+B3+B4` com a tabela bruta S1-238. Resultado `PASSOU`: o novo
residuo `R_ge5=M4-P4` foi salvo em `resultados/prefixo_quartico_c4_gamma.csv`.
O gcd nao nulo caiu para `24`; `R_ge5` nao e universalmente divisivel por `48`,
por `p-5` nem por `(p-4)(p-5)`, e ainda muda de sinal. Isso impede impor uma
normalizacao de borda antes de testar fatores finos. `W_3` segue sem validacao
positiva.

Nota fatores do residuo ge5: S1-262 testou fatores finos de `R_ge5`. Resultado
`PASSOU`: gcd global, por sinal e por `c4=0/naozero` e sempre `24`; os unicos
fatores constantes universais testados sao `2`, `4`, `8`, `3` e `24`.
Nenhum fator de borda `p-a` nem par `(p-a)(p-b)` passa nas 37 linhas nao nulas.
Logo nao ha normalizacao de borda segura antes da classificacao de grau 5.
`W_3` segue sem validacao positiva.

Nota classificacao quintica c4: S1-263 particionou os `binom(14,5)=2002`
termos quinticos de `M4` em 68 orbitas sob `S4` e troca global `0<->1`.
Resultado `PASSOU`: histograma `{4:2, 6:3, 8:1, 12:4, 24:36, 48:22}` e
constancia por classe auditada em `p=5,13`. A classificacao foi salva em
`resultados/classificacao_quintica_c4_gamma.csv`. Ainda nao ha formulas de
grau 5 e `W_3` segue sem validacao positiva.

Nota classificacao cubica c4: S1-247 particionou os `binom(14,3)=364` termos
cubicos de `M4` em 18 orbitas sob `S4` e troca global `0<->1`. Resultado
`PASSOU`: multiplicidades `4:2, 8:1, 12:7, 24:5, 48:3`; valores constantes por
orbita foram auditados em `p=5,13,17`. A classificacao foi salva em
`resultados/classificacao_cubica_c4_gamma.csv`. Ainda nao ha formulas fechadas
para grau 3 e `W_3` segue sem validacao positiva.

Nota de rigor: a auditoria de promocao decidiu nao tratar a cadeia normalizada
como R3 homogenea antes da nota `v2`. A nota `v2` foi criada e validada, entao
o status operacional agora e: `S_512` bruto R3 local, incidencia `/40` R3
local, normalizacao/composicao final R3 local. A precedencia historica continua
aberta e separada.

### Incidencia `/40`

Status: fechada localmente por dupla contagem.

Resultado:

```txt
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Evidencia:

```txt
teorias/prova_incidencia_k5_fator_40_v1.md
validacoes/auditoria_incidencia_k5_fator_40.py
resultados/auditoria_incidencia_k5_fator_40.txt
```

Motivo: a prova conta incidencias `(aresta,K_5)` de dois modos. O red team
mostrou que `/20` dobra os casos nao nulos.

### Incidencia `/60`

Status: fechada localmente por dupla contagem.

Resultado:

```txt
K_6(P_p)=p(p-1)c_4(Gamma_e)/60.
```

Evidencia:

```txt
teorias/prova_incidencia_k6_fator_60_v1.md
validacoes/auditoria_incidencia_k6_fator_60.py
resultados/auditoria_incidencia_k6_fator_60.txt
```

Motivo: a prova conta incidencias `(aresta,K_6)` de dois modos. A auditoria
confirmou a igualdade em primos pequenos e incluiu contagem direta nao nula em
`p=97`.

## Bloqueado

### `c_6/W_3`

Status: bloqueado.

Motivo: o material `exploratorio_c6/` contem historico de sobreajuste e
retracoes. Nenhum valor de la deve ser usado como evidencia positiva sem
revalidacao propria.

Gates obrigatorios:

```txt
teorias/preparacao_c6_w3_bloqueada.md
SCHEDULER_PESQUISA.md - GATE DE TAUTOLOGIA
```

Antes de qualquer regressao/LLL/busca orbital:

1. Rodar detector de tautologia.
2. Separar campos polinomiais puros.
3. Auditar contra contagem bruta independente.
4. Mapear termos hipergeometricos para indices `X_k`.
5. Fixar normalizacao de `K_6` antes de comparar com `W_3`.

## Riscos Atuais

1. **Precedencia:** fontes primarias ainda nao estao totalmente auditadas.
2. **Normalizacao combinatoria para cliques maiores:** `/40` esta fechado para
   `K_5` e `/60` esta fechado para `K_6`; fatores para `K_7+` ainda nao estao
   definidos.
3. **Escopo:** resultados valem no lab para `p == 1 mod 4`.
4. **Dependencias:** se `J(p)=2u_p` for rebaixado, varios blocos com `u_p`
   devem ser reavaliados.
5. **Artefatos antigos:** alguns resultados `.txt` contem bytes nulos
   intercalados; scripts documentais devem normalizar leitura.

## Proxima Acao Recomendada

Derivar formulas das orbitas quarticas de maior impacto antes de qualquer
`X_k`, orbitas hipergeometricas e formas modulares. A normalizacao `/60`, a
tabela bruta de S1-238, o termo constante de S1-239, o bloco linear de S1-240,
a classificacao quadratica de S1-241, as formulas Q1..Q7 de S1-242/243, o
bloco `B2` de S1-244, a tabela residual de S1-245, o diagnostico de fatores
S1-246 e o fechamento cubico S1-247..S1-252 agora podem ser usados como gates
combinatorios. S1-253 isolou `R_ge4=M4-(C0+L+B2+B3)`; o novo residuo tem gcd
`48`, muda de sinal e ainda nao tem fator universal `(p-4)(p-5)`. S1-254
confirmou que nenhum fator de borda `p-a` ou par `(p-a)(p-b)` divide todos os
residuos nao nulos; S1-255 reduziu os 1001 termos quarticos a 40 orbitas;
S1-256 fechou as 10 orbitas de tamanho 48 como polinomios de borda; S1-257
fechou as 17 orbitas de tamanho 24; S1-258 consolidou a cobertura quartica de
888/1001 termos e corrigiu a algebra de `S4_48`; S1-259 elevou a cobertura para
960/1001 termos; S1-260 fechou o grau 4 total como
`B4=-33(p-5)(p^2-43p+224)`; S1-261 isolou `R_ge5` com gcd `24` e sem fator de
borda universal; S1-262 confirmou que nao ha fator fino de borda em `R_ge5`.
S1-263 classificou os `binom(14,5)=2002` termos quinticos em 68 orbitas.
S1-264 diagnosticou as 22 orbitas quinticas de tamanho 48: 12 fecham em
familias de borda (`(p-5)(p-7)` e `-6(p-5)`) com subtotal parcial
`288(p-5)(p-13)`. S1-265 ajustou as 10 remanescentes: 8 orbitas seguem
`2u_p-4p+26` e 2 orbitas seguem `-2(p-5)(u_p+2)`, com `p=53` como holdout.
S1-266 consolidou esse bloco como
`S5_48=96(3p^2-74p+319-2u_p(p-9))`, auditado por soma direta dos
representantes em `p=13,17,29,37,41,53`. S1-267 fechou experimentalmente as
36 orbitas quinticas de tamanho 24 por borda e `u_p`, com
`S5_24=96(4p^2-pu_p-71p+11u_p+273)`. S1-268 consolidou
`S5_48_24=96(7p^2-145p+592-3p u_p+29u_p)`, cobrindo `1920/2002` termos
quinticos. S1-269 fechou as 4 orbitas quinticas de tamanho 12 por borda e
`u_p`, com `S5_12=24(p^2-14p+4u_p+57)`. S1-270 passou com
`S5_48_24_12=24(29p^2-12p u_p-594p+120u_p+2425)`, cobrindo `1968/2002`
termos, por soma direta em `p=13,17,29,37,41` e composicao de subtotais
auditados para `p=53` por limite de tempo. S1-271 fechou as 6 orbitas pequenas
finais e consolidou o bloco quintico total:
`B5=12(p^2u_p+58p^2-33p u_p-1198p+264u_p+4912)`. Nenhum termo `T5` foi
necessario no grau 5. S1-272 comparou o prefixo
`P5=C0+L+B2+B3+B4+B5` contra `M4` bruto e isolou `R_ge6`: gcd nao nulo `24`,
divisibilidade por `24` verdadeira, divisibilidade por `48`, `p-5` e
`(p-4)(p-5)` falsa. O primeiro residual nao zero ocorre em `p=13`, enquanto o
primeiro `c4` nao zero da tabela e `p=97`, o que marca uma anomalia de borda a
ser explicada antes de qualquer claim de `W_3`. S1-273 testou fatores finos de
`R_ge6`: gcd global/por sinal/por `c4=0/naozero` igual a `24`, exceto o
subestrato pequeno `c4=0` negativo com gcd `72`; nenhum fator de borda `p-a` ou
par `(p-a)(p-b)` sobreviveu em estratos robustos. O proximo passo e separar a
parte de `R_ge6` explicavel pelo estrato `c4=0` antes de classificar termos
sexticos. S1-274 testou essa rota e decidiu contra uma subtracao ajustada:
modelos constante, linear e quadratico em `1,p,u_p,p^2,pu_p,u_p^2` falharam em
holdout `0/10` no estrato `c4=0`. S1-275 classificou os
`binom(14,6)=3003` termos sexticos por orbitas sob `S4` e troca global
`0<->1`: foram `96` orbitas com histograma
`{1:1,4:1,6:3,8:2,12:11,24:38,48:40}`, e a constancia por classe passou em
`p=5,13`. S1-276 diagnosticou as 40 orbitas sexticas de tamanho `48`: todas
encaixaram em familias baseline com holdout `p=53` (`9` orbitas
`(p-5)(p-7)`, `14` orbitas `-6(p-5)`, `13` orbitas `2u_p-4p+26`, `2` orbitas
`-2(p-5)(u_p+2)`, `2` orbitas `4u_p-2p+22`). Nao apareceu familia nova nesse
bloco. S1-277 consolidou esse subtotal como
`S6_48=48(9p^2-4p u_p-256p+54u_p+1157)`, auditado em
`p=13,17,29,37,41,53`. O residuo parcial `R_ge7_parcial=R_ge6-S6_48` ainda
tem gcd `24` e sinais mistos, entao o bloco de tamanho `48` remove parte do
residuo mas nao isola estrutura nova. S1-278 diagnosticou as 38 orbitas
sexticas de tamanho `24`: todas fecharam em familias baseline com holdout
`p=53` (`12` orbitas `(p-5)(p-7)`, `12` orbitas `-6(p-5)`, `3` orbitas
`2(p-4)(p-5)`, `1` orbita `2u_p-4p+26`, `5` orbitas
`-2(p-5)(u_p+2)`, `5` orbitas `4u_p-2p+22`). S1-279 consolidou
`S6_24=24(18p^2-10p u_p-304p+72u_p+1136)`, auditado em
`p=13,17,29,37,41,53`. O residuo acumulado apos `S6_48+S6_24` ainda tem gcd
`24` e sinais mistos. S1-280 consolidou o subtotal acumulado `48+24`; a
formula inicialmente planejada com constante `+4600` falhou por diferenca
constante `-27600`, e a auditoria corrigiu para
`S6_48_24=24(36p^2-18p u_p-816p+180u_p+3450)`, que passou em
`p=13,17,29,37,41,53`. S1-281 diagnosticou as 11 orbitas sexticas de tamanho
`12`: todas fecharam em baseline com holdout `p=53` (`3` orbitas
`(p-5)(p-7)`, `4` orbitas `-6(p-5)`, `1` orbita `2(p-4)(p-5)`, `2` orbitas
`3(p-3)(p-5)`, `1` orbita `4u_p-2p+22`). S1-282 consolidou
`S6_48_24_12=12(83p^2-36p u_p-1760p+364u_p+7277)`, auditado em
`p=13,17,29,37,41,53`, cobrindo `2964/3003` termos sexticos. O residuo parcial
apos esses blocos ainda tem gcd `24` e sinais mistos. S1-283 diagnosticou as
7 orbitas sexticas pequenas (`39` termos): todas fecharam em baseline com
holdout `p=53` (`1` orbita `-6(p-5)`, `1` orbita `2(p-4)(p-5)`, `2` orbitas
`2u_p(p-4)(p-5)`, `2` orbitas `3(p-3)(p-5)`, `1` orbita `4u_p-2p+22`). O
S1-284 consolidou o bloco sextico total:
`B6=6(3p^2u_p+174p^2-99p u_p-3594p+792u_p+14736)`, auditado em
`p=13,17,29,37,41,53`. O novo residuo `R_ge7=M4-P6` ficou nao nulo nas 6
linhas auditadas, com gcd `96` e sinais mistos. S1-285 testou fatores finos:
o fator de borda `p-5` divide todos os residuos da amostra, nenhum par
`(p-a)(p-b)` sobrevive no range `[-20,80]`, e `gcd(R_ge7/(p-5))=8`. Os
aliases `p-33,p-49,p-77` sao tratados como frageis ate ampliacao. O proximo
passo e reparametrizar `R_ge7/(p-5)`; `W_3` continua sem validacao positiva.
S1-286 executou essa reparametrizacao: `R_ge7/(p-5)` tem gcd `8`, mas
`E7=R_ge7/(8(p-5))` tem gcd `1`; `(p-5)^2` falha; a base
`[1,p,u,p^2,pu]` falha em `6/6` leave-one-out; a quadratica total em
`[1,p,u,p^2,pu,u^2]` e apenas interpolacao de seis pontos. A conclusao e
`borda parcial`, nao formula subtraivel. O proximo passo e classificar grau
`7` por orbitas; `W_3` continua sem validacao positiva.
S1-287 classificou os `3432` termos de grau `7` em `108` orbitas sob `S4` e
troca global `0<->1`, com histograma `{8:6,12:18,24:36,48:48}`; as orbitas
foram completas e constantes em `p=5,13`. Em `p=13`, `108/108` classes foram
divisiveis por `p-5`, mas isso fica como diagnostico local. Proximo passo:
diagnosticar as orbitas setimas de tamanho `48`; `W_3` continua bloqueado.
S1-288 diagnosticou as `48` orbitas setimas de tamanho `48`: `34` encaixaram
em baseline conservador com holdout `p=53`, `14` ficaram
`SEM_AJUSTE_BASELINE`, e `40/48` falharam divisibilidade por `p-5` quando
testadas em todos os seis primos. Portanto, a leitura orbital forte do fator
`p-5` foi refutada nesse bloco; o fator fica como cancelamento agregado, nao
como fator universal por orbita. Proximo passo: tamanho `24`; `W_3` continua
bloqueado.
S1-289 diagnosticou as `36` orbitas setimas de tamanho `24`: `24` encaixaram
em baseline conservador com holdout `p=53`, `12` ficaram
`SEM_AJUSTE_BASELINE`, e `23/36` falharam divisibilidade por `p-5` em todos
os seis primos. Isso reforca que `p-5` nao e fator orbital geral nas camadas
grandes. Proximo passo: tamanho `12`; `W_3` continua bloqueado.
S1-290 diagnosticou as `18` orbitas setimas de tamanho `12`: `12` encaixaram
em baseline conservador com holdout `p=53`, `6` ficaram
`SEM_AJUSTE_BASELINE`, e `12/18` falharam divisibilidade por `p-5` em todos
os seis primos. O padrao confirma baseline parcial e fator `p-5` nao orbital
geral. Proximo passo: tamanho `8`; `W_3` continua bloqueado.
S1-291 diagnosticou as `6` orbitas setimas de tamanho `8`: `3` encaixaram
em baseline conservador com holdout `p=53`, `3` ficaram
`SEM_AJUSTE_BASELINE`, e `3/6` falharam divisibilidade por `p-5` em todos os
seis primos. Todos os tamanhos setimos agora foram diagnosticados; proximo
passo: consolidar por tamanhos antes de qualquer subtotal. `W_3` continua
bloqueado.
S1-292 consolidou os quatro diagnosticos setimos: `108` orbitas totais,
`73` com baseline, `35` `SEM_AJUSTE_BASELINE`, `78` falhas de `p-5`, e `5`
vetores sem-baseline recorrentes. O vetor dominante
`(-48,312,-912,2112,-600)` aparece em `11` classes e em todos os tamanhos.
Proximo passo: auditar esses vetores recorrentes antes de qualquer subtotal
setimo. `W_3` continua bloqueado.
S1-293 auditou o vetor dominante `(-48,312,-912,2112,-600)`: ele aparece em
`11` classes, com distribuicao `{48:1,24:3,12:4,8:3}` e peso orbital total
`192`. O valor individual falha `p-5` em `p=41`, mas a contribuicao ponderada
por tamanho orbital e divisivel por `p-5` nos seis primos auditados. O ajuste
LOO dos valores ponderados normalizados falhou em `6/6`, entao nao ha formula
promovida. Proximo passo: auditar os demais vetores recorrentes sem baseline.
`W_3` continua bloqueado.
S1-294 auditou todos os `5` vetores recorrentes `SEM_AJUSTE_BASELINE` do grau
`7`: o total sem-baseline e `35` classes, peso orbital total `1056`, e a
restauracao ponderada de `p-5` nao e geral. Apenas `2/5` vetores fecham em
todos os seis primos; `3/5` falham em `p=41`, e o agregado ponderado
sem-baseline tambem falha em `p=41` com residuo `24 mod 36`. Proximo passo:
isolar a falha `p=41` e testar cancelamento com baseline antes de subtotal
setimo. `W_3` continua bloqueado.
S1-295 isolou a falha `p=41`: as `73` orbitas baseline somadas tem residuo
`0 mod 36`, as `35` sem-baseline tem residuo `24 mod 36`, e o total das `108`
orbitas setimas tambem falha com residuo `24 mod 36`. Portanto nao ha
complemento baseline no diagnostico atual. Proximo passo: red team do dado
`p=41`, recomputando diretamente as classes responsaveis antes de qualquer
subtotal setimo. `W_3` continua bloqueado.
S1-296 fez red team direto de `p=41` nos `35` representantes sem-baseline:
sanity Legendre passou, nao houve divergencia contra CSVs, os tamanhos
orbitais dos representantes bateram, e o residuo ponderado `8448 mod 36 = 24`
foi reproduzido. Logo a falha nao e erro simples de CSV. Proximo passo:
auditar constancia por membros orbitais em `p=41`; se passar, testar
cancelamento com grau `8+`. `W_3` continua bloqueado.
S1-297 auditou constancia orbital em `p=41`: os `1056` membros das `35`
orbitas sem-baseline foram avaliados por padroes de sinais, sem divergencias
de tamanho, CSV ou valor por membro. O residuo `8448 mod 36 = 24` foi
reproduzido. Portanto a falha nao e erro de constancia orbital; o proximo passo
e testar se grau `8+` cancela o residuo setimo. `W_3` continua bloqueado.
S1-298 mediu diretamente os graus em `p=41`: `grau7=-147648` tem residuo
`24 mod 36`, `grau8=-129192` tem residuo `12 mod 36`, e `grau7+grau8` fecha
modulo `36`. A cauda `8..14` tambem tem residuo `12`, entao
`grau7+cauda8_14` fecha. Isso apoia a leitura local de corte por grau, mas nao
prova padrao geral. Proximo passo: repetir em `p=13,17,29,37,41,53`.
`W_3` continua bloqueado.
S1-299 repetiu a decomposicao por grau em `p=13,17,29,37,41,53`: `grau7+grau8`
fecha modulo `p-5` em todos os seis primos, assim como `grau7+cauda8_14` e a
soma de todos os graus positivos. Apenas `p=41` apresentou residuos
individuais nao nulos (`grau7=24`, `grau8=12` modulo `36`). Proximo passo:
buscar explicacao elementar por graus/complementos antes de qualquer formula.
`W_3` continua bloqueado.
S1-300 expressou `e_7+e_8` por padroes elementares `(zeros, negativos)`: o
fechamento modulo `p-5` foi reproduzido nos seis primos sem usar CSVs ou
orbitas. Em `p=13,17,29` o fechamento ocorre padrao a padrao; em
`p=37,41,53` depende de cancelamento entre padroes. Proximo passo: provar ou
refutar a congruencia das contagens de padroes. `W_3` continua bloqueado.
S1-301 testou explicacoes simples para os cancelamentos entre padroes: a soma
residual zero foi reproduzida, mas involucoes simples globais sao
insuficientes. `p=41` fecha por `n -> 15-n`; `p=37` e `p=53` exigem
agrupamentos pequenos nao canonicos. Proximo passo: ampliar a amostra de
primos antes de tentar prova de congruencia das contagens. `W_3` continua
bloqueado.
S1-302 ampliou a amostra para o primeiro primo maior planejado e encontrou um
contraexemplo experimental: em `p=61`, com sanity `D4` aprovado, `e7_res=40`,
`e8_res=0` e `e7+e8_res=40 mod 56`. Portanto o fechamento uniforme de
`e7+e8` modulo `p-5`, inferido dos seis primos iniciais, nao pode ser usado
como fato. Proximo passo: contra-auditar `p=61` por caminho independente antes
de interpretar a falha ou testar `73/89`. `W_3` continua bloqueado.
S1-303 contra-auditou `p=61` por soma direta dos coeficientes elementares:
`d4_count=10923024`, `d4_ok=True`, `direct_pattern_match=True` e
`previous_csv_mismatches=[]`. O contraexemplo foi confirmado:
`grau7_res=40`, `grau8_res=0`, `e7+e8_res=40 mod 56`. Tambem foi observado
que a soma de todos os graus positivos fecha `0 mod 56`, enquanto
`e7+cauda8_14` nao fecha (`24 mod 56`). Portanto o problema e o recorte por
grau, nao a massa total. Proximo passo: classificar excecoes e agregados
corretos em `73/89` incrementalmente. `W_3` continua bloqueado.
S1-304 mediu `p=73` e `p=89`: o recorte `e7+e8` falhou de novo
(`40 mod 68` e `60 mod 84`), mas a soma positiva total fechou em ambos
(`all_positive_res=0`). Com S1-303, o agregado sobrevivente nos primos maiores
e `sum_{d>=1} e_d`, nao `e7+e8`. Proximo passo: testar a identidade elementar
`sum_{d>=1} e_d=prod_i(1+s_i)-1` por estratos de zeros/negativos. `W_3`
continua bloqueado.
S1-305 explicou esse agregado sobrevivente como tautologico na faixa testada:
em `p=61,73,89`, todos os padroes tem `zeros=0` e `negs>0`, entao
`prod_i(1+s_i)-1=-1` ponto a ponto e
`sum_{d>=1}e_d=-|D4|=-(p-2)(p-3)(p-4)(p-5)`. Portanto o fechamento da soma
positiva total tambem nao e sinal modular nesses primos; e efeito de dominio
enquanto `c4(Gamma_e)=0`. Proximo passo: testar `p=97`, primeira escala com
`c4(Gamma_e)>0`, usando contagem/incidencia ja existente. `W_3` continua
bloqueado.
S1-306 testou `p=97`, primeira escala com `c4(Gamma_e)>0`: `c4=70`,
`N_all_positive=24*c4=1680`, `|D4|=76405080`, e
`2^14*N_all_positive-|D4|` tem residuo `8 mod 92`. Logo o produto global
falha quando ha tuplas all-positive. Conclusao operacional: `e7+e8` falha em
primos maiores e `sum_{d>=1}e_d` so fechava por faixa vazia. Proximo passo:
pivotar e definir novo criterio estrutural que sobreviva a `p=97`. `W_3`
continua bloqueado.
S1-307 consolidou o pivot em `teorias/pivot_e7_produto_global_pos_p97_v1.md`.
Novo gate operacional: qualquer agregado futuro deve ser testado em
`p=61,73,89,97` e declarar dependencia de `|D4|` e `c4(Gamma_e)`. `e7+e8`
fica refutado nos holdouts maiores; `sum_{d>=1}e_d` fica classificado como
tautologico em `c4=0` e falso em `p=97`. Proximo passo: auditar apenas
agregados corrigidos por partes triviais, sem `X_k/W_3`.
S1-308 auditou as correcoes globais obvias em
`teorias/auditoria_agregados_corrigidos_triviais_v1.md`. Resultado: PIVOT.
`sum_positive+|D4|` falha em `p=97` com residuo `8`; remover tambem a massa
all-positive zera por identidade; remover so a massa all-positive resta
`-|D4|`, divisivel por construcao. Nenhum candidato global corrigido produz
residuo nao trivial. A fila passa para estratos/graus nao globais (S1-309);
`X_k/W_3` continuam bloqueados.
S1-310 gerou a tabela granular `p=97` em
`resultados/granular_p97_estratos_sinais.csv`: `d4_ok=True`, `pattern_count=15`,
`N_all_positive=1680`, `grau7_res=68`, `grau8_res=48`, `e7+e8_res=24`,
`sum_positive_res=8` e `produto_formula_res=8`. Com isso, S1-309 foi
reexecutada no gate completo `61/73/89/97`: os cinco agrupamentos simples por
`(zeros,negs)` falham em `29/29` linhas. Proximo passo: testar graus/caudas
no gate completo (S1-311), ainda sem `X_k/W_3`.
