---
id: OP-174
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-065 (agente-3, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-063/outbox/contagem-carries.py@f1d7dc1717a5
  - research/tarefas/T-063/outbox/resultado.md@bc986b5992d5
  - research/tarefas/T-065/outbox/contagem-carries.py@2f2188731941
atualizado_em: 2026-08-26
---

# OP-174 — montar-contexto.js nao congela .py nem .csv de outbox de tarefa concluida: o bundle de T-065 nao pode carregar o contador que T-063 escreveu, e o executor filho reescreve do zero

## Oportunidade

`montar-contexto.js` resolve fonte do lado `research/` por `researchFrameworkSource` (linhas 114
a 121), que compara a entidade pedida com o campo `id` do **frontmatter** do arquivo. Arquivo sem
frontmatter devolve `id` nulo, a fonte vira **referencia nao resolvida**, e o papel
`montador-contexto` secao 5 manda a irresolucao **bloquear a montagem**. Como consequencia,
nenhum bundle consegue congelar o **codigo** ou os **dados** que uma tarefa anterior produziu na
propria `outbox/`, embora esses sejam exatamente os artefatos que uma tarefa filha herda.

## Por que vale

**Medido nesta montagem**, chamando `parseMarkdownFile` diretamente sobre os quatro artefatos da
`outbox/` de `T-063`:

| arquivo | `id` devolvido | congelavel? |
|---|---|---|
| `research/tarefas/T-063/outbox/contagem-carries.py` | **nulo** | nao |
| `research/tarefas/T-063/outbox/contagem-carries.csv` | **nulo** | nao |
| `research/tarefas/T-063/outbox/resultado.md` | `RES-T-063` | sim |
| `research/revisoes/RC-T-063-...md` | `RC-T-063` | sim |

`T-065` e filha direta de `T-063`: a proposta que a criou cita o **metodo secundario** de
`T-063` (`recorrencia de digitos, O(p^m)`) como a razao de o custo ser baixo. O arquivo que
implementa esse metodo — `contagem-carries.py`, 21.761 B, com os cinco portoes de ground truth
que `RES-T-063` secao 4 publica — **nao pode entrar no bundle**. O executor de `T-065` recebe a
descricao em prosa e reescreve o contador.

**O que se perde ao nao fazer:** a assimetria e silenciosa e cara. O `.md` que **descreve** o
experimento atravessa; o `.py` que **e** o experimento nao. Cada tarefa filha desta linha paga a
reimplementacao inteira, e a comparabilidade entre faixas passa a depender de duas
implementacoes que ninguem diffou. Pior: o papel do montador promete que *"tudo que voce precisa
esta em `pasta/`"*, e o executor nao tem como saber que o codigo da tarefa mae existia — a
ausencia so aparece se a montagem a declarar, como esta declarou (`T-065`, manifesto de
montagem, secoes 4.1 e 11.3).

**Nao e duplicata de `OP-141`, e a diferenca importa para o conserto.** `OP-141` mede a mesma
causa (`parseMarkdownFile` nao le metadado que nao esteja em frontmatter YAML) numa superficie
diferente: as 21 ferramentas de `research/ferramentas/`, cujo metadado vive em comentario
`// research-meta`. Ali o metadado **existe** e o parser nao o le. Aqui o metadado **nao existe**
— artefato de outbox nasce sem cabecalho, porque a allowlist da outbox nomeia o arquivo e nao
pede frontmatter. Consertar `OP-141` ensinando o parser a ler `// research-meta` **nao** resolve
este caso: continuaria faltando de onde tirar o `id` de um `.csv`.

## Custo estimado

Baixo para medir, e a medicao ja esta acima. Caro e decidir **por qual porta** o artefato de
outbox entra, e essa decisao nao e do montador:

- **por caminho**, como ja acontece com `legacy/` (`entidadeLegada`, linhas 141 a 146): um
  arquivo sob `research/tarefas/T-NNN/outbox/` de tarefa **concluida** e imutavel por
  construcao, e o digest do proprio manifesto de montagem ja garante a integridade — que e o
  argumento que `entidadeLegada` usa;
- **por declaracao**, exigindo cabecalho de metadado em artefato de outbox — muda o contrato do
  papel `agente-cientifico` e alcanca `.csv` mal;
- **nao consertar**, e escrever no papel do montador que codigo de tarefa anterior nao se herda.
  E uma escolha legitima, desde que deixe de ser silenciosa.

Ordem de grandeza: uma tarefa para a primeira opcao. A terceira e paragrafo de norma.

## Critério de morte

A tarefa derivada **falha** se:

1. depois do conserto, montar um bundle pedindo `research/tarefas/T-063/outbox/contagem-carries.py`
   ainda produzir referencia nao resolvida — o que significaria que a causa nao e a que este
   documento mede;
2. o conserto abrir caminho para congelar arquivo de `outbox/` de tarefa **nao concluida**, isto
   e, mutavel: o digest do manifesto deixaria de ser garantia e o bundle poderia divergir da
   fonte entre a montagem e a execucao;
3. a medicao acima nao reproduzir — `parseMarkdownFile` devolvendo `id` nao nulo para os dois
   arquivos hoje, o que indicaria que alguem ja consertou e esta OP morre por isso.

## Busca de duplicata

| busca | achado |
|---|---|
| `OP-141` lida integralmente | mesma causa raiz, **superficie diferente** (ver acima); nao e duplicata |
| `outbox` em `research/oportunidades/` | `OP-070` (allowlist de `validate-outbox` divergindo de `validateDeliveryReady`) — sobre **escrita** na outbox, nao sobre leitura dela por outro bundle |
| `congelar`, `arquivos/` em oportunidades abertas | `OP-151` e `OP-153` (bundle congela documento sem congelar produtores / sem proveniencia de versao) — **adjacentes e da mesma familia de consequencia**, mas ambas tratam de artefato do lado `legacy/`, que o resolvedor alcanca |
| `parseMarkdownFile` | so `OP-141` |

## Decisão

**Encerrada em 2026-08-26.** `montar-contexto.js` agora reconhece por caminho artefatos sob
`research/tarefas/T-NNN/outbox/` quando — e somente quando — a tarefa produtora está
`concluida`. Assim `.py` e `.csv` não precisam fingir identidade documental em front matter,
mas uma outbox ainda mutável continua fora do bundle.

O comando `node --test --test-name-pattern "OP-174|OP-249 OP-251 OP-344"
research/testes/operacao.test.js` passou **2/2**. A regressão monta um bundle com código e
dados de uma tarefa concluída e depois troca a produtora para `executando`, quando a mesma
rota volta a responder `null`.

`OP-151` e `OP-153` permanecem abertas: esta correção torna os produtores congeláveis, mas
não infere automaticamente referências escritas em prosa nem reconstrói a versão histórica
que produziu um número antigo.
