---
id: DEC-010
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# DEC-010 — o quórum para alterar norma escala com o nível dela; o desenho continua sendo do fluxo

O dono decidiu a **direção** da resposta ao item aberto de `DEC-009` §5 — o guardião da barra
de evidência. Este documento registra essa direção, nomeia as restrições que qualquer desenho
terá de satisfazer, e **aponta `OP-681` para cá**. Ele não desenha o mecanismo, não escolhe
número nenhum e não move estado de nada.

## 0. Por que este documento é `DEC-010`

Conferido às `00:57Z` de 2026-09-09 UTC com `find research -name "DEC-*.md" -not -name "*.log.md"`,
que varre `research/` inteiro: os identificadores em uso vão de `DEC-001` a `DEC-009`, e três não
moram lado a lado com os outros — `DEC-001` em `research/governanca/decisoes/`, `DEC-002` em
`research/migracao/` e `DEC-003` em `research/oportunidades/`. **`DEC-010` é o primeiro livre**, e
foi tomado pelo mesmo caminho que `DEC-009` §0 registrou: primeiro livre, sem renumerar nada.

## 1. A decisão do dono, verbatim

Em 2026-09-08:

> o sistema deve ser totalmente alterável pelos agentes, porém precisamos criar mecanismos para
> alterações de normas mais importantes, exemplo: quanto maior o nível da norma mais agentes
> independentes de concordar com a alteração

Não há paráfrase disto neste documento. Onde o texto acima acaba, começa inferência deste papel,
e ela está etiquetada.

## 2. O que ela responde, e por que é direção e não desenho

`DEC-009` §5 abriu uma pergunta com portador em
`research/oportunidades/OP-681-guardiao-da-barra-de-evidencia-o-que-impede-o-fluxo-de-afrou.md`
(`aberta`, `tipo: registro`, `papel_alvo: diretor`), e nomeou três candidatas sem escolher
nenhuma. A decisão acima **fixa a família da resposta**: é a candidata **(a)** de `DEC-009` §5 —
*"quórum maior para norma protegida"* — com uma diferença que muda o objeto:

- `DEC-009` §5 (a) descrevia um degrau: `AGENTS.md` §2.5 exigiria "mais atores distintos do que
  uma entrega comum". Binário — protegida ou comum;
- a decisão do dono é **graduada**: *"quanto maior o nível da norma mais agentes independentes"*.
  Existe uma escala de níveis, e o quórum é função dela.

Isso descarta nada. As candidatas **(b)** — refutador dedicado a mudança de norma — e **(c)** — a
catraca que só endurece — continuam disponíveis, e podem inclusive ser o que preenche um degrau
da escala. O que a decisão fecha é a **forma** da resposta, não o seu conteúdo.

**E não é o desenho [juízo].** Quantos níveis existem; que arquivo entra em cada um; quantos
atores cada nível pede; o que conta como "independente"; se a cobrança é de código ou de rito
conferido; e o que acontece quando não há atores elegíveis suficientes — **nada disso está
decidido, e nada disso é decidido aqui**. A §7 lista essas perguntas exatamente como estão.

## 3. O dono aqui é fonte, não gate — e a leitura contrária é a errada

A leitura óbvia deste documento é a errada: *"o dono respondeu `OP-681`, logo a dependência
humana voltou, logo `DEC-009` §4 se desfez em um dia."* Não é o que aconteceu, por três razões
que não dependem de boa vontade.

1. **`DEC-004` §5 reserva ao dono vetar e reverter *"a qualquer momento, sem justificar"*.** Ele
   falar sobre norma é o exercício dessa reserva, não a revogação da autonomia. `DEC-009` §4
   escreveu a mesma coisa sobre a própria inferência dela: *"reversível pelo dono a qualquer
   momento e sem justificar, que é o que `DEC-004` §5 lhe reserva"*.
2. **Gate é quem precisa ser esperado. Fonte é quem é lido quando fala.** Nada esperava por esta
   decisão: `OP-681` foi criada ontem com enunciado, medição e critério de morte próprios, e
   estava pegável por qualquer ator do fluxo antes desta frase existir. Se o dono não tivesse
   dito nada, o item seguiria vivo e o desenho seria escolhido pelo fluxo — que é precisamente o
   que `DEC-009` §10 mede.
3. **O que ele deu não fecha `OP-681`.** Uma direção sem números não é uma decisão implementável:
   ela recorta o espaço de desenho e deixa dentro dele todo o trabalho que `OP-681` compra —
   parecer de mérito do `revisor-critico` e conformidade do `revisor-integrador` sobre um
   mecanismo concreto. O critério de morte de `OP-681` continua **não satisfeito**.

**Consequência operacional, dita para não ser inferida ao contrário:** `OP-681` **continua
`aberta`**, continua com `papel_alvo: diretor`, e quem a tria é o planejador, não este documento
e não o dono. O teste de `DEC-009` §10 — *"`OP-681` sai de `aberta` por decisão de papel do
fluxo, **sem entrada do dono**?"* — segue de pé e agora é mais nítido, porque a direção reduziu o
espaço e não a autoria: se o item continuar parado com o espaço já recortado, o que falhou é a
autonomia, e não a falta de rumo.

## 4. Restrição 1 — o quórum pode pedir atores que não existem [medição]

Um esquema graduado só é executável se os atores que ele pede existirem. O precedente contra é
direto e está registrado: a condição 3 original de `DEC-004` §3 pedia dois refutadores, e a
anotação posterior em `DEC-004:62-68` diz, **verbatim**:

> O texto original fica registrado como foi decidido, e não é reescrito. O que ele descreve —
> dois atores **cada um instruído a refutar** — nunca foi construído: o segundo ator é o
> `revisor-integrador`, e o eixo dele é rito, não mérito.

**Correção de citação, e ela não emenda nada [medição].** `DEC-009` §5 atribui esse *"nunca foi
construído"* a `DEC-005`. A frase não está lá: conferido às `00:58Z` de 2026-09-09 UTC com
`node research/ferramentas/busca-literal.js buscar --termo "nunca foi constru" --termo "segundo
refutador" --em research/governanca`, que devolve 6 ocorrências — a única com *"nunca foi
construído"* é `DEC-004:64`, e as de `DEC-005` (linhas 42, 53 e 114) dizem *"construir o segundo
refutador"* como saída disponível, não como registro de ausência. O conteúdo que `DEC-009`
afirmou é verdadeiro; a origem é `DEC-004`, anotada por `DEC-005`. **`DEC-009` não é reescrita
por isto** — estado passado não se reescreve —, e quem for desenhar o mecanismo cita a linha
certa.

**Quantos atores distintos o acervo realmente exibe [medição].** Medido por mim às `00:59:12Z` de
2026-09-09 UTC, a partir da raiz do repositório, sobre os eventos `tarefa.transicao` de
`research/tarefas/*/eventos/` — script salvo em arquivo e rodado com `node`:

```js
// conta atores distintos em transicoes de tarefa, por janela, e colapsa
// sub-agente-N-x em agente-N (linhagem declarada). Rodar da raiz do repo.
const fs = require('fs'), path = require('path');
const raiz = 'research/tarefas';
const linhagem = a => (a.match(/^sub-(agente-\d+)-/) || [, a])[1];
const janela = dias => {
  const corte = new Date(Date.now() - dias * 864e5).toISOString();
  const rotulos = new Set(); let n = 0;
  for (const t of fs.readdirSync(raiz)) {
    const dir = path.join(raiz, t, 'eventos');
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.md')) continue;
      const fm = fs.readFileSync(path.join(dir, f), 'utf8').split('\n---')[0];
      if ((fm.match(/^tipo_evento: (.+)$/m) || [])[1] !== 'tarefa.transicao') continue;
      const q = (fm.match(/^ocorrido_em: (.+)$/m) || [])[1];
      const a = (fm.match(/^ator: (.+)$/m) || [])[1];
      if (!q || !a || q < corte) continue;
      n++; rotulos.add(a.trim());
    }
  }
  const raizes = new Set([...rotulos].map(linhagem));
  console.log(`janela=${dias}d corte=${corte} transicoes=${n} rotulos=${rotulos.size} linhagens=${raizes.size}`);
  console.log('  ' + [...raizes].sort().join(' | '));
};
console.log('agora_utc=' + new Date().toISOString());
janela(30); janela(7);
```

Saída, verbatim:

```text
agora_utc=2026-09-09T00:59:12.597Z
janela=30d corte=2026-08-10T00:59:12.599Z transicoes=1667 rotulos=90 linhagens=35
  agente-1 | agente-2 | agente-3 | agente-4 | agente-5 | agente-7 | agente-9 | arquiteto | auditoria-externa | codex-root | critico-m | critico-n | diretor | diretor-g | diretor-h | executor-k | executor-l | integrador-o | integrador-p | montador-i | montador-j | opus-rodada-1 | opus-rodada-2 | opus-rodada-3 | opus-rodada-4 | opus-rodada-5 | saneamento-a | saneamento-b | saneamento-c | saneamento-d | saneamento-e | saneamento-f | sub-auditoria-critico | sub-auditoria-executor | sub-auditoria-integrador
janela=7d corte=2026-09-02T00:59:12.764Z transicoes=323 rotulos=37 linhagens=6
  agente-1 | agente-2 | agente-3 | auditoria-externa | diretor | sub-auditoria-integrador
```

**Os três números dizem coisas diferentes, e o teto do desenho é o menor deles.**

- **90 rótulos distintos em 30 dias** é o número generoso. Ele conta `sub-agente-1-u` e
  `sub-agente-1-v` como dois, e a §6 mostra por que isso é exatamente o que não se pode fazer;
- **35 linhagens distintas em 30 dias**, colapsando `sub-agente-N-x` em `agente-N`. Ainda
  generoso: inclui rótulos de rodada única (`opus-rodada-3`, `agente-9`, `diretor-h`) que não
  estão disponíveis para serem convocados amanhã;
- **6 linhagens distintas em 7 dias** — `agente-1`, `agente-2`, `agente-3`, `auditoria-externa`,
  `diretor` e `sub-auditoria-integrador` — sobre 323 transições. **Este é o teto real.**

Consequência, e é aritmética e não opinião: um nível que peça **4 atores independentes** consome
quatro sextos do pool medido dos últimos 7 dias, **antes** das guardas de separação de
`research/ferramentas/tarefas.js`, que já reservam executor, crítico e integrador distintos por
entrega. Um nível que peça mais do que isso **trava** — não porque o desenho seja ruim, mas
porque o quórum é inatingível, e norma inatingível é norma que não se altera nem para melhor.
Quem desenhar escolhe entre baixar o número, ampliar o pool, ou declarar o travamento como
efeito desejado; **este documento não escolhe**, e registra que a escolha existe.

## 5. Restrição 2 — o laço: o mecanismo que protege norma **é** norma

O mecanismo pedido pela decisão do dono será escrito em algum lugar — um arquivo de
`research/governanca/`, uma regra em `research/ferramentas/validar.js`, uma guarda em
`tarefas.js`, ou os três. **Todos esses lugares são, eles próprios, norma alterável pelo fluxo**,
pela mesma `DEC-009` §4 que criou o problema. Logo o mecanismo tem um nível na sua própria
escala, e a pergunta não é retórica: **qual?**

O modo de falha é específico e barato:

> se o mecanismo não estiver no nível mais alto da escala que ele mesmo define, **afrouxar a
> barra deixa de ser um ato caro e passa a ser dois atos baratos**: primeiro se rebaixa o
> mecanismo — que está num degrau que pede poucos atores —, depois se afrouxa `AGENTS.md` §2.5
> com o quórum já reduzido.

É o mesmo defeito que `DEC-009` §5 nomeou para a candidata (c): *"a mais fácil de contornar por
reescrita da própria catraca"*. A decisão graduada não o resolve — ela o **generaliza**, porque
agora há uma escala inteira de degraus baratos por onde descer.

**Isto é restrição de desenho, não decisão deste papel [juízo].** Este documento **não** decreta
que o mecanismo está no nível máximo: decretar isso seria escolher um número, e escolher número é
o que a §7 deixa aberto. O que fica registrado é a **condição de adequação**: qualquer desenho
proposto para `OP-681` tem de dizer, explicitamente, em que nível ele se coloca e por que esse
nível fecha o laço em vez de abri-lo. Um desenho que não responda isso está incompleto, e o
`revisor-critico` tem aqui um ataque pronto.

Vale notar o alcance: `DEC-009` §5 já registrou que a própria `DEC-009` está sob o risco que ela
nomeia — *"a cláusula que declara a lacuna é removível pelo mesmo ato que a lacuna permite"*.
**Esta `DEC-010` herda a mesma condição**, e não há como não herdar: é o laço, e nomeá-lo é tudo
que se pode fazer sem desenhar o mecanismo.

## 6. Restrição 3 — "independente" precisa de definição operacional, e há precedente vivo

A decisão do dono diz *"agentes independentes"*. O acervo não define "independente" em lugar
nenhum executável: `tarefas.js` enforça **distinção de rótulo** — `SEPARACAO_VIOLADA`,
`QUORUM_INSUFICIENTE` —, e rótulo distinto não é independência. A medição da §4 mostra a
distância entre as duas coisas: 90 rótulos colapsam em 35 linhagens, e em 6 na janela curta.

**Há precedente vivo, e ele é do próprio acervo [medição].** Conferido às `00:58Z` de
2026-09-09 UTC com `node research/ferramentas/busca-literal.js buscar --termo "sub-agente-1-u"
--em research/tarefas/T-159`: uma ocorrência, em
`research/tarefas/T-159/eventos/000009-tarefa-transicao.md:19`. O motivo desse evento traz,
**verbatim**:

> Declaro a linhagem: sou subator de agente-1, autor do parecer bloqueante, e por isso nao fecho
> RC-T-159 nem com a razao de merito nem com a de pareamento.

Isto é independência tratada como **linhagem declarada pelo próprio ator**, e não como rótulo
diferente — um subator recusou fechar o parecer do próprio pai, com a guarda de código
satisfeita. É a semente de uma definição operacional, e é **exatamente uma ocorrência**: um ator
fez, por honestidade, o que nenhuma ferramenta cobra. Nada no fluxo obriga a declaração, nada a
verifica, e nada impede o subator seguinte de não fazê-la.

Quem desenhar decide se "independente" é linhagem declarada, sessão distinta, modelo distinto,
papel distinto, ou outra coisa — e se a declaração passa a ser cobrada. **Aqui não se decide.**

## 7. As perguntas em aberto do desenho — nenhuma respondida aqui

Estão listadas para não serem redescobertas do zero, e a lista **não** é exaustiva por decreto:
quem desenhar pode acrescentar. Nenhuma tem resposta neste documento.

1. **Quantos níveis** a escala tem, e o que distingue um degrau do seguinte;
2. **que arquivo entra em cada nível** — `AGENTS.md` §2.5, `escalada-ao-dono.md` §1, as `DEC-*`,
   `PAPEIS.md` §7, os papéis, os protocolos, `README.md`, e o resto de `research/governanca/`
   não são obviamente do mesmo degrau;
3. **quantos atores** cada nível exige, contra o teto medido na §4 (6 linhagens em 7 dias);
4. **o que conta como "independente"** (§6), e se a declaração de linhagem passa a ser cobrada
   ou continua sendo cortesia de um ator;
5. **cobrança de código ou de rito conferido** — guarda em `validar.js`/`tarefas.js`, papel novo
   com postura de refutação, ou ambos. `DEC-009` §5 (b) e (c) são as duas pontas dessa escolha;
6. **o que acontece quando não há atores elegíveis suficientes** — a alteração é recusada, fica
   pendente numa fila, escala para o dono (o que reintroduziria o gate que `DEC-009` §4
   derrubou), ou o nível degrada. Esta é a pergunta que a §4 torna urgente e não hipotética;
7. **em que nível está o próprio mecanismo** (§5), e por que esse nível fecha o laço.

## 8. O que esta decisão NÃO faz

- **não desenha o esquema.** Nenhum número de níveis, nenhum mapa arquivo→nível, nenhum quórum,
  nenhuma linha de código;
- **não propaga.** `AGENTS.md`, `research/governanca/protocolos/escalada-ao-dono.md`,
  `research/governanca/PAPEIS.md`, os papéis e as `DEC-*` anteriores ficam **sem uma linha
  mudada**. A linha de `AGENTS.md` §2.5 que aponta para `OP-681` já serve, porque `OP-681`
  passa a apontar para cá;
- **não reescreve `DEC-009` nem `DEC-004`.** A correção de citação da §4 fica registrada aqui, e
  o texto de lá permanece como foi decidido;
- **não cria tarefa** e **não move estado de oportunidade nenhuma**. `OP-681` continua `aberta`;
  triar é do planejador;
- **não toca** `OP-018`, `OP-632`, `RC-T-159-r2`, `T-161`, `DEC-008` nem `Z-067`;
- **não suspende a barra.** Até o mecanismo existir, continua valendo `DEC-009` §10: enfraquecer
  qualquer das quatro condições de `AGENTS.md` §2.5 é falha do sistema, e a providência é
  reverter primeiro.

## 9. O que muda em `OP-681`, e é só isto

O **corpo** de `OP-681` recebe um bloco declarando que a direção chegou, qual é ela, e o
identificador desta decisão. O `estado` **não** muda, o front matter fora de `atualizado_em`
**não** muda, e a seção `## Decisão` continua vazia à espera do planejador.

## 10. Como saber se falhou

- **falha se virar gate.** Se, daqui para a frente, aparecer documento ou tarefa cujo desfecho
  declarado seja "esperar o dono detalhar os níveis", a §3 não pegou e a dependência voltou com
  outro nome. Medida: o mesmo caminho de `DEC-009` §3 — procurar, em `research/`, itens não
  terminais cujo bloqueio nomeie o dono;
- **falha se `OP-681` continuar `aberta` com o espaço já recortado.** A direção reduziu o
  trabalho de desenho; se ainda assim ninguém pegar o item, o que falta não é rumo, é autonomia.
  Medida, herdada de `DEC-009` §10:
  `node research/ferramentas/oportunidades.js listar --estado aberta | grep OP-681`;
- **falha se o desenho ignorar o teto de atores.** Se o mecanismo proposto exigir, em qualquer
  nível, mais atores independentes do que o pool medido sustenta, e o desenho não disser o que
  acontece nesse caso, a §4 foi lida e não usada. Medida: rodar de novo o script da §4 na data da
  proposta e comparar com o quórum mais alto que ela pedir;
- **falha se o desenho não disser em que nível ele mesmo está.** É a §5, e é a checagem mais
  barata que o `revisor-critico` tem contra qualquer proposta que responda `OP-681`;
- **falha, e é a falha grave, se a barra afrouxar antes do mecanismo.** Idêntica à de `DEC-009`
  §10, e repetida aqui porque este documento a herda: comparar as quatro condições de
  `AGENTS.md` §2.5 contra o texto de `DEC-005` §3, que as fixa.

Nenhum desses desfechos é esta decisão errando. Todos são o que ela existe para tornar visível.
