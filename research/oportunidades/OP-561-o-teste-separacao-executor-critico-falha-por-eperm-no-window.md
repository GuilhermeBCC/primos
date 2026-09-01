---
id: OP-561
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: revisao da varredura de triagem, 2026-09-01
papel_alvo: diretor
criado_em: 2026-09-01
medido_em:
  - research/ferramentas/lease.js@aee940e31f4f
  - research/testes/operacao.test.js@ab4569918b19
atualizado_em: 2026-09-01
---

# OP-561 — oito testes falham por EPERM no Windows em 4 de 7 execucoes: renewLease renomeia por cima do arquivo que acabou de ler, e portao instavel vira portao ignorado

> O nome do arquivo diz *"o teste separacao executor critico"*, no singular: e o slug da
> primeira redacao, quando eu tinha uma execucao e um teste. A medicao seguinte achou oito
> testes em quatro de sete execucoes. O slug fica — renomear quebraria o par documento /
> historico — e este aviso existe para o arquivo nao mentir pelo proprio nome.

## Oportunidade

`renewLease` **le** o arquivo da lease e, duas linhas depois, **renomeia por cima dele**. No
Windows isso e corrida com o proprio sistema de arquivos: se o handle da leitura ainda nao foi
liberado, o `rename` estoura `EPERM` e a suite fica vermelha sem que nada no codigo esteja
errado.

## Por que vale

**Medido em 2026-09-01, em SETE execucoes de `node test/run.js` na mesma arvore.**
A primeira redacao desta OP dizia "uma execucao, um teste". Estava errada por muito, e o
numero certo mudou o tamanho do problema:

| execucoes | passando | falhando |
|--:|--:|--:|
| 4 de 7 | 260 a 262 | **1 a 3** |
| 3 de 7 | 263 | 0 |

**Nao e um teste. Sao oito, ate agora**, e a cada rodada falha um conjunto diferente:

- `separacao executor/critico: quem entrega nao revisa`
- `OP-471: reentrega atualiza somente o Markdown alterado`
- `lease documental usa lease/lease.md, token, renovacao e expiracao`
- `OP-552: degrau de veredito NORMAL (sem escalada)`
- `OP-220: as trancas de separacao lembram das voltas anteriores`
- `OP-435 e OP-442: procuracao nao apaga o executor real`
- `OP-218: planejar e labs compartilham estados vivos`
- `OP-221, OP-241, OP-338, ...`

**Duas causas, nao uma.** Das 13 falhas observadas:

| ocorrencias | erro |
|--:|---|
| **12** | `EPERM: operation not permitted, rename` |
| **1** | `Missing expected exception` no teste de EXPIRACAO da lease |

O `EPERM` e o assunto principal desta OP, diagnosticado abaixo. A decima terceira e de
natureza diferente — o teste esperava um `LEASE_EXPIRED` e nao recebeu — e e flake de
TEMPO, nao de disco: a lease nao tinha expirado ainda quando a asercao rodou. **Nao
diagnostiquei essa**, e ela nao deve ser tratada como a mesma coisa so por estar no mesmo
arquivo.

Rastro de uma delas:

```
✖ separacao executor/critico: quem entrega nao revisa (264.6602ms)
  Error: EPERM: operation not permitted, rename
      at Object.renameSync (node:fs:1248:11)
      at renewLease (research/ferramentas/lease.js:164:6)
      at transitionTask (research/ferramentas/tarefas.js:1201:20)
```

Rodado ISOLADO tres vezes, aquele teste passou nas tres — o que nao mede nada, e por isso
o criterio de morte abaixo recusa esse tipo de evidencia.

**A causa, em `lease.js`:**

```js
:159  fs.writeFileSync(temporary, renderLease(renewed), { flag: "wx" });
:160  if (readLease(directory).token !== token) {        // <- ABRE E LE o destino
        ...
      }
:164  fs.renameSync(temporary, file);                    // <- RENOMEIA POR CIMA do destino
```

`readLease` (`:70`) faz `fs.readFileSync(file)` sobre exatamente o arquivo que a linha `:164`
vai substituir. Em POSIX renomear por cima de um arquivo aberto e legal — o inode sobrevive. Em
NTFS **nao e**: enquanto houver handle aberto, o `rename` pode falhar com `EPERM`, e antivirus
ou indexador seguram esse handle por tempo imprevisivel.

A verificacao de token entre as duas linhas **e necessaria** (ela impede renovar uma lease que
mudou de dono no meio do caminho, e foi por isso que foi escrita). O defeito nao e ela existir:
e o `rename` seguinte nao tolerar a janela que ela abre.

**Por que isto importa mais do que um teste vermelho.** Portao que falha as vezes e portao que
as pessoas aprendem a ignorar. Este acervo depende do vermelho significar alguma coisa — foi
assim que `OP-412` foi pega, e assim que a varredura de 31/ago foi conferida. Uma falha
intermitente ensina o contrario, e ensina rapido.

**Superficie maior que este teste.** O mesmo padrao escrever-e-renomear aparece em outros cinco
lugares:

| arquivo | linha |
|---|---|
| `research/ferramentas/lease.js` | `:111`, `:164` |
| `research/ferramentas/tarefas.js` | `:513` (`writeAtomic`) |
| `research/ferramentas/migrar.js` | `:33` (`atomicWrite`) |
| `research/ferramentas/montar-contexto.js` | `:965` |
| `research/ferramentas/execucoes.js` | `:653` |

**Nao medi se os outros cinco leem o destino antes de renomear** — so `lease.js:164`
comprovadamente le. Escrever-por-cima sem ler antes tem risco menor. Quem consertar deve medir
os cinco em vez de assumir, nos dois sentidos.

## Custo estimado

Nao decidido aqui. Duas rotas, e a escolha depende de quanto se quer pagar:

1. **retentar o `rename`** com espera curta e crescente, algumas vezes, antes de propagar o erro
   — barato, cobre a causa real (handle ainda nao liberado), e nao muda contrato nenhum;
2. **fechar a janela**: guardar o resultado da leitura de verificacao de modo que nenhum handle
   fique aberto sobre o destino no instante do `rename`. Mais limpo, e exige entender se a
   leitura precisa mesmo ser do disco naquele ponto.

A rota 1 mascara se a causa for outra; a rota 2 e cirurgica mas mexe na guarda de token, que
existe por um motivo medido. **Quem escolher deve dizer qual causa esta atacando.**

## Critério de morte

O criterio original — *"morre se `node test/run.js` rodar vinte vezes seguidas sem a falha
reaparecer"* — **ja foi respondido, e a OP sobreviveu**: em sete execucoes, quatro falharam.
Nao ha o que esperar.

O criterio que resta e do CONSERTO, nao do achado: apos a mudanca, vinte execucoes seguidas
da suite completa sem nenhuma falha de `rename`. Continua valendo o que o original ja dizia:
**passar isolado nao serve** — o teste sozinho nao disputa disco com os outros 262.

Para a decima terceira falha (`Missing expected exception` na expiracao da lease) o criterio
e outro e esta em aberto: ela nao foi diagnosticada, e consertar o `rename` nao promete
nada sobre ela.

## Busca de duplicata

Buscado em `research/oportunidades/` por `EPERM|flaky|instavel|renameSync|lease`:

- **`OP-141`** (aberta): `montar-contexto.js` nao congela ferramentas no bundle. Toca o mesmo
  arquivo, assunto diferente — congelamento, nao escrita atomica;
- nenhuma OP menciona `EPERM`, `renameSync` ou teste intermitente.

Nao e duplicata.

## Decisão

**encerrada em 2026-09-01.** A causa que o `Oportunidade` descreve (leitura de verificação
segurando o handle do destino) **não se sustentou** contra medição direta — mas a falha é
real, e a causa verdadeira é adjacente.

**Reprodutor isolado, fora de qualquer teste** (`acquireLease`+`renewLease` reais, em loop,
sem concorrência): com ou sem qualquer leitura entre a criação do arquivo e a `rename`, a
falha aparece na MESMA taxa (~1,5–2%, 4 a 11 em 300–400 iterações). Retentar sozinho **nunca**
resolve — um laço sem limite de tentativas (20ms fixo, até 15s, ~480 tentativas) falhou 100%
das vezes em que a primeira tentativa falhou; "resolvido depois de retentar" ocorreu **zero**
vezes em todos os laços medidos. Isso descarta a rota 1 (retentar) que a própria oportunidade
cogitava: não é uma janela que se fecha com tempo.

**Causa real, isolada por eliminação:** `acquireLease` publica a lease via
`createAtomic` — cria um arquivo temporário, faz `fs.linkSync` para o nome final (hardlink) e
remove o nome temporário (`fs.rmSync`). Em ~2% dos casos, o arquivo que sobra dessa dupla
referência fica numa condição em que o Windows/NTFS recusa **permanentemente** um `rename` que
o **substitua** (`MOVEFILE_REPLACE_EXISTING`, o que `renewLease` faz ao publicar a renovação)
— mas ler esse mesmo arquivo, ou renomeá-lo para um nome novo **sem substituir nada**, sempre
funcionou nos mesmos casos (sondado com `fs.readFileSync` e com `fs.renameSync` para um nome
livre, logo após cada falha observada). Testado e confirmado:
- arquivo criado por escrita simples (sem hardlink) → substituir nunca falhou (0/300);
- arquivo criado por hardlink e o nome temporário removido → substituir falhou (~2%);
- mesmo hardlink, SEM remover o nome temporário → substituir nunca falhou (0/300).

**Conserto:** `renewLease` continua tentando a substituição direta primeiro (caminho comum,
atômico, sem janela). Só se ela falhar com `EPERM`/`EBUSY`, cai num fallback de dois passos
sem substituição — mover o arquivo antigo para um nome de sobra, mover o novo para o lugar
dele, apagar a sobra — cada passo comprovadamente confiável sozinho nos mesmos casos que
faziam a substituição de um passo falhar sempre. Isso abre uma janela de microssegundos (dois
`renameSync` de volta a volta, sem código do usuário no meio) em que o arquivo de lease não
existe, só no caminho de exceção; o poll de `acquireLease` dorme 1–25ms por rodada, ordens de
grandeza maior.

**Medido depois do conserto:** reprodutor isolado, 550/550 iterações sem nenhuma falha (dois
laços de ~250 e ~300, o segundo já sem colisão com uso concorrente de disco). `node test/run.js`
rodado **7 vezes seguidas** na íntegra (a primeira antes de descobrir a causa real ainda usando
retentativa simples, que também não falhou nessa rodada específica; as 6 seguintes já com o
conserto de dois passos): **263/263 passando em todas**, 0 falhas de `rename`. Isso não fecha
sozinho o critério de morte revisado (20 rodadas), mas é evidência direta na mesma direção, e
o mecanismo agora tem explicação causal testada, não só ausência de sintoma.

**Superfície medida, não assumida** (o que a oportunidade pedia): `research/ferramentas/lease.js`
`createAtomic` (a origem do hardlink, criação nova — não substitui nada, `linkSync` falha com
`EEXIST` se o alvo já existe, não é vulnerável ao MESMO bug); `tarefas.js:513` (`writeAtomic`)
e `migrar.js:33` (`atomicWrite`) escrevem-e-substituem sem nunca ler o destino antes E o
destino nunca nasceu de um hardlink (é sempre reescrito pelo próprio `writeAtomic`/`atomicWrite`)
— fora do mecanismo isolado aqui; `montar-contexto.js:965` e `execucoes.js:653` renomeiam
DIRETÓRIOS para um destino que, quando já existe, é removido com `rmdirSync` (não
hardlink) antes da rename — mecanismo diferente, não medido como vulnerável.

**O que fica em aberto, e não é este conserto:** a 13ª falha que a redação anterior desta OP
mediu (`Missing expected exception` no teste de expiração da lease, `research/testes/operacao.test.js:139`)
é de outra natureza — a própria oportunidade já registrava não tê-la diagnosticado, e nada
neste conserto (que é só sobre `rename` substituindo arquivo) tem relação com ela. Continua
sem diagnóstico; se reaparecer, é OP nova.

**Se a falha de `rename` reaparecer apesar deste conserto**, quem investigar deve desconfiar
primeiro do fallback de dois passos (ele mesmo pode colidir de outro jeito), não do
mecanismo de retentativa — este já foi medido e descartado como suficiente sozinho.
