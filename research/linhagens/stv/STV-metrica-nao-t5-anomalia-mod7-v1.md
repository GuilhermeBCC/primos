---
id: STV-metrica-nao-t5-anomalia-mod7-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/metrica_nao_t5_anomalia_mod7_v1.md`
> - **digest da origem:** `546593bf826f56af…`
> - **o original declara:** *"Status: Decisao de red team: nenhuma metrica nao-`T5` admissivel foi fixada nesta"* · *"Nivel de Rigor: R1 documental/metodologico."* · *"status: INCONCLUSIVO"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_metrica_nao_t5_anomalia_mod7.py

---
# Metrica nao-`T5` para Anomalia Mod 7

## Autor

Guilherme Farias Lima

## Status

Decisao de red team: nenhuma metrica nao-`T5` admissivel foi fixada nesta
sessao.

## Nivel de Rigor

R1 documental/metodologico.

## Objetivo

Reavaliar se a anomalia mod 7 ainda pode ser usada como motivacao depois que a
metrica:

```txt
residuo_T5_mod7 = T5/p residualizado por OLS(1, 1/p, u/p)
```

falhou no red team:

```txt
eta2_mod7=0.03261406
shuffle_eta2_range=[0.00468462, 0.09248388]
mod7_acima_shuffle_max=False
```

## Restricao Central

Uma metrica alternativa nao pode ser apenas reparametrizacao linear de `T5`
apos controlar `p` e `u`.

As seguintes candidatas sao vetadas:

```txt
S_512
c_3(Gamma)
K_5(P_p)
K_4(G_2(p))
```

Motivo:

```txt
S_512 = p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p)
c_3(Gamma)=S_512/3072
K_5(P_p)=p(p-1)S_512/122880
K_4(G_2(p))=(p-1)S_512/24576
```

Logo, depois de controlar `p` e `u`, todas preservam a mesma informacao de
`T5`. Usar qualquer uma delas como "nao-`T5`" seria tautologico.

## Candidata Externa Testada

A rota de irregularidade de `Gamma` testou:

```txt
variancia de graus internos
variancia de vizinhos comuns em pares adjacentes
variancia de vizinhos comuns em pares nao-adjacentes
suportes dessas distribuicoes
coordenada transversal K14 + 6*K14_plus_edge - 2*K23
```

Resultado:

```txt
status: INCONCLUSIVO
```

Nenhuma metrica simples fechou exatamente em `p,u,T5` fora da amostra, e a
coordenada transversal segue sem interpretacao. Isso nao fornece uma metrica
mod 7 pronta; fornece apenas uma direcao futura.

## Criterio de Morte Aplicado

**Hipotese avaliada:** existe uma anomalia mod 7 aproveitavel para guiar
`c_6/W_3`.

**Criterio de morte local:** abandonar a anomalia como motivacao ativa se:

1. a unica metrica validada usa `T5` e falha contra shuffle;
2. as candidatas derivadas de `S_512/c_3/K_5/K_4(G_2)` sao equivalentes a `T5`;
3. nao ha metrica independente com predicao testavel e criterio de sucesso.

Os tres itens sao satisfeitos no estado atual do lab.

## Decisao

Conclusao permitida:

```txt
A anomalia mod 7 deve ser abandonada como motivacao ativa no scheduler ate que
surja uma metrica independente de T5 com predicao testavel.
```

Conclusao proibida:

```txt
Nao existe fenomeno mod 7 em nenhuma camada.
```

O red team refuta apenas o uso atual da anomalia como guia de pesquisa. Nao
prova ausencia global de fenomenos mod 7.

## Proximo Passo

Remover a anomalia mod 7 da fila ativa e avançar para os gates de `c_6/W_3`:

```txt
1. Mapear qualquer formula futura para indices `X_k`;
2. aplicar detector de tautologia antes de regressao/LLL/orbitas;
3. exigir contagem bruta independente antes de promover qualquer candidato.
```

## Validacao

- Arquivo: `validacoes/auditoria_metrica_nao_t5_anomalia_mod7.py`
- Resultado: `resultados/auditoria_metrica_nao_t5_anomalia_mod7.txt`
- Status esperado: `PASSOU`
