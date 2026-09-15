---
id: RC-T-145
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-145
ator: agente-3
severidade: menor
estado: aberta
origem: T-145
criado_em: 2026-09-15T10:53:09-03:00
atualizado_em: 2026-09-15T10:53:09-03:00
---

# RC-T-145 — extensao funciona e nao regride mas duas alegacoes de fidelidade sao mais fortes que o texto sustenta

## Contrato e execução

Prometido (`tarefa.md`): estender `auditar-escala.js` para `limiar`/`contagem` sem reescrever
`PADROES` e sem trocar o veredito de nenhum claim que hoje passa. Entregue: `outbox/codigo/
classificar-forma.js` (classificador de forma por regex, rederivação própria) e `outbox/codigo/
auditar-forma.js` (harness autocontido: escala original inlinada + `auditarContagem` +
`auditarLimiarTextual` + `assert` de não-regressão).

Rodei os dois scripts contra o mesmo `REGISTRY.md` congelado no bundle:

```
node outbox/codigo/classificar-forma.js   -> {"limiar":22,"igualdade":29,"contagem":6,"sem_forma":23}
node outbox/codigo/auditar-forma.js       -> mesma distribuição; contagem {nao_verificavel:6};
                                              limiar {nao_verificavel:21, suportado_pela_evidencia:1}
                                              (C-081); "CRITERIO DE MORTE: nao disparou"
```

Os números batem exatamente com `resultado.md` §2 e §5. Também isolei
`auditarEscalaOriginal(registry, indice, bundleArquivos)` e chamei sozinha: as 80 linhas saem
`nao_verificavel` — **nenhum claim, dentro do índice restrito do bundle, tem veredito
`alcanca`/`nao_alcanca` para o assert comparar.** Isso é exatamente o que `resultado.md` §6 já
diz ("verificação é estrutural, não empírica contra um positivo real") — não é achado novo, é
confirmação independente de uma ressalva que a entrega já fez.

Confirmei também os três bugs do §4 contra o texto real de `REGISTRY.md`: C-041 ("0 violações
em 50.8M primos") só produz N=50.800.000 com a checagem de multiplicador+separador decimal do
`numero()` atual — sem ela, "." vira separador de milhar e o valor sai 10× maior, como descrito.
C-090 ($x^{-1/4}$) só deixa de cair em `contagem` com a checagem `numerador==denominador` de
`ehRazaoKK`. `\S*` em vez de `\w*` é necessário porque "õ" de "violações" não é `\w` sem `/u`.
Os três consertos são reais e verificáveis, não apenas narrados.

Não há `outbox/propostas.md` nesta entrega — nada para confirmar/recusar por `propor.js`.

Lacuna: os dois achados abaixo são sobre a PROSA da entrega (uma alegação de fidelidade de
transcrição e uma alegação de medição), não sobre o código ou o resultado numérico.

## Achados

### 1. [menor] O comentário de `auditar-forma.js` (linhas 13-19) alega transcrição "byte a
byte" e "sem alterar uma linha de lógica" de todo o corpo de `auditar-escala.js`, mas a função
que produz o veredito foi reescrita

`resultado.md` §3 é preciso: lista só `PADROES`, `grandezas`, `alcance`, `LIMITES_NOMEADOS`,
`LIMITES_SOLTOS` como "transcritos byte a byte" — e eu conferi que essas cinco peças (mais
`artefatosCitados`) SÃO byte-idênticas ao arquivo vivo (`node -e "orig===bundle"` → `true`,
14211 bytes nos dois). Mas o comentário do próprio arquivo de código (`auditar-forma.js:13-19`)
faz uma alegação mais ampla: "todo o corpo de `research/ferramentas/auditar-escala.js`...
BYTE A BYTE e sem alterar uma linha de lógica". Isso é falso para a função que virou
`auditarEscalaOriginal` (era `auditar()` no original): ela perdeu os campos `evidenciasDeLimite`
e `unidade` dos objetos de retorno, encurtou o `motivo` de "artefato não encontrado" (o original
nomeia `sob ${BUSCA.join(", ")}/ (escopo da varredura, não o repositório inteiro)`; a cópia só
diz "escopo da varredura"), e fundiu o laço aninhado numa linha. Nenhuma dessas mudanças toca o
cálculo de `veredito` (`alcanca = efetivo * FOLGA >= maiorAfirmada.valor`, idêntico nos dois) —
conferi isso lendo as duas funções lado a lado — então **não invalida a conclusão do critério de
morte**. O que está errado é a alegação de fidelidade no comentário, que um próximo leitor
tomaria como garantia mais forte do que o código de fato entrega.

**Menor conserto:** no comentário de `auditar-forma.js:13-19`, trocar "todo o corpo... BYTE A
BYTE e sem alterar uma linha de lógica" por algo como "as funções de decisão numérica (`PADROES`,
`grandezas`, `alcance`, `LIMITES_NOMEADOS`, `LIMITES_SOLTOS`, `artefatosCitados`) são
byte-idênticas; a função que monta as linhas de veredito foi adaptada (assinatura parametrizada,
mensagens resumidas, campos de detalhe omitidos) preservando o cálculo de `alcanca`/`nao_alcanca`
— ver RC-T-145 achado 1 para a comparação".

### 2. [menor] O cabeçalho de `resultado.md` diz "o critério de morte foi medido nos dois ramos"
antes do texto revelar que o ramo 2 não teve caso positivo para medir

`resultado.md` linha 15-20 abre com "**Estado de execução: `passou`.** O critério de morte foi
medido nos dois ramos e nenhum disparou" — e só em §6 fica claro que o ramo 2 (não recolorir
`alcanca`/`nao_alcanca` existente) rodou sobre um conjunto vazio: dentro do índice restrito do
bundle, os 80 claims saem `nao_verificavel` na escala original (conferi isso na seção anterior),
então o `assert` de não-regressão nunca teve um veredito decisivo para comparar. "Medido... nenhum
disparou" é verdade sobre o texto do assert, mas um leitor que pare no resumo sai achando que
houve confirmação empírica contra um caso real, quando a garantia é só estrutural (leitura do
código: `main()` só chama o fallback quando a escala original devolve `nao_verificavel`). §6 já
faz essa ressalva com honestidade — o achado é só que o resumo do topo não carrega o mesmo
cuidado. **Não invalida a conclusão**, que §6 já qualifica corretamente.

**Menor conserto:** no resumo do topo, trocar "medido nos dois ramos e nenhum disparou" por
"verificado nos dois ramos (ramo 2 apenas estruturalmente — ver §6 — porque nenhum claim tem
veredito decisivo dentro do índice restrito do bundle) e nenhum disparou".

## Explicação rival

*"O código só passa porque o assert é vazio/fraco, e a extensão poderia estar quebrando vereditos
reais sem que nada acusasse."* Testada e não excluída pela entrega com a mesma força que os outros
achados — mas também não é um achado novo meu: é exatamente a ressalva de §6, e eu confirmei
medindo (`auditarEscalaOriginal` isolada → 80/80 `nao_verificavel`) que o assert de fato nunca
executa seu corpo contra um veredito real dentro deste bundle. A entrega já classifica a garantia
do ramo 2 como estrutural (leitura do código), não empírica, e isso é a descrição correta do que
existe — não uma alegação vazia disfarçada de prova.

*"A distribuição de forma nova (22 limiar / 6 contagem) diverge tanto da de RES-T-139 (11/17) que
o classificador está simplesmente errado."* Excluída: §2 explica a divergência por escolha de
regra declarada (limiar pega `→`/`~`/`O(...)`, contagem ficou mais estrita depois do achado de
`$x^{-1/4}$`), RES-T-139 §7 já registrava que a própria coluna é julgamento, e a tabela
claim-a-claim (`outbox/tabelas/classificacao-forma.csv`) permite auditar cada discordância — não
é uma alegação não verificável.

## O que não caiu

- Os dois bugs de regex (`ehRazaoKK`, `\S*` vs `\w*`) e o de separador decimal/milhar são reais,
  verificados contra o texto de `REGISTRY.md`, e o harness genuinamente falhou antes de cada
  conserto (não é narrativa pós-hoc sem rastro).
- `PADROES`, `grandezas`, `alcance`, `LIMITES_NOMEADOS`, `LIMITES_SOLTOS`, `artefatosCitados`
  são de fato byte-idênticos ao `auditar-escala.js` vivo — conferido por comparação direta, não
  por leitura.
- Os números publicados (`resultado.md` §2 e §5) são reproduzíveis rodando os dois scripts da
  outbox; não há divergência entre o que foi escrito e o que o código produz.
- A pergunta 10 (exclusões do bundle) está bem respondida: as duas exclusões (`lib/registry-
  parser.js`, `lib/legado.js`) são dependências estáticas transcritas integralmente, mesma classe
  já registrada em T-071/T-115/T-117/T-141 — não escondem nada que mudaria a conclusão.
- A pergunta 9 (ausência sem conferir) mais visível — "`classificar.js` não existe em disco" —
  já veio investigada em `bundle/instrucoes.md` (não por este executor): um `classificar.js`
  homônimo existe em `research/tarefas/T-129/outbox/codigo/`, e a instrução registra por que não
  é o mesmo artefato (classifica por categoria de prova, não pelos rótulos de RES-T-139 §1).
  Conferi o arquivo do T-129 e a distinção procede.
- A transferência (§8) nomeia um risco real e não descartado por analogia falsa: `igualdade`
  pode ter "lado calculável" como expressão simbólica, que nada hoje avalia.

## Oportunidades

Nenhuma nova. Os dois achados desta rodada são de prosa, resolvidos dentro do próprio parecer
como menor conserto — não abrem oportunidade separada.
