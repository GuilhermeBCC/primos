# <PREFIXO>-P-NNN. <Título da proposta>

Status: rascunho | pre-parecer | em revisao | aceita | em execucao | concluida | retirada
Classe de refutação: D1 | D2 | D3
Classe de afirmação: PREDICAO | ESTIMATIVA | DEMONSTRACAO
Nível de rigor atual: R1 | R2 | R3 | R4
Custo estimado: <ciclos, escala e limite computacional>
Linhagem: L-NNN
Tentativa: 1/2 | 2/2 | não consome
Nota de origem: N-NNN

## Portão de precedência e retratações

- `STATE.md`, `RETRACTIONS.md` e `REGISTRY.md` consultados em:
- termos exatos buscados:
- claims confirmados relacionados: nenhum | C-NNN
- claims retratados/contestados relacionados: nenhum | R-NN/C-NNN
- cláusulas já cobertas que NÃO serão re-pesquisadas:
- ausências: <não encontrar precedente não prova originalidade>

## Hipótese-alvo

Qual hipótese de `hipoteses.md` está em teste. Para DEMONSTRACAO, enuncie a
proposição, hipóteses formais e domínio exato.

## Predição ou conclusão formal pretendida

## Modelos rivais / vias independentes

- **PREDICAO:** candidato + pelo menos dois nulos distintos pelo que preservam.
- **ESTIMATIVA:** pelo menos dois métodos independentes e critério de convergência.
- **DEMONSTRACAO:** prova principal + auditoria/prova independente; declare gates
  estatísticos `N/A` com justificativa, nunca invente uma distribuição nula.

## Pré-mortem

- motivo mais provável de falha:
- confundidor mais perigoso:
- artefato semântico/numerico provável:
- observação que mataria a linhagem:

## Desenho da confirmação ou auditoria formal

- scripts permanentes em `<lab>/codigo/` e suas versões/hashes;
- parâmetros exatos, faixas, réplicas e seeds;
- ordem barato → caro e checkpoints por célula;
- ground truth executado no início do mesmo programa;
- artefatos e comandos reproduzíveis;
- para DEMONSTRACAO: lemas, dependências e pontos de auditoria independentes.

## Definições das métricas

| nome exato no JSON | definição/fórmula | unidade | domínio | fonte/hash | margem |
|---|---|---|---|---|---|

Cada métrica usada nos critérios deve existir nesta tabela. A margem declara
`relativa | absoluta | padronizada`; alvo zero exige tolerância absoluta explícita.

## Faixas contaminadas e holdout

- contaminadas pela exploração:
- limpas autorizadas para confirmação:
- proibidas:
- domínio de validade e razão `ponto/fronteira` a emitir:

## Relação com a literatura

- fontes primárias:
- classificação esperada: conhecido | adjacente | aparentemente novo
- teto de recompensa:

## Ground truth, erro numérico e controles

- ground truth e tolerâncias:
- oráculo exato e margem de ponto flutuante:
- acumulação ingênua × compensada:
- nulos e invariantes preservadas:
- >=20 seeds; >=100 realizações se o critério exigir p99 empírico:
- shuffle/jitter/binning quando aplicável:
- null-como-real com seeds disjuntos:
- gate de tautologia/semântica:

## Critérios

> Bloco escrito EXCLUSIVAMENTE pelo revisor adversarial. O diretor deixa o
> bloco sem regras no rascunho. O revisor confere no código os nomes exatos das
> métricas e não altera hipótese, desenho ou linhagem.

```json criterios
{
  "proposta": "<PREFIXO>-P-NNN",
  "classe_afirmacao": "PREDICAO | ESTIMATIVA | DEMONSTRACAO",
  "regras": []
}
```

Formato de uma regra escalar, quando aplicável:

```json
{
  "id": "r1",
  "descricao": "<critério falsificável>",
  "metrica": "<nome exato no JSON>",
  "comparador": "<=",
  "valor": 0.0,
  "tipo_margem": "absoluta",
  "tolerancia_absoluta": 1e-12,
  "unidade": "<unidade>"
}
```

Comparadores: `<`, `<=`, `>`, `>=`, `abs<`, `abs<=`, `abs>`, `abs>=`.
Use `valor` ou `referencia` com `fator`; nunca os dois. Alvo zero não usa margem
relativa. Regras compostas devem expor cada célula exigida como métrica separada.

## Parecer do revisor adversarial

- defeitos procurados:
- critérios endurecidos:
- nomes de métricas conferidos no código:
- decisão: aprovar | devolver com defeito corrigível
- devolução consome tentativa? <registrar conforme a regra vigente e o ledger>

## Manifest da execução

- JSON de métricas:
- log/checkpoints:
- script/hash:
- veredito mecânico:

## Veredito e decisão

- veredito: CONFIRMADO | INCONCLUSIVO | REFUTADO | ainda não emitido
- caminho do veredito:
- gates pós-veredito: numérico | bibliográfico | dono
- decisão do diretor:
- tentativa consumida e saldo da linhagem:
