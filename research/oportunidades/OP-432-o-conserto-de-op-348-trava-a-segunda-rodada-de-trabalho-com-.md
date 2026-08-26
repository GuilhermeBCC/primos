---
id: OP-432
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-055 rodada 2, anomalia A7.5 (medida por agente-2 em copia fora da arvore; conferida por agente-1 ao emitir o parecer)
papel_alvo: planejador
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-432 — o conserto de OP-348 trava a segunda rodada de trabalho: com decidido_por ja gravado, uma 5a proposta faz propostasPendentes (propor.js:259-261) barrar a tarefa enquanto confirmarUmaVez (propor.js:155-156) recusa rodar, e o remedio que a porta manda aplicar e exatamente o que a ferramenta nega

## Oportunidade

<!-- uma frase falseável -->

Decidir proposta **por proposta** e não pelo cabeçalho do arquivo: enquanto a marca de decisão
for `decidido_por` no front matter, toda tarefa que volta a trabalhar depois de um parecer
bloqueante fica sem canal de propostas — a porta `PROPOSTAS_PENDENTES` a barra e
`propor.js confirmar` recusa destravá-la.

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

**Medido, não deduzido.** `agente-2`, executando a rodada 2 de `T-055`, copiou `tarefa.md` e
`outbox/propostas.md` para fora da árvore do projeto, acrescentou à cópia uma quinta proposta e
chamou as duas funções sobre a cópia:

~~~
propostas lidas: 5
propostasPendentes: {"total":5,"decididas":4,...}
confirmar LANCOU: propostas ja decididas por agente-1; confirmar novamente nao cria tarefas
~~~

Conferi as duas linhas citadas no arquivo vivo, e elas são exatamente estas:

- `propor.js:259-261` — `propostasPendentes` declara pendência quando `decididas !== total`.
  Com 5 propostas e `decididas: 4`, a porta passa a barrar a tarefa;
- `propor.js:155-156` — `confirmarUmaVez` lança quando `decidido_por` já existe, **antes** do
  laço que percorre as propostas (`:162`). O remédio que a porta manda aplicar é o que a
  ferramenta nega.

**Isto é regressão, e a regressão é do conserto de `OP-348`** (encerrada): lá, confirmar duas
vezes criou `T-098`/`T-099` byte a byte iguais a `T-096`/`T-097`, e a idempotência foi resolvida
**por ator**. O que a torna segura, porém, é a identidade **da proposta**: reconfirmar as 4
antigas duplicaria; decidir uma 5ª nova, não.

**O que se perde ao não fazer:** o executor da segunda rodada perde o canal de propostas por
inteiro. Em `T-055` ele não escreveu `outbox/propostas.md` justamente para não travar a própria
entrega, e os dois achados que iriam para lá ficaram no corpo do `resultado.md` — chegaram a
mim porque eu li a entrega inteira, não porque o fluxo os transportou. É o mesmo transporte à
mão que `DESPERTAR.md` §2 registra como o defeito que `oportunidades` existe para fechar. E
**reescopo depois de parecer bloqueante é o caminho normal**, não a exceção: toda tarefa que
passa por ele cai neste caso.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

**Baixo, e localizado.** Trocar a marca de cabeçalho por marca por proposta: gravar a decisão
na própria entrada (`- decidido_por:` / `- decidido_em:`), fazer `confirmarUmaVez` recusar
apenas as entradas já marcadas em vez de abortar o comando inteiro, e `propostasPendentes`
contar entradas sem marca. Três funções em um arquivo, com o formato de `propostas.md` já
lendo campos por proposta.

O que a torna cara é a **migração**: os `propostas.md` existentes trazem a decisão só no
cabeçalho, e o código novo precisa lê-los como *"todas as entradas atuais decididas"* para não
reabrir tarefa antiga. Um caminho de compatibilidade, não um segundo formato.

**`OP-150` é o eixo vizinho e é evidência de que o eixo certo é a granularidade:** ela mede que
`confirmar` grava `recusada` para toda proposta de tipo oportunidade, mesmo aceita — mesmo
campo, mesmo defeito de granularidade.

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Reproduzir a sonda de `agente-2` **antes** de consertar, numa cópia fora da árvore do projeto:
`propostas.md` com `decidido_por` gravado, `decididas: N`, e uma proposta nova (total `N+1`).
A tarefa derivada **falha** se:

1. `propostasPendentes` **não** retornar pendência nesse estado — então a porta não barra, não
   há travamento e o achado é meu erro de leitura; **ou**
2. já existir hoje alguma saída que crie a proposta nova sem retocar as antigas (opção de
   `confirmar`, comando separado, edição manual documentada em norma) — então o canal não está
   fechado, e o conserto é de documentação, não de código.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

`grep -ril 'propostasPendentes\|confirmarUmaVez\|PROPOSTAS_PENDENTES' research/oportunidades/*.md`
devolveu seis vizinhas, e li as relevantes:

- **`OP-348`** (encerrada) — *confirmar não é idempotente por proposta e cria a tarefa de novo*.
  É a **causa** desta: o conserto que ela pediu é o que produziu este travamento. Não duplicata,
  e sim o par regressão↔conserto. A tarefa derivada daqui deve citá-la, porque desfazer o
  conserto sem substituí-lo reabre `T-098`/`T-099`;
- **`OP-150`** (citada em `propostas.md` de `T-055`) — `recusada` gravado para oportunidade
  aceita. Mesmo campo e mesma granularidade, **efeito diferente**: lá o registro durável mente
  sobre a decisão; aqui não há decisão possível;
- **`OP-138`** — `propor.js` lê campo de proposta com regex de uma linha e trunca. Defeito de
  leitura do corpo, não do ciclo de decisão;
- **`OP-036`** — allowlist de bundle contra papel. Outro arquivo, outro portão;
- **`OP-231`**, **`OP-389`**, **`OP-401`** — casaram pelo texto de portão/evento, e nenhuma
  toca `propor.js`.

Nenhuma mede o travamento da **segunda rodada**.

## Decisão

**Encerrada em 2026-08-26.** A confirmação passou a decidir somente os blocos ainda sem
decisão. O formato antigo continua válido: `decidido_por` e `decididas: N` no front matter
protegem as primeiras `N` entradas; quando aparece `N+1`, somente a nova entrada é
processada e o arquivo é migrado para carimbos `- decidido_por:` por proposta. Uma terceira
confirmação sem bloco novo continua recusada, preservando a idempotência de `OP-348`.

Verificação: `node --test --test-name-pattern "OP-348 e OP-432"
research/testes/operacao.test.js` passou com 1 teste e 0 falhas. A regressão reproduz
explicitamente o arquivo legado sem carimbos nos blocos, acrescenta a quarta proposta,
confirma somente o número 4 e verifica que nenhuma tarefa antiga é recriada.
