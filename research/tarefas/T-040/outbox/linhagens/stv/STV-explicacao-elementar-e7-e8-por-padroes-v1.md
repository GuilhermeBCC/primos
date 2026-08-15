---
id: STV-explicacao-elementar-e7-e8-por-padroes-v1
tipo_documento: avaliacao.veredito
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/explicacao_elementar_e7_e8_por_padroes_v1.md`
> - **digest da origem:** `a72057ae1c53fb06…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R2 computacional local"* · *"Status: `PASSOU`."*

---
# Explicacao elementar para o fechamento e7 + e8 por padroes

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

A S1-299 mostrou que a soma dos graus `7+8` dos `14` fatores fecha modulo
`p-5` nos seis primos auditados. Esta nota testa uma explicacao elementar:
expressar `e_7+e_8` apenas pela contagem de padroes de sinais
`(zeros, negativos)` em cada ponto de `D_4`.

## Hipotese

Se o fechamento `grau7+grau8` e elementar, entao a contribuicao de
`e_7+e_8` deve ser explicavel por coeficientes combinatorios dos padroes
`(zeros, negativos)`, sem usar orbitas, familias baseline, `X_k` ou `W_3`.

## Predicao

Para cada primo auditado:

- agrupar pontos de `D_4` pelo par `(z,n)`, onde `z` e o numero de fatores
  nulos e `n` o numero de fatores negativos;
- calcular o coeficiente local `K_{z,n}=e_7+e_8` para qualquer vetor de sinais
  com esse padrao;
- somar `count(z,n) * K_{z,n}`;
- testar se cada padrao fecha individualmente modulo `p-5` ou se ha
  cancelamento entre padroes.

## Criterio de Sucesso

A auditoria passa se reproduzir o fechamento `e_7+e_8 == grau7+grau8` nos seis
primos e classificar o mecanismo como padrao-a-padrao ou cancelamento entre
padroes.

## Criterio de Fracasso

Falhar se a soma por padroes divergir dos totais por grau da S1-299, se algum
sanity check de `D_4` falhar, ou se uma formula for promovida sem prova.

## Validacao Computacional

- Arquivo: `validacoes/explicacao_elementar_e7_e8_por_padroes.py`
- Entrada: definicoes locais dos `14` fatores e dominio `D_4`
- Saida: `resultados/explicacao_elementar_e7_e8_por_padroes.txt` e
  `resultados/e7_e8_por_padroes.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A validacao reproduziu `e_7+e_8` nos seis primos auditados e classificou o
mecanismo:

- `e7e8_all=True`;
- `patternwise_all=False`;
- resultado: `fechamento_por_cancelamento_entre_padroes`.

Por primo:

```txt
p=13: padrao_a_padrao
p=17: padrao_a_padrao
p=29: padrao_a_padrao
p=37: cancelamento_entre_padroes
p=41: cancelamento_entre_padroes
p=53: cancelamento_entre_padroes
```

Conclusao conservadora: o fechamento de `e_7+e_8` modulo `p-5` e visivel
apenas com dados elementares de sinais `(zeros, negativos)`, sem orbitas,
baseline, `X_k` ou `W_3`. Contudo, para `p=37,41,53`, ele nao fecha padrao a
padrao; depende de cancelamento entre contagens de padroes. O proximo passo e
tentar provar a congruencia dessas contagens modulo `p-5`.

## Red Team

- Mesmo se fechar por padroes em seis primos, isso nao prova uma lei geral.
- Como o fechamento depende de cancelamento entre padroes em parte da amostra,
  a explicacao ainda e experimental.
- `X_k` e `W_3` continuam bloqueados.
