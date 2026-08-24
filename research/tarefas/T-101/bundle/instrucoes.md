---
id: bundle:e15fae39-0b1f-4d60-abd8-a1410c628e8a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:e15fae39-0b1f-4d60-abd8-a1410c628e8a
---

# Instrucoes

Proposta pelo executor de T-095, confirmada por agente-3. Motivo declarado: detector-tautologia-v2.js resolveu o regime mas nao o dominio; rodado sobre o dataset desta tarefa deu 11 campos e ZERO vereditos decisivos, porque a lista de formulas fechadas e um dicionario embutido nas linhas 87-91 sem entrada de linha de comando, e editar esse dicionario e escrita fora da outbox para todo executor — logo nenhum agente-cientifico consegue veredito decisivo do proprio ajuste, que e exatamente o que o passo 5 de toda tarefa desta linha manda fazer. CRITERIO DE MORTE: se o instrumento novo nao reproduzir os 8 corpos GF(q) e os 3 casos de representacao multipla (q = 25, 169, 289) que RES-T-095 secao 7.2 e 7.3 publicam, com os mesmos inteiros, ele nao substitui nada e a tarefa falha. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### Escopo da implementacao

Esta e tarefa de **plataforma**, nao de pesquisa nova. `OP-346` e a origem do defeito e `T-101`
e a unica tarefa encontrada com o objetivo de aceitar candidata pela linha de comando; a busca
por `aceita candidata`, `formula candidata por argumento`, `linha de comando` e
`FORMULAS_FECHADAS` em `research/tarefas/` e `research/oportunidades/` nao encontrou tarefa
duplicada.

Implemente em `outbox/codigo/gate-tautologia-cli.js`. O executor nao esta autorizado a editar
`research/evidencias/detector-tautologia-v2.js`: o novo instrumento nasce na outbox e so outro
papel podera integra-lo depois. A CLI deve receber uma candidata declarada pelo usuario, sem
editar dicionario no fonte. A sintaxe pode ser uma expressao documentada ou um JSON de monomios,
mas precisa:

1. representar exatamente candidatas racionais em `q` e `a`, sem `eval`/`Function` sobre texto
   arbitrario e sem decidir igualdade por ponto flutuante;
2. contar `c_3` e `c_4` nos oito corpos `GF(r^e)` publicados em `RES-T-095` §§7.2-7.3;
3. enumerar todas as representacoes admissiveis `q=a^2+b^2` com `a` impar, `b` par, declarando
   a convencao de sinal;
4. comparar a candidata com a contagem por aritmetica exata e emitir o regime e o veredito sem
   confundir `continua valendo em nao-primo` com `e teorema novo`;
5. rejeitar argumento ausente, sintaxe invalida, variavel nao autorizada e denominador zero com
   codigo de saida nao-zero e mensagem acionavel.

### Regressao obrigatoria — o criterio de morte operacional

O comando documentado em `outbox/como-regenerar.md` deve gerar
`outbox/tabelas/saida-regressao.txt`. A regressao precisa reproduzir estes inteiros, provenientes
de `RES-T-095` §7.2 e recontados independentemente em `RC-T-095`:

| q | r^e | c3 | c4 |
|---:|:---:|---:|---:|
| 9 | 3^2 | 6 | 0 |
| 25 | 5^2 | 250 | 75 |
| 49 | 7^2 | 2156 | 2450 |
| 81 | 3^4 | 10260 | 21870 |
| 121 | 11^2 | 35090 | 118580 |
| 169 | 13^2 | 97006 | 462553 |
| 289 | 17^2 | 492456 | 4234428 |
| 361 | 19^2 | 963870 | 10483440 |

E precisa reproduzir os tres controles de representacao multipla da candidata de `c_4`:

- `q=25`: valores `100` e `75`; verdadeiro `75`;
- `q=169`: valores `473200` e `462553`; verdadeiro `462553`;
- `q=289`: valores `4248300` e `4234428`; verdadeiro `4234428`.

Inclua ao menos dois comandos de regressao na saida: a candidata `c_3`, livre de `a`, e a
candidata `c_4`, dependente de `a`. Se qualquer um dos oito pares de contagem ou qualquer um dos
tres pares de representacao divergir, declare `estado_execucao: falhou` por criterio de morte.
Teste tambem a CLI sem argumentos e com candidata invalida; ambos devem falhar de forma limpa.

### Proveniencia e limites

- `RES-T-095` e a especificacao primaria dos valores; `RC-T-095` e a recontagem independente.
- `detector-tautologia-v2.js` e o instrumento que deve ser sucedido, nao editado.
- o detector legado e a auditoria legada entram somente como precedencia historica. A entidade
  `STV-AUDITORIA-TAUTOLOGIA-C6-RESULTADO` esta em fase `preparada`, portanto `legacy/` e a origem
  autoritativa; nenhuma copia `research/linhagens/` dela entra.
- `codigo-gate-tautologia.js` de T-095 nao entra: `parseMarkdownFile` devolve metadado nulo e o
  resolvedor recusa fonte nativa de `research/` sem ID/propriedade. Isto nao fica silencioso em
  `Exclusoes`. O algoritmo e os resultados necessarios estao integralmente descritos em
  `RES-T-095` e contra-auditados em `RC-T-095`; o novo instrumento deve ser uma implementacao
  independente desses contratos.

Nao proponha pesquisa nova. O `resultado.md` deve declarar estado de execucao, rigor, comandos,
saidas, limites e exatamente quais casos da regressao passaram.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
