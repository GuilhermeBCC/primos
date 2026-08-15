---
id: STV-contrato-indices-xk-c6-w3-v1
tipo_documento: governanca.protocolo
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/contrato_indices_xk_c6_w3_v1.md`
> - **digest da origem:** `393652383cd65bf6…`
> - **o original declara:** *"Status: Gate operacional. Nao valida `W_3`."* · *"Nivel de Rigor: R1 metodologico."*

---
# Contrato de Indices `X_k` para `c_6/W_3`

## Autor

Guilherme Farias Lima

## Status

Gate operacional. Nao valida `W_3`.

## Nivel de Rigor

R1 metodologico.

## Objetivo

Definir o formato minimo para qualquer termo hipergeometrico futuro de
`c_6/W_3` antes de aplicar orbitas de McCarthy-Springfield.

Este contrato existe para impedir que uma lista de parametros `3F2`, uma
regressao ou um output antigo de `exploratorio_c6/` seja tratado como mapa
matematico.

## Decisao Atual

Nao ha, no estado atual, formula positiva de `c_6/W_3` admitida para mapa em
`X_k`.

Os artefatos antigos abaixo ficam explicitamente **nao admitidos** como mapa:

```txt
exploratorio_c6/c6_paley_modular_report.md
exploratorio_c6/generalizacao_ck.md
exploratorio_c6/w3_anatomy.md
exploratorio_c6/codigo/stepwise_selection_hyp.py
exploratorio_c6/codigo/test_cross_modular_regression.py
```

Motivo: eles contêm linguagem de ajuste exato, modularidade ou `3F2` antes dos
gates atuais de tautologia, normalizacao propria, contagem bruta e separacao de
features. Eles podem servir como historico de erro, nao como evidencia positiva.

## Definicao de `X_k`

Usar exatamente a definicao ja validada em `teorias/orbitas_3f2_mapa_v1_beta.md`:

```txt
X_k = {(t1,t2,t3,t4,t5) in (Z/kZ)^5 :
       t1,t2,t3 != 0,
       t4,t5 notin {t1,t2,t3},
       t1+t2+t3 != t4+t5}.
```

Cada quintuplo deve representar um termo:

```txt
3F2(t1,t2,t3; t4,t5 | 1)_{q,k}
```

com todos os expoentes reduzidos modulo `k`.

## Checklist de Admissao de Termo

Um termo futuro so entra no mapa se vier com:

```txt
id_termo:
origem_combinatoria:
expressao_bruta:
mudanca_de_variaveis:
k:
quintuplo_Xk:
verificacao_quintuplo_em_Xk:
normalizacao_multiplicativa:
casos_de_borda_removidos:
termos_polinomiais_subtraidos:
relacao_com_c4_Gamma_e:
relacao_com_K6:
status_tautologia:
status_contagem_bruta:
status_red_team:
```

Campos obrigatorios:

1. `origem_combinatoria`: deve apontar para soma em `c_4(Gamma_e)`, nao para
   regressao de `W_3`.
2. `mudanca_de_variaveis`: deve mostrar como a soma bruta vira quintuplo.
3. `quintuplo_Xk`: deve passar no predicado `X_k`.
4. `normalizacao_multiplicativa`: deve declarar o fator entre soma bruta,
   `c_4(Gamma_e)` e `K_6`.
5. `casos_de_borda_removidos`: deve listar diagonais, zeros e termos onde
   caracteres ficam triviais.
6. `status_tautologia`: deve citar detector ou prova de nao-polynomialidade.
7. `status_contagem_bruta`: deve comparar contra contagem direta pequena.

Sem esses campos, o termo permanece R0 e nao pode ser orbitado.

## Mapa Atual

```txt
termos_admitidos: 0
motivo: nenhuma formula futura de c_6/W_3 foi derivada a partir de c_4(Gamma_e)
        com mudanca de variaveis, bordas e normalizacao documentadas.
```

Este resultado negativo e intencional: a infraestrutura `X_k` esta pronta, mas
nao ha termo de `c_6/W_3` que tenha passado pelos gates.

## Controles Obrigatorios Antes de Orbitas

1. Rodar ou citar `validacoes/auditoria_incidencia_k6_fator_60.py`.
2. Rodar ou citar o detector de tautologia para qualquer serie candidata.
3. Separar a parte polinomial em `p` e os termos herdados de `u,T5`.
4. Exigir mais observacoes do que features em qualquer teste exploratorio.
5. Proibir uso de anomalia mod 7 como motivacao ativa.

## Red Team

**Hipotese avaliada:** "um candidato antigo de `W_3` pode ser enviado para
orbitas `X_k`".

**Possivel contraexemplo:** os candidatos antigos ajustam 34 features em 34
primos ou usam newforms/`3F2` como features de regressao; isso nao produz
mudanca de variaveis combinatoria.

**Risco de artefato:** alto se os quintuplos vierem de stepwise regression.

**Metrica mede o avanco real?** Nao, se a metrica for erro de regressao. Sim
apenas se houver igualdade contra contagem bruta de `c_4(Gamma_e)`.

**Explicacao alternativa:** sobreajuste por features demais.

**Conclusao:** manter mapa vazio ate surgir derivacao combinatoria.

## Criterio de Sucesso Futuro

Um primeiro termo sera aceito se:

```txt
quintuplo in X_k: PASSOU
normalizacao /60: PASSOU
contagem bruta: PASSOU
tautologia: PASSOU
red team de sobreajuste: PASSOU
```

## Criterio de Morte

Abandonar uma candidata se:

1. nao houver mudanca de variaveis para quintuplo `X_k`;
2. depender de `features >= observacoes`;
3. sobreviver em `p` nao-primo como identidade formal sem conteudo aritmetico;
4. falhar contra contagem direta pequena de `c_4(Gamma_e)` ou `K_6`.

## Validacao

- Arquivo: `validacoes/auditoria_contrato_indices_xk_c6_w3.py`
- Resultado: `resultados/auditoria_contrato_indices_xk_c6_w3.txt`
- Status esperado: `PASSOU`

## Proximo Passo

Construir uma tabela de `c_4(Gamma_e)` em mais primos, com `K_6` normalizado por
`/60`, antes de derivar qualquer residuo candidato.
