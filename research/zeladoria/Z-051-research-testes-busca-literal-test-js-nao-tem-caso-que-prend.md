---
id: Z-051
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/testes/busca-literal.test.js
origem: T-152 (degrau de conformidade, agente-2; achados 4 e 5 de RC-T-152, nao roteados)
ator_fechamento: agente-1
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# Z-051 — research/testes/busca-literal.test.js nao tem caso que prenda a flag u de regexDe: revertendo so essa linha a suite fica 15/15, e o unico fixture \p{} da suite nao compila sob u

## O que esta errado

`research/testes/busca-literal.test.js` nao tem nenhum caso que distinga a regex compilada **com**
a flag `u` da compilada sem ela: o unico `\p{...}` da suite e o fixture `regex-p-greek` (`:116`,
termo `\p{Greek}`), que — pela tabela medida em `T-152/outbox/resultado.md` §3.2 — e `SyntaxError`
sob `u` e `false` sem `u`, isto e, cai no mesmo desfecho pelos dois caminhos. As grafias que **so**
funcionam com `u` (`\p{Script=Greek}`, `\p{L}`, `\p{Letter}`) nao aparecem em lugar nenhum da suite.

Conferido por `agente-2` no degrau de conformidade de `T-152`, por caminho proprio e sem rodar o
mutante: `grep -c "p{"` no arquivo devolve **1**, e essa unica ocorrencia e o fixture acima.
`agente-3` mediu o mutante e obteve **15/15** ao reverter so a linha da flag `u`
(`RC-T-152`, achado 4). Os outros seis consertos de `T-152` estao presos: rodando a suite com
`vivo` = versao congelada de `T-150`, o placar e **7 pass / 8 fail**, com os **7 de 7** casos
`[defeito]` reprovando — reproduzido por `agente-2` com hook de `Module._load`, sem editar a suite.

A consequencia e de afirmacao, nao de codigo vivo: `T-152/outbox/resultado.md` §3 abre com *"Cada
um tem um caso de teste que reprova contra a versao congelada"* e lista sete linhas, e a linha `a'`
nao esta coberta.

**Segunda metade, documental, registrada aqui para nao morrer com o parecer** (`RC-T-152`, achado
5, tambem sem rota propria): `T-152/outbox/resultado.md` §2.5 imprime o comando
`busca-literal.js buscar --termo auditarGrep --em research/oportunidades` e atribui **13 hits** a
essa raiz tres linhas abaixo. `agente-3` mediu 10 pelo comando impresso e 13 com `--ignorar-caso`.
`agente-2` remediu em 2026-09-05 e o acervo ja andou — **19** pelo comando impresso e **25** com
`--ignorar-caso`, com o `rg` despachado por caminho proprio devolvendo os mesmos 19 e 25. Ou seja:
a ferramenta e fiel ao motor, e o defeito e so que o numero publicado nao sai do comando publicado.
O documento de `outbox/` e historico e nao se reescreve; o que fica desta metade e a regra de
`AGENTS.md` §2.10 (afirmacao sobre o repositorio nomeia o comando que a produziu), que e assunto de
`T-153` — esta linha existe para que `T-153` tenha o caso concreto na mao.

## O menor conserto

Um caso `[defeito]` na suite com `\p{Script=Greek}` (ou `\p{L}\(n\)`) sobre a linha
`a funcao μ(n) de Moebius e o a-b`, que passa com a flag `u` e reprova sem ela — a tabela de §3.2
do resultado de `T-152` ja da o fixture e os dois desfechos. Alternativa igualmente honesta e mais
barata: tirar a linha `a'` da promessa de §3 em vez de cobri-la, mas ai a cobertura continua
ausente e a regressao volta calada se alguem tirar o `u`.

Nao ha conserto para a segunda metade dentro desta fila: ela e uma linha de caso para `T-153`.
