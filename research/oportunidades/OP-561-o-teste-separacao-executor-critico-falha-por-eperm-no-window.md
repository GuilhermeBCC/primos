---
id: OP-561
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: revisao da varredura de triagem, 2026-09-01
papel_alvo: diretor
criado_em: 2026-09-01
medido_em:
  - research/ferramentas/lease.js@aee940e31f4f
  - research/testes/operacao.test.js@ab4569918b19
atualizado_em: 2026-09-01
---

# OP-561 — o teste separacao executor critico falha por EPERM no Windows: renewLease renomeia por cima do arquivo que acabou de ler, e portao instavel vira portao ignorado

## Oportunidade

`renewLease` **le** o arquivo da lease e, duas linhas depois, **renomeia por cima dele**. No
Windows isso e corrida com o proprio sistema de arquivos: se o handle da leitura ainda nao foi
liberado, o `rename` estoura `EPERM` e a suite fica vermelha sem que nada no codigo esteja
errado.

## Por que vale

**Medido em 2026-09-01.** Numa execucao de `node test/run.js` a suite saiu **262 passando, 1
falhando**:

```
✖ separacao executor/critico: quem entrega nao revisa (264.6602ms)
  Error: EPERM: operation not permitted, rename
      at Object.renameSync (node:fs:1248:11)
      at renewLease (research/ferramentas/lease.js:164:6)
      at transitionTask (research/ferramentas/tarefas.js:1201:20)
```

Rodado isolado **tres vezes**, passou nas tres. Rodada a suite inteira de novo: **263 passando,
0 falhando**. Nao e defeito de logica — e corrida.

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

Morre se, rodando `node test/run.js` **vinte vezes seguidas** neste mesmo ambiente, a falha nao
reaparecer nenhuma vez — isto e, se o evento de 01/09 foi causado por algo externo e ja passado
(um processo segurando o diretorio temporario naquele minuto) e nao pelo padrao do codigo.

Registrado o que **nao** serve como morte: passar tres vezes isoladamente, que ja foi feito e
nao mediu nada — o teste isolado nao disputa disco com os outros 262.

## Busca de duplicata

Buscado em `research/oportunidades/` por `EPERM|flaky|instavel|renameSync|lease`:

- **`OP-141`** (aberta): `montar-contexto.js` nao congela ferramentas no bundle. Toca o mesmo
  arquivo, assunto diferente — congelamento, nao escrita atomica;
- nenhuma OP menciona `EPERM`, `renameSync` ou teste intermitente.

Nao e duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. -->
