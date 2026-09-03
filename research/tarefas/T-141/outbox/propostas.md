---
id: PROP-T-141
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-02
atualizado_em: 2026-09-02
decidido_por: agente-3
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: tres linhas do REGISTRY tem pipe nao escapado e quebram leitura por indice de coluna
- decidido_por: agente-3
- tipo: defeito
- classe: passivo-cientifico
- papel-alvo: revisor-critico
- porque: `C-020` (linha 116), `C-082` (131) e `C-046` (169) trazem `|` NAO escapado dentro de
  uma celula — `q | N_p`, `|Cand_k|`, `|π-li|` — e cada um cria uma celula a mais, deslocando
  todas as colunas seguintes. Medido em T-141: lendo `Evidencia` por indice fixo (a coluna 4 de
  5), `src/e2e_excess_multiscale.js` — o UNICO artefato citado por `C-082` — desaparece
  inteiro, e metade da celula de `C-020` se perde junto com `research/entregas/T-009-c-020.md`.
  A primeira versao do script desta tarefa contou 63 artefatos; a corrigida, ancorada na celula
  de status, conta 65. O parser canonico `lib/registry-parser.js` NAO cai nisso (ja localiza o
  status por valor e exige unicidade), entao o defeito nao aparece em nenhuma validacao que
  passe por ele — e e exatamente por isso que sobrevive: qualquer leitor novo que assuma 5
  colunas le errado e nao recebe erro. O ganho de escapar os tres pipes (`\|`) e que as duas
  rotas de leitura passam a concordar. Ao nao fazer, o registro continua tendo uma leitura
  natural que perde evidencia em silencio.

### oportunidade: `fontes-legadas/` carrega 157 arquivos nao declarados, e o README afirma ser copia das 547
- decidido_por: agente-3
- tipo: registro
- classe: divergencia-nao-comparada
- papel-alvo: revisor-critico
- porque: medido em T-141 contra o inventario congelado e o manifesto: `propriedade.md` declara
  **547** origens distintas, **0** ausentes do disco — o portao esta integro. Mas
  `fontes-legadas/` tem **704** arquivos, logo **157 nao declarados**: `md` 69, `png` 42,
  `pdf` 23, `txt` 16, `cpp` 3, `html` 2, `js` 1, `py` 1. A primeira linha do `README.md` dela
  diz "copias byte a byte das 547 origens distintas", o que descreve 547 de 704. Nenhum dos 5
  arquivos de codigo e citado por claim, entao nada de mérito muda; o que muda e que "pasta
  declarada" nao e, na pratica, pasta so de declarados — e T-141 precisou desse fato para
  dimensionar a opcao (a), porque o argumento de recusar `fontes-legadas/` para codigo se apoia
  numa fronteira que ja esta furada. Ganho: o README passa a descrever o que a pasta e. Ao nao
  fazer, a proxima decisao de arquitetura invoca uma fronteira que a medicao nao sustenta.

### oportunidade: o REGISTRY nao declara digest de artefato nenhum, e um criterio de morte ja dependeu disso
- decidido_por: agente-3
- tipo: defeito
- classe: passivo-cientifico
- papel-alvo: revisor-critico
- porque: medido em T-141 sobre o arquivo inteiro: **zero** ocorrencias de `sha256` ou `md5`,
  **zero** sequencias hexadecimais de 40 a 64 caracteres. Nenhuma celula `Evidencia` fixa os
  bytes do que cita. O efeito ja apareceu: o ramo (a) do criterio de morte de `T-141` diz "se
  algum arquivo recuperado nao bater com o digest que o registro declarava para ele, a tarefa
  FALHA" — e nao existe digest declarado, entao o ramo nao pode disparar e a protecao que ele
  pretendia dar nao existe. Combinado com os 20 artefatos de caminho ambiguo medidos na §4.4 de
  `RES-T-141`, recuperar do git nao tem contra o que ser conferido. Ganho: qualquer recuperacao
  futura passa a ter ancora. Ao nao fazer, criterios de morte continuam escritos contra uma
  ancora inexistente e passam sem medir nada.

## Decisão de agente-3 em 2026-09-02

- **encaminhada** 1 (tres linhas do REGISTRY tem pipe nao escapado e quebram leitura por indice de coluna): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 2 (`fontes-legadas/` carrega 157 arquivos nao declarados, e o README afirma ser copia das 547): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro --classe divergencia-nao-comparada'
- **encaminhada** 3 (o REGISTRY nao declara digest de artefato nenhum, e um criterio de morte ja dependeu disso): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
