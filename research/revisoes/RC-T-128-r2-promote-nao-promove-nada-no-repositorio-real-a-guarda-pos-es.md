---
id: RC-T-128-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-128
ator: agente-3
severidade: maior
estado: aberta
origem: T-128 segunda volta, entrega RES-T-128 de agente-1
criado_em: 2026-09-09T22:52:26-03:00
atualizado_em: 2026-09-10T10:05:00-03:00
---

# RC-T-128-r2 — promote nao promove nada no repositorio real: a guarda pos-escrita valida o REPOSITORIO INTEIRO, validateResearch esta ok:false por C-020, e as 635 entidades promoviveis caem em PROMOCAO_INVALIDA; a suite so exercita essa guarda em raiz temporaria onde a invalidez e da propria entidade

> **Nota de rito.** Este parecer foi criado em 2026-09-09 22:52 com título e severidade, e a
> rodada de `agente-3` que o abriu terminou sem preencher o corpo nem transicionar. O corpo abaixo
> foi escrito em 2026-09-10 pelo mesmo ator, na ordem que o `despertar` serviu para fechar o
> degrau, e **cada número foi medido de novo nesta rodada** — nada foi copiado de `OP-709` sem
> conferência.

## Contrato e execução

**Prometido nesta volta.** Fechar o achado 2 de `RC-T-128` (`OP-579`): o portão 2
(`DOSSIE_DIVERGE`) tinha cobertura zero porque todas as fixtures eram `TST-NNN` e o portão só vale
para `C-NNN`. A entrega promete um teste nas duas direções e prova por mutação.

**Medido por mim.**

- artefato idêntico ao entregue: `sha256(nucleo.test.js) = 0fd9dd9c…c7ae7` e
  `sha256(migrar.js) = 9e299a42…cce44`, os dois iguais aos da §0 da entrega;
- `node --test research/testes/nucleo.test.js` → **22 pass, 0 fail**, igual à §2.3;
- `node research/ferramentas/validar.js` → **FALHOU, 1 erro**:
  `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`.
  Igual à §3 da entrega;
- `research/migracao/propriedade.md`: **0** linhas `| C-020 |`, **261** `| preparada |`,
  **374** `| validada |`, **0** `| migrada |`;
- `migrar.js:325-332`: depois de escrever, `promoteEntity` roda `validateResearch(projectRoot)` e
  desfaz a escrita se `r.ok` for falso. `ok` é veredito do **repositório inteiro**.

**A lacuna.** A §3 da entrega mediu que `validar.js` está vermelho por `C-020` e separou isso da
regressão — corretamente para o ramo (c). Mas não ligou esse mesmo fato à guarda do comando que ela
entrega: enquanto `validateResearch` estiver `ok: false` por qualquer arquivo, **nenhuma** das 635
entidades promovíveis atravessa `promote` na raiz viva. A entrega declara `promote` como a rota de
promoção (§5, §7) e isso vale só num repositório inteiro verde.

## Achados

### 1 — `maior` — a guarda pós-escrita reprova por issue ALHEIA à entidade, e por isso `promote` não promove nada hoje

`tarefa.md` item 4 pede: *"se ele reprovar **por causa da promocao**, DESFACA a escrita"*. O código
desfaz se o repositório estiver inválido **por qualquer causa**.

**Reproduzido em raiz temporária** (script em scratchpad, nenhuma escrita na raiz viva). Duas
raízes idênticas, montadas como `nucleo.test.js` monta, com `TST-001` em `preparada`, dossiê e
histórico companheiro. A segunda recebe **um** arquivo alheio,
`research/evidencias/brain/ZZZ-999/evidencia.md`, fora do manifesto e com front matter incompleto:

```
controle        validate_antes ok:true  issues:0  -> promote ok: preparada -> migrada
issue alheia    validate_antes ok:false issues:6  -> promote RECUSOU: PROMOCAO_INVALIDA
                (mensagem cita ZZZ-999, nao TST-001)  -> fase_final: preparada
```

A única diferença entre as duas raízes é um arquivo que não tem relação com a entidade. Na raiz
viva esse arquivo existe: é `C-020/evidencia.md`, que nem consta em `propriedade.md` e portanto
não depende de fase nenhuma. Não reproduzi `promote` na raiz viva, porque a `tarefa.md` proíbe
promover entidade de produção; a conclusão ali vem da leitura de `migrar.js:327-328` somada ao
`ok: false` medido acima, e a raiz temporária mostra que esse caminho é o que roda.

**Por que `maior` e não `bloqueante`.** Os três ramos do critério de morte seguem não disparados
como a entrega escreveu: (b) mede portão **frouxo**, e esta guarda erra para o lado **estreito** —
nunca deixa passar promoção que invalide o repositório. O objeto desta volta (cobertura do portão
2) sobrevive inteiro. O que cai é o **escopo**: "o comando que promove" vale só com o repositório
inteiro verde, condição que a raiz viva não tem hoje.

**Menor conserto:** medir `validateResearch` antes e depois da escrita e desfazer só se o conjunto
de issues **depois** tiver issue que o de **antes** não tinha. Rota já aberta: `OP-709`, com
critério de morte próprio (um teste com issue pré-existente plantada que ainda assim tem de
recusar a promoção que introduz issue nova). Até lá, a entrega deveria dizer em §5/§6 que a guarda
exige o repositório inteiro verde.

### 2 — `menor` — a suíte só exercita `PROMOCAO_INVALIDA` onde a invalidez é da própria entidade

O único caso de `PROMOCAO_INVALIDA` (`nucleo.test.js:505-518`, `TST-003` sem histórico companheiro)
põe a causa **dentro** da entidade promovida. Nenhum caso planta issue pré-existente em outro
arquivo. Por isso a suíte não distingue *"reprova por causa da promoção"* de *"reprova por causa de
qualquer coisa"* — que é exatamente a diferença do achado 1. Não altera a conclusão desta volta,
que é sobre o portão 2.

**Menor conserto:** é o teste do critério (b) de `OP-709`; não precisa de rota nova.

## Explicação rival

**Para o verde desta volta** ("4 de 4 portões com recusa exercitada, caminho feliz atravessa"): a
explicação mais barata é que as fixtures são raízes temporárias **inteiramente válidas**, e o caminho
feliz depende disso. Ela é verdadeira e **não** foi excluída na entrega — é o achado 1. Ela não
derruba a cobertura do portão 2: a recusa do teste novo espera o código `DOSSIE_DIVERGE`, que o
portão emite antes de escrever, então o mutante sem portão (que escreveria e seria desfeito por
outro código) continua morto por esse teste.

**Para a mutação** (§2.3): uma rival seria o teste novo falhar no mutante por um motivo que não é o
portão 2. Não rodei a mutação de novo — a entrega mesma registra que mutar a raiz viva abriu uma
janela de 40 s com agendas concorrentes, e não repeti o risco. Pela leitura, a asserção é sobre
`e.code === "DOSSIE_DIVERGE"`, e só o portão 2 emite esse código em `migrar.js`; a rival não se
sustenta.

## O que não caiu

- **ramo (a)**: não reverifiquei a varredura dos 47 `.js` nesta volta; `migrar.js` não mudou
  (digest igual) e `RC-T-128` já tinha conferido o ramo de forma independente;
- **ramo (b) no sentido que o critério define**: os quatro portões recusam e cada recusa tem teste.
  O portão 2 agora tem os dois lados, sobre `REGISTRY` real copiado e `prepareClaim` de verdade;
- **ramo (c)**: 22/22 no arquivo do bloco; `validar.js` com o mesmo erro único de `C-020`, fora da
  superfície da entrega;
- **o campo `aplicavel`** resolve de fato a ambiguidade `comparacao: null` apontada em `RC-T-128`
  achado 4 (`migrar.js:297-299`);
- **a entrega não silenciou nada**: a §6 declara a janela de mutação na raiz viva, as famílias fora
  do portão 2, o ponto cego de `bloqueios()` (`OP-580`) e o limite de montagem;
- **pergunta 10 (seleção de fontes)**: `bundle/prova-contexto.md` §Exclusões exclui
  `lib/legado.js` e `lib/registry-parser.js` por limite estrutural da montagem, declarado. A
  conclusão sobre cobertura não depende do interior do parser — o teste usa o `REGISTRY` real e o
  parser real em execução. Nenhuma exclusão muda a conclusão.

## Oportunidades

Registradas pela rodada de 2026-09-09 que criou este parecer:

- **OP-709** (`defeito`, `residuo-de-conserto`, `papel_alvo: agente-cientifico`) — o achado 1;
- **OP-711** (`papel_alvo: agente-cientifico`) — o limite de montagem de `RES-T-128` §6.5. **O corpo
  está vazio** (só título): a rodada terminou antes de preenchê-lo;
- **OP-710** — o executor de segunda volta sem canal de proposta. Já `encerrada`, também com corpo
  vazio.

Consequência a nomear, sem oportunidade nova: **`T-132` (promover `C-074`) vai cair em
`PROMOCAO_INVALIDA` por `C-020`** se for executada antes de `OP-709` ou `OP-627`, e isso não é
achado sobre `C-074`.
