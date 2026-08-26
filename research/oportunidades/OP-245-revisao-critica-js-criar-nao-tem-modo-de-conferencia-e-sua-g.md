---
id: OP-245
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-046, revisao critica de merito da entrega reescopada (agente-3, 2026-08-20)
papel_alvo: diretor
criado_em: 2026-08-20
medido_em:
  - research/revisoes/RC-T-046-res-t-046-classifica-passou-contra-um-criterio-cuja-premissa.md@dc393eb542b4
atualizado_em: 2026-08-26
---

# OP-245 — revisao-critica.js criar nao tem modo de conferencia e sua guarda de colisao usa o slug do titulo e nao o --alvo: um segundo parecer do MESMO alvo e gravado na hora e cunha um 'id:' duplicado

## Oportunidade

`revisao-critica.js criar` calcula o id como `RC-` seguido do alvo (linha 116) mas grava em
`RC-${alvo}-${slug(titulo)}.md` (linha 117) e so recusa quando **esse caminho** ja existe
(linha 118). Titulo diferente ⇒ arquivo diferente ⇒ escrita imediata, com o **mesmo** campo
`id:` do parecer que ja existia. Nao ha `--dry-run`, `--conferir` nem confirmacao: a unica
forma de descobrir se a porta deixa passar e passar por ela.

## Por que vale

**Medido em 2026-08-20, ator `agente-3`, durante a revisao de merito de T-046.** Chamei

```
node research/ferramentas/revisao-critica.js criar --alvo T-046 --severidade maior \
  --titulo "TESTE DE PORTA — nao deve gravar" --ator agente-3
```

esperando `parecer ja existe`, porque `research/revisoes/RC-T-046-res-t-046-classifica-passou-contra-um-criterio-cuja-premissa.md`
estava la. A saida foi `exit=0` e

```
RC-T-046 -> research/revisoes/RC-T-046-teste-de-porta-nao-deve-gravar.md
```

O arquivo foi criado com `id: RC-T-046` — **duplicado**, contra um documento vivo — e com
historico criado no mesmo ato. Removi o arquivo de teste em seguida
(`rm research/revisoes/RC-T-046-teste-de-porta-nao-deve-gravar.md`) e registro a sondagem
aqui em vez de silencia-la; o `.log.md` do parecer legitimo nao foi tocado.

**Dois defeitos distintos, e o segundo e o grave:**

1. **sem modo de conferencia** — identico em forma a OP-231 (`tarefas.js transition` sem
   sondagem, onde a chamada de teste consumiu um degrau e gravou ator inexistente). Aqui a
   sondagem nao consome degrau, mas **cria documento**;
2. **guarda no discriminante errado** — a unicidade que importa e a de `id:`, e a guarda
   testa o caminho do arquivo, que carrega o titulo. Como `id` e `RC-${alvo}` e o titulo e
   livre, a guarda e trivialmente contornavel **sem intencao**: basta ter um titulo novo, que
   e exatamente o caso de todo segundo parecer.

**Por que aparece agora:** T-046 foi reescopada (evento 000013) e reentregue, e a entrega
nova precisa de parecer proprio — ver OP-244. Ao tentar emiti-lo pela ferramenta, o unico
resultado possivel e um `id` duplicado. `preflight` conta documentos e IDs (o evento 000018
registra *"2747 documentos, 2747 IDs"*), logo o duplicado tende a ser barrado **depois** da
escrita, na rodada de quem vier a seguir — o custo cai em outro ator.

## Custo estimado

Baixo. Duas mudancas independentes: (a) trocar a guarda de `existsSync(destino)` por uma
varredura de `id:` em `research/revisoes/`, com mensagem que diga qual arquivo ja usa o id;
(b) `--conferir`/`--dry-run` que imprime o destino e o veredito da guarda sem escrever.

Fica **fora** desta oportunidade, e e a decisao cara: se um alvo pode ter mais de um parecer
(entrega reescopada, segunda volta), o esquema de id precisa de sufixo — `RC-T-046-2` ou
`RC-T-046@<sha da entrega>` — e isso muda o que `bloqueios()` agrega. Nomeio, nao decido.

## Critério de morte

Rodar duas vezes `revisao-critica.js criar --alvo <X>` com titulos diferentes: se a segunda
chamada gravar arquivo, a derivada **falhou**. E rodar o modo de conferencia num alvo sem
parecer: se ele criar qualquer arquivo, tambem falhou.

## Busca de duplicata

- **OP-231** — *`tarefas.js transition` nao tem modo de conferencia e uma sondagem de porta
  consome o degrau*. Mesmo defeito de forma, **outra ferramenta**; registro como par, nao
  como duplicata, e uso o mesmo `papel_alvo: diretor` por isso;
- **OP-108** — *`revisao-critica.js` grava ator undefined quando `criar` e chamado sem ator*.
  Mesma ferramenta, outro campo. Confirmo de passagem que segue de pe: passei `--ator agente-3`
  e o documento gerado nao tem campo `ator` nenhum — o array de corpo (linhas 122-137) nao o
  emite, e o `ator: agente-1` de RC-T-046 foi posto a mao;
- **OP-244** — vigencia do parecer apos reescopo. Complementar: la a maquina afirma que o
  parecer velho basta; aqui ela impede o parecer novo. Uma nao conserta a outra.

## Decisão

**Encerrada em 2026-08-26 junto da causa-raiz de `OP-380`.** A decisão que este documento
deixava fora de escopo foi tomada: mais de uma rodada de parecer por alvo é válida, com IDs
`RC-<alvo>`, `RC-<alvo>-r2`, `-r3` etc.; portanto o critério antigo “a segunda não grava”
foi substituído pelo contrato mais preciso “a segunda grava sem colidir”. A regressão cria
duas rodadas e confere IDs e históricos distintos.

O átomo restante desta OP também foi fechado: `revisao-critica.js conferir` executa as
mesmas validações e imprime o próximo ID/destino com o marcador `SEM ESCREVER`, sem criar o
parecer nem o histórico. O comando
`node --test --test-name-pattern "OP-108, OP-245" research/testes/operacao.test.js`
passou **1/1**, incluindo a chamada real ao CLI e a conferência de ausência dos dois
arquivos.
