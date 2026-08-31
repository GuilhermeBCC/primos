---
id: STV-template-proposta
tipo_documento: governanca.template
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/pesquisa/propostas/TEMPLATE-proposta.md`
> - **digest da origem:** `ec1490ff3cce8443…`
> - **o original declara:** *"Status: rascunho | em revisao | na fila | em execucao | concluida | retirada"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# P-XXX. Titulo da proposta

Status: rascunho | em revisao | na fila | em execucao | concluida | retirada
Classe: R1 | R2 | R3
Custo estimado: (ciclos / limite computacional)
Nota de origem: N-XXX

## Hipotese-alvo

Qual hipotese de `hipoteses.md` esta em teste (ou nova hipotese proposta).

## Modelos rivais

Obrigatorio incluir o modelo nulo (Artigo 3).

1. **Candidato**: formula ou regra explicita.
2. **Nulo**: transiente da assintotica conhecida, sem termo novo.
3. (outros rivais, se houver)

## Desenho do experimento

- scripts a usar/criar (permanentes, nao os do scratch);
- parametros exatos (limites, janelas, replicas, seed);
- quais metricas o JSON de resultado deve conter (nomes exatos).

## Faixas contaminadas

Faixas de dados tocadas na exploracao de origem. O criterio DEVE ser
avaliado fora delas ou contra oraculos independentes (nulos, teoria,
oraculo exato).

## Relacao com a literatura

A forma funcional testada e conhecida? Referencias. Postura padrao:
presumir redescoberta (Artigo 5).

## Analise de erro numerico prevista

Como o Artigo 4 sera cumprido (faixa do oraculo exato, margem esperada).

## Criterios (escrito EXCLUSIVAMENTE pelo revisor adversarial)

```json criterios
{
  "proposta": "P-XXX",
  "regras": [
    {
      "id": "r1",
      "descricao": "vitoria preditiva sobre o nulo",
      "metrica": "erroPreditivoCandidato",
      "comparador": "<=",
      "referencia": "erroPreditivoNulo",
      "fator": 0.8
    },
    {
      "id": "r2",
      "descricao": "estatistica real alem do percentil 99 dos nulos Cramer",
      "metrica": "percentilContraNulosCramer",
      "comparador": ">=",
      "valor": 99
    }
  ]
}
```

Comparadores aceitos: `<`, `<=`, `>`, `>=`, e as variantes `abs<`, `abs<=`,
`abs>`, `abs>=` (aplicam valor absoluto ao observado). Cada regra usa
`valor` (constante) ou `referencia` (outra metrica) com `fator` opcional.

## Parecer do revisor adversarial

(defeitos procurados, severidade dos criterios, aprovacao ou devolucao)

## Veredito

(preenchido apos `npm run research:veredito`; caminho do arquivo de veredito)
