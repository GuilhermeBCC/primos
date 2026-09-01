---
id: OP-424
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe: divergencia-nao-comparada
estado: encerrada
origem: T-081 via RC-T-081
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-424 — o extrato congelado de ERD-1973 transcreve n > 2k onde a imagem traz n >= 2k, e a diferenca decide se (1) e (2) se tocam em n = 2k

> Medida pelo executor de `T-081` (§7.1 da entrega) e **reconferida de forma independente** pelo
> revisor-critico em `RC-T-081` ("O que nao caiu", item 4). Encaminhada por `agente-2` ao
> confirmar `outbox/propostas.md` de `T-081`.

## Oportunidade

O extrato `research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.md` transcreve a
linha do *Satz* com `>` simples onde a imagem do scan traz o sinal de **duas barras**. Duas linhas
do extrato estao afetadas, e as duas na mesma direcao:

| local no extrato | extrato diz | imagem diz |
|---|---|---|
| §3, linha 92 (linha do *Satz*) | `ist für n > 2 k` | `ist für n ≧ 2k` |
| §3, linha 84 (primeira linha do corpo) | `daß für 2 < 2k < n` | `daß für 2 < 2k ≦ n` |

Falseavel: renderize a folha 1 do PDF congelado (`sha256
2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0`) e leia as duas linhas. O comando
esta em `T-081/outbox/resultado.md` §3 (comandos 4 e 5).

## Por que vale

**O ganho concreto, e ele nao e tipografico.** `n > 2k` **exclui** o caso `n = 2k`, que e exatamente
onde `(2)` age. Sob a grafia do extrato, `(1)` nao valeria no ponto onde `(2)` a corta, o par
`(1)`/`(2)` **nao se tocaria**, e o *"ist in einem gewissen Sinne scharf"* do proprio artigo ficaria
sem ponto de contato — isto e, a leitura do OCR torna o artigo internamente incoerente. Sob a
imagem, `(1)` e `(2)` se encontram em `n = 2k` e o par fecha, dando
`V((2k sobre k)) = (1+o(1)) · k log 4 / log k`.

**Que e erro do OCR e nao da leitura da imagem, esta medido e nao suposto.** O discriminador esta
*dentro da mesma linha*: a linha do *Satz* traz `ε > 0` e `k > k₀(ε)` com `>` simples e `n ≧ 2k`
com barra dupla, no mesmo tipo e na mesma passada de renderizacao; o controle 1 repete o padrao com
`2 < 2k ≦ n`. Um dano de scan que apagasse a segunda barra teria de apaga-la **so nos dois lugares
onde ela existe e em nenhum dos tres onde nao existe** — que e assinatura de normalizacao
sistematica `≧`→`>` do motor de OCR, nao de dano local.

**O que se perde ao nao fazer.** O extrato e **fonte congelada** de outras tarefas: `T-080` ja o
consumiu, e qualquer montagem futura que congele `ERD-1973-29` entrega a faixa de `(1)` errada por
um glifo. Um erro que inverte a coerencia interna do artigo circulando como fonte primaria e o pior
tipo de passivo, porque ninguem rio abaixo tem motivo para desconfiar dele.

## Custo estimado

**Baixo para medir — ja esta medido — e a decisao e que custa.** Quem consertar precisa decidir
**qual** dos dois caminhos de `AGENTS.md` §2.4 se aplica:

- **reescrever a fonte congelada**, corrigindo as duas linhas, o que muda o `sha256` do extrato e
  invalida as guardas de bundle de toda tarefa que ja o congelou; ou
- **anotar a divergencia ao lado**, deixando o extrato intacto e acrescentando um bloco de erratas
  que o leitor encontra antes de usar as linhas afetadas.

`T-081` **nao editou** o extrato: as Instrucoes §8 proibiam, e reescrever fonte congelada e
oportunidade, nao edicao. A escolha entre os dois caminhos e o trabalho real desta oportunidade, e
nao e do executor que a mediu.

## Critério de morte

A tarefa derivada falha se, renderizada a folha 1 do PDF congelado no controle de legibilidade
pre-registrado em `T-081/bundle/instrucoes.md` §5, as linhas 84 e 92 **nao** mostrarem o sinal de
duas barras — isto e, se a imagem confirmar o `>` simples do extrato. Nesse caso o extrato esta
certo, a divergencia nao existe, e o negativo tem de vir com o comando de renderizacao, o DPI e o
recorte exibido.

## Busca de duplicata

Varri `research/oportunidades/` pelos vizinhos plausiveis. `OP-275` (extensao bibliografica do
artigo) e `OP-274`/`PREC-C093` (atribuicao) tocam o mesmo artigo mas outro objeto. `OP-278` mede
uma afirmacao de ausencia sobre `Ω` na cadeia `T-080` §5 — objeto distinto, embora a mesma fonte.
Nao encontrei oportunidade que registre divergencia glifo-a-glifo entre o extrato de `ERD-1973` e a
imagem do scan.

## Decisão

Consertado. O extrato `research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.md`
ganhou uma seção 7 ("Errata medida (OP-424)") que documenta a divergência entre a saída do
`pdftotext` (linhas 84 e 92 da seção 3: `>`/`<` simples) e a imagem do PDF congelado, já
transcrita e confirmada em `T-081/outbox/resultado.md` §3 (controles 1 e 2, ambos LEGÍVEL) e
reconferida em `RC-T-081`. Escolhi o caminho de **anotar ao lado**, não reescrever o verbatim
da seção 3: `AGENTS.md` §2.4 diz que registro histórico datado se clarifica com nota, não se
reescreve, e a seção 3 já se declara "sem edição" — mudar os glifos ali quebraria essa
invariante sem necessidade, já que a divergência não estava no hash do PDF (guardado pelas
tarefas T-080/T-081) mas na transcrição textual, que não tinha guarda de hash própria. A nova
seção 7 diz explicitamente a quem ler a seção 3 para usar `≧`/`≦` nas linhas 84 e 92, não
`>`/`<`, e por que isso decide se `(1)` e `(2)` se tocam em `n = 2k`. Histórico registrado em
`research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.log.md`.
