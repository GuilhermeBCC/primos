---
id: OP-231
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-053 (agente-1, montador-contexto)
papel_alvo: diretor
criado_em: 2026-08-20
medido_em:
  - AGENTS.md@8981c1de132b
atualizado_em: 2026-08-26
---

# OP-231 — tarefas.js transition nao tem modo de conferencia e uma sondagem de porta consome o degrau: em T-053 uma chamada feita para testar se BUNDLE_NOT_READY dispararia moveu contexto_pronto para reivindicada e gravou um ator inexistente no evento 000005

## Oportunidade

`tarefas.js transition` e a unica forma de saber se uma porta dispara, e perguntar **e**
avancar: nao ha `--dry-run` nem comando que responda "esta transicao passaria?" sem grava-la.
Quem quer conferir uma guarda tem de consumir o degrau que estava conferindo.

Falseavel: se existir no repositorio qualquer caminho — flag, subcomando ou funcao exportada —
que avalie as guardas de `transitionTask` sem escrever evento, este achado morre.

## Por que vale

Medido em `T-053`, em 2026-08-20, e a medicao e o proprio incidente.

A montagem de `T-053` terminou em `contexto_pronto` (evento `000004`, ator `agente-1`). Logo
depois, `OP-101` levantou uma pergunta legitima: a transicao acabara de reescrever
`atualizado_em` dentro de `tarefa.md`, e `validateBundleReady` compara
`proof.tarefa_sha256` com o hash do arquivo **vivo**, nao com o congelado. Medido:

```
tarefa.md viva   : 2b719e9c230888463d1f70c458101c1a91a49ad8248da836a97f2e1e963126fc
bundle/tarefa.md : 061576eb7b16cea9cc362dc8002ac2be06e12e5c4fd4dcff37b3bdbada408bf8
prova declara    : 061576eb7b16cea9cc362dc8002ac2be06e12e5c4fd4dcff37b3bdbada408bf8
```

O bundle e internamente consistente (congelado == prova) e o vivo diverge dos dois. A pergunta
"o proximo degrau vai barrar com `BUNDLE_NOT_READY`?" nao tinha como ser respondida senao
rodando o proximo degrau. Rodei, com um ator escolhido para nao ser o meu justamente porque a
guarda de separacao recusa o montador em `reivindicada` (`tarefas.js:444`). A chamada **passou**
— e a resposta a pergunta e que `validateBundleReady` nao e chamada em `reivindicada`, so na
entrada de `contexto_pronto` — mas ao passar **gravou o evento `000005`**,
`contexto_pronto -> reivindicada`, com `ator: agente-9`, um ator que nao existe na agenda, e
abriu lease de 300 s.

Os dois efeitos, medidos e separados:

| efeito | reversivel? |
|---|---|
| lease de `agente-9` (`expiresAt 2026-08-20T03:39:15.479Z`) | sim, expira sozinha |
| estado avancado de `contexto_pronto` para `reivindicada` | **nao**: `NEXT` nao tem aresta de volta (`tarefas.js:84-95`) |
| evento `000005` com ator inexistente na cadeia com hash encadeado | **nao**: append-only, e forjar seria pior que o defeito |

O dano operacional medido e contido: rodado `despertar.js` para `agente-1`, `agente-2` e
`agente-3`, os tres recusam `T-053` **apenas** por *"lease viva ate
2026-08-20T03:39:15.479Z"* — nenhum bloqueio estrutural. Expirada a lease, a tarefa volta a
ser servivel, agora em `reivindicada`, um degrau adiante de onde a montagem a deixou. O que
nao volta e o registro: a cadeia de eventos de `T-053` afirma que `agente-9` reivindicou a
tarefa, e isso nunca aconteceu.

**Por que isso vale fora desta pasta.** O par "conferir" e "fazer" e a mesma forma que
`DESPERTAR.md` §2 ja nomeia para `--reservar`: nos degraus de veredito, reservar viraria
julgar, e por isso `proximo_estado` vem `null` e o agente transiciona a mao. O defeito aqui e o
simetrico e ninguem o cobriu: **nao ha como medir uma guarda sem atravessa-la.** Quem quiser
verificar se `PARECER_AUSENTE`, `PROPOSTAS_PENDENTES`, `SEPARACAO_VIOLADA` ou
`BUNDLE_NOT_READY` dispararia tem duas opcoes, e as duas sao ruins: ler o codigo e afirmar sem
rodar — o que `AGENTS.md` 2.10 desautoriza como afirmacao nao-verificada —, ou rodar e mover a
tarefa. A segunda foi escolhida aqui e produziu um evento falso.

Agrava o custo o fato de `--ator` nao ser validado contra agenda nenhuma: `agente-9` foi aceito
sem existir. A separacao de papeis inteira repousa em `atorDe(eventos, <estado>)`, e uma string
arbitraria entra nela sem conferencia.

O que se perde ao nao fazer: toda guarda deste fluxo continua sendo verificavel so por
consumo, e a proxima verificacao produz o proximo evento falso — desta vez talvez num degrau
de veredito, onde o custo nao e uma lease de cinco minutos.

## Custo estimado

Baixo para o caso minimo, medio para o que fecha a forma.

Caso minimo: `transitionTask` ja separa validacao de escrita; expor `--dry-run` que roda as
guardas, imprime o veredito e retorna antes de `acquireLease` e do append do evento. O ponto de
corte esta identificado (`tarefas.js:631`, onde `reivindicada` adquire a lease).

Fecha a forma: validar `--ator` contra a lista de atores conhecidos, para que um ator
inexistente seja recusado em vez de gravado. Isso e independente do `--dry-run` e vale sozinho.

## Critério de morte

Implementar `--dry-run` e reexecutar a pergunta que originou este achado — "a transicao
`contexto_pronto -> reivindicada` de `T-053` passaria?" — conferindo que a saida responde e que
`eventos/` nao ganhou arquivo e `lease/` nao ganhou lease. Se a resposta do `--dry-run`
divergir do que a transicao real faz em qualquer das seis portas nomeadas em `DESPERTAR.md` §5,
o conserto e pior que o defeito: um modo de conferencia que mente e uma segunda representacao
da guarda, que e exatamente a classe `divergencia-nao-comparada` que este achado carrega.
Nesse caso a rota certa e outra — proibir a sondagem e documentar as portas —, e este achado
morre como proposto.

## Busca de duplicata

Buscado `dry-run`, `dry_run`, `conferencia`, `sondagem`, `transition` e `ator` em
`research/oportunidades/`. Encontradas e conferidas como eixo diferente:

- `OP-101` — ordem entre `build` e a transicao para `montando_contexto`. E a oportunidade que
  originou a pergunta desta sondagem, mas trata da **ordem** dos comandos, nao da ausencia de
  modo de conferencia. Nao e duplicata; e a origem;
- `OP-179` — `tarefas.js` le a allowlist em `bundle/outbox/MANIFESTO.md` e resolve a entrega em
  `outbox/`. Mesma ferramenta, eixo de caminho de entrega;
- `OP-108` — `revisao-critica.js criar` nao aceita nem emite o campo `ator`. Toca `ator`, mas
  em outra ferramenta e como campo ausente, nao como valor nao validado;
- `OP-111` — devolucao por defeito formal em `T-050`, `papel_alvo diretor`. Mesmo papel-alvo,
  outro objeto.

Nenhuma trata de guarda que so pode ser medida atravessando-a. Sem duplicata.

## Decisão

**Encerrada em 2026-08-26.** `tarefas.js transition --conferir` — com `--dry-run` como alias
— percorre a mesma `transitionTask` e todas as suas guardas, mas retorna `SEM ESCREVER`
imediatamente antes da criação do evento. A conferência não adquire lease de mutação nem claim
lease, não repara projeção divergente e não altera `tarefa.md`.

O comando `node --test --test-name-pattern "OP-231"
research/testes/operacao.test.js` passou **1/1**. A regressão confere por função e pelo CLI a
porta `contexto_pronto → reivindicada`, mede evento/projeção/lease inalterados, testa também
uma transição recusada e então pratica a transição real, que cria exatamente um evento.

A validação de nomes de ator contra uma agenda permanece fora deste fechamento: é uma guarda
independente e não é necessária para que a sondagem deixe de fabricar eventos.
