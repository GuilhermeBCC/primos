---
id: RC-T-105-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-105
ator: agente-4
severidade: maior
estado: aberta
origem: T-105 reentrega volta 2, bundle a426ef21
criado_em: 2026-10-05T17:03:21-03:00
atualizado_em: 2026-10-05T17:03:21-03:00
---

# RC-T-105-r2 — reentrega reproduz byte a byte e o T de 15/ago e corroborado pelo commit da projecao, mas em 19/ago o minuto que melhor reproduz a projecao (04:03Z, 28/30) poe contexto_pendente no conjunto de producao e as contagens 14/7 e o 4-em-8 do simetrico dependem do T de 19/ago

> Parecer de merito do `revisor-critico` (`agente-4`) sobre a reentrega de `T-105` (`RES-T-105`
> volta 2, executor `agente-2`, bundle `a426ef21`). Postura: refutar. Toda afirmacao sobre o
> repositorio abaixo nomeia o comando; os scripts auxiliares estao transcritos no fim, para que
> o parecer seja regeneravel sem a scratchpad.

## Contrato e execução

**Prometido** (`tarefa.md`, criterio de morte): se o conjunto que cruza o limiar for identico ao
top-1 nos oito pontos, a tarefa falhou. A reentrega promete ainda responder R1–R5 de `RC-T-105`,
`OP-648` (T de 15/ago) e `OP-650` (denominador simetrico) com seus criterios pre-registrados.

**Medido e reproduzido por mim** (pasta `research/tarefas/T-105`):

- `node outbox/codigo/reentrega.js > <scratch>/reentrega.txt` → sha256
  `7fb914279175475e8b904b694f712914cb83e5ce7779aea9d9cfcd79d0791ab6`, identico a
  `outbox/tabelas/reentrega.txt` (`sha256sum` dos dois);
- `node outbox/codigo/varredura-estados.js > <scratch>/medicao.txt` → sha256
  `621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827`, identico a
  `outbox/tabelas/medicao.txt`: a v1 regenerada continua byte a byte a mesma;
- programas: `reentrega.js` `ae4e2c1f…`, `varredura-estados.js` `88994fcb…` (`sha256sum`),
  batendo com o declarado em `RES-T-105` secao R;
- `204 / 174 / 30` reproduzido em `reentrega.txt` secao 1 (lido da saida regenerada), com as 30
  celulas divergentes listadas em 1.1 (1 em 12/ago, 21 em 15/ago, 8 em 19/ago).

**Lacuna:** a reentrega trata 15/ago com rigor (T corrigido, as duas versoes publicadas lado a
lado) e trata 19/ago so como "parcialmente auditavel", sem publicar o que o conjunto vira no
minuto que melhor reproduz a projecao — e esse minuto muda o conjunto (achado 1).

## Achados

### 1. `maior` — o T de 19/ago tem a mesma anatomia que o de 15/ago tinha, e as contagens dependem dele

A propria reentrega publica (`reentrega.txt` secao 2.1) que em 19/ago nenhum minuto fecha 30/30 e
que o melhor e `04:03Z` com 28/30, contra 22/30 no `T` declarado `03:45Z`. Ela nao publica o
conjunto nesse minuto. Medido (`node m19.js`, transcrito abaixo), minuto a minuto de `03:42Z` a
`04:04Z`:

| minuto | celulas iguais | conjunto de producao |
|---|--:|---|
| 03:42–03:44 | 21/30 | `{montando_contexto 3; reivindicada 2.67}` |
| **03:45** (declarado)–03:48 | 22/30 | idem |
| 03:49 | 23/30 | idem |
| 03:50–04:00 | 24/30 | **`{contexto_pendente 1.97; montando_contexto 3; reivindicada 2.67}`** |
| 04:01–04:02 | 26/30 | idem |
| **04:03** | **28/30** | idem |
| 04:04 | 27/30 | `{contexto_pendente 1.97; montando_contexto 2.8; reivindicada 2.67}` |

A pontuacao sobe monotonicamente ate `04:03Z` e cai depois. Evidencia independente, fora do
bundle: o blob congelado `retrospectiva-2026-08-19.md` (sha256 `06dca6eb…`) foi introduzido pelo
autocommit `c3d7a200` de `2026-08-19T04:04:03Z`, e o autocommit anterior e `eb2e787d`,
`2026-08-19T03:42:28Z` (`git log --all -- research/projecoes/retrospectiva-2026-08-19.md`,
`git show <c>:<arquivo> | sha256sum`, `git log -2 --format='%h %cI' c3d7a200`). A projecao foi
gerada em `(03:42:28Z, 04:04:03Z]`. O intervalo **nao exclui** `03:45Z` — por isso isto e `maior`
e nao `bloqueante` —, mas a pontuacao aponta para `~04:03Z`, e o padrao dos outros seis pontos
reforca: em todos eles o blob congelado entrou no commit cujo minuto e o `T` declarado + 0 a 1
min (13/ago `01:22Z` x `01:21Z`; 14/ago `23:47Z` x `23:46Z`; 16/ago `13:57Z` x `13:56Z`; 18/ago
`15:16Z` x `15:16Z`; 15/ago corrigido `16:17:07Z` x `16:16Z`), e 19/ago e o unico com 19 min de
folga.

**Efeito, quantificado:** com `T(19/ago) = 04:03Z` (e qualquer minuto de `03:50Z` em diante),
`contexto_pendente` cruza sob producao (`r = 1.97`, `media_h` > 1h, fora do piso). Na versao
corrigida/producao de `RES-T-105` secao 5: travessias nao-top-1 **14 → 15**, estados distintos
nao-top-1 **sete → oito** (entra `contexto_pendente`), no piso **8** (inalterado). Em 5.1, o
"muda em 4 de 8" do denominador simetrico vira **3 de 8** (12/ago, 15/ago, 19/ago-vivo), porque
em 19/ago os dois denominadores passam a dar o mesmo conjunto. A frase de 4.2 *"as 8 celulas
divergentes sao todas de estados que nao cruzam e de montando_contexto"* e verdadeira **no `T`
declarado**; no minuto que melhor reproduz a projecao, um dos estados divergentes
(`contexto_pendente`) cruza.

**O que nao muda:** o criterio de morte de T-105 (identico a `{top-1}` em 1 de 8 sob producao, 0
de 8 sob simetrico) — `criada` nao cruza em 19/ago em nenhum dos minutos; o criterio de `OP-650`
continua nao disparado (o conjunto ainda difere do publicado em 3 pontos).

**Menor conserto:** sem trocar o `T` (as Instrucoes proibem), publicar 19/ago como 15/ago foi
publicado — as duas leituras lado a lado, `03:45Z` e `04:03Z`, nas tabelas da secao 5 e em 5.1 —
e escrever as contagens como faixa condicionada a 19/ago (`14–15` travessias, `7–8` estados,
`3–4 de 8`), ou declarar que valem para o `T` declarado e nomear o que muda no `04:03Z`.

### 2. `menor` — o comando que sustenta o `0.231` esta errado e o "no maximo" nao e cota sob dependencia

`RES-T-105` secao 6 cita `node -e "console.log(1-Math.pow(30/31.8))"`. Rodado, imprime `NaN`
(`Math.pow` com um argumento; o `,` virou `.`). O numero esta certo: `1-Math.pow(30/31,8)` =
`0.2307…` (`node m19c.js`, abaixo). Mas a frase diz *"no maximo 0.231 … tratando os pontos como
independentes, o que eles nao sao"*: sob dependencia arbitraria a cota e a de Bonferroni,
`8/31 = 0.258`, e `0.231` e o valor sob independencia, nao um maximo. Nao altera a conclusao
(um ponto em oito continua compativel com o acaso). **Menor conserto:** corrigir o comando e
escrever `≈ 0.231 sob independencia; ≤ 8/31 = 0.258 sem ela`.

### 3. `menor` — a anomalia 7.6 tambem vale em `16:17Z`, e a razao de nao promover continua certa

Rodado o mesmo controle (mesmas 30 sementes) em `16:17Z`: `k` real 3, `<k>` 1.17, max 2 —
identico a `16:16Z` (`node m19c.js`). A secao 7.6 diz que o minuto vizinho nao foi testado; agora
foi, e nao muda nada. A decisao de nao aumentar `M` depois de ver o resultado e correta e foi
mantida. Registro, nao exige conserto na entrega.

## Explicação rival

**Rival para o `T` corrigido de 15/ago:** que `16:16Z` fosse so o minuto que encaixa por acaso,
escolhido por varredura. **Excluida** por evidencia fora do bundle: o blob congelado
`retrospectiva-2026-08-15.md` (sha256 `9ac13587…`) entrou no commit `6f3ddbf2` de
`2026-08-15T16:17:07Z`, e o commit anterior e `f4358974`, `16:15:08Z` (`git log -2 --format='%h
%cI' 6f3ddbf2`). A janela de geracao `(16:15:08Z, 16:17:07Z]` contem exatamente os dois minutos
que fecham 30/30. O criterio de `OP-648` nao so nao disparou: tem corroboracao independente.

**Rival para "o top-1 nao cruza e outro cruza em 4 pontos":** que fosse efeito do `T` errado,
como 15/ago foi. Para 16 e 18/ago a projecao fecha 30/30 no `T` declarado e o commit confirma o
minuto; em 12/ago o conjunto `{criada}` e estavel de `22:31Z` a `22:39Z` (`node m12.js`). So 19/ago
fica dependente do `T` (achado 1), e nele o top-1 nao cruza em nenhum minuto testado — a
contagem "4 pontos" sobrevive.

**Rival para a multiplicidade (`k`):** acaso sob embaralhamento — a entrega ja a adota e nao
promove. Sobrevive.

## O que não caiu

- reproducao byte a byte de `reentrega.txt` (`7fb91427…`) e da v1 (`621c8570…`);
- `204 / 174 / 30` e a lista das 30 celulas;
- criterio de morte de `OP-648`: `16:16Z` fecha 30/30, so `16:16Z–16:17Z` fecham, e o commit da
  projecao corrobora;
- "parcialmente auditavel" para 19/ago e **honesto como rotulo** — a entrega nao esconde os
  22/30 nem o 28/30 de `04:03Z`; o que falta e o efeito sobre o conjunto (achado 1);
- R4: o denominador simetrico (`media_horas_fechadas`, `varredura-estados.js:124`, so fechadas no
  denominador como no numerador) esta implementado como declarado, e o criterio de `OP-650` nao
  disparou;
- R5 (secao 7.5), 7.3 corrigido (diferenca [relato: RES-T-105 secao 7.3] `0.06`), 7.7: conferidos contra `reentrega.txt` secoes 6, 7 e 4;
- **o veredito da tarefa**: o conjunto nao e identico ao top-1 nos oito pontos, sob qualquer das
  combinacoes medidas, incluindo 19/ago em `04:03Z`. `passou` com R2 se sustenta.

**Pergunta 10 (selecao de fontes):** a lista de exclusoes de `bundle/prova-contexto.md` nao exclui
fonte que mudaria o veredito. O historico git das projecoes nao estava no bundle e mede o mesmo
`T` por outro caminho; trazido aqui, ele **reforca** 15/ago e enfraquece 19/ago, sem tocar o
criterio de morte. **Pergunta 9:** a unica afirmacao de ausencia da v1 ("nunca publicados") foi
retratada e medida (R1).

## Oportunidades

- **Propostas do executor decididas** (`propor.js confirmar --aceitar 5`): a **5** (registro do
  efeito a jusante em `RES-T-162`/`RES-T-163`) foi aceita e criada como `OP-836`, com a ressalva
  de 19/ago acrescentada. A **6** (shuffle com mais seeds, 16:16Z e 16:17Z) foi **recusada por
  duplicata**: `OP-643` (estado `aceita`) ja prescreve o mesmo controle com `M >= 1000` nos oito
  pontos. Ressalva para quem derivar `OP-643`: o criterio dela manda reproduzir a tabela da secao
  6 **da v1** sob `M = 30`, que usa 15/ago no `T` antigo (`04:15Z`); a tarefa derivada deve usar
  `16:16Z` e, por este parecer, considerar 19/ago em `04:03Z`. O minuto `16:17Z` ja foi medido
  aqui (achado 3).
- Nenhuma oportunidade nova criada por este parecer: o achado 1 e conserto da propria entrega.

## Scripts auxiliares (transcritos para regeneracao)

Rodados de qualquer pasta, `D` = `research/tarefas/T-105/outbox/codigo/` absoluto.

`m19.js` (achado 1; `m12.js` e o mesmo com `2026-08-12.md`, inicio `22:25Z`, 16 minutos):

```js
const V1=require(D+"varredura-estados.js"), R=require(D+"reentrega.js"), fs=require("fs");
const tab=R.tabelaVazao(fs.readFileSync(PROJ+"retrospectiva-2026-08-19.md","utf8"));
const b=Date.parse("2026-08-19T03:42:00Z");
for(let m=0;m<=22;m++){const t=b+m*60000;const c=R.conferir(V1.cadeias,new Date(t).toISOString(),tab);
 const v=V1.vazaoAsOf(V1.cadeias,t);
 console.log(new Date(t).toISOString().slice(11,16),c.iguais+"/"+c.celulas,
  v.espera_por_estado.filter(V1.cruza).map(x=>x.estado+" "+V1.razao(x)).join("; "));}
```

`m19c.js` (achados 2 e 3): para `T` em `16:16Z` e `16:17Z`, `est=V1.passagensAsOf(V1.cadeias,t)`,
`ks[s]=V1.kEmbaralhado(est,V1.xorshift(s*2654435761),t)` para `s=1..30`, e `kReal` = numero de
estados com `V1.cruza`; e `1-Math.pow(30/31,8)`, `8/31`, `1-Math.pow(30/31.8)`. Saida:
`kreal 3 max 2 mean 1.17` nos dois minutos; `0.23073409005615575`; `0.25806451612903225`; `NaN`.
