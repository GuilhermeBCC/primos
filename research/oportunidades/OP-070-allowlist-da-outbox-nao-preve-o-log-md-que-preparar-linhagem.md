---
id: OP-070
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-035
papel_alvo: montador-contexto
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-070 — allowlist da outbox nao preve o .log.md que preparar-linhagem.js emite: 5 caminhos previstos, 6 arquivos escritos

## Oportunidade

`preparar-linhagem.js --destino` emite, por documento preparado, **dois** arquivos na `outbox/`
— o preparado e o histórico `.log.md` que `historico-de-arquivo.md` exige — mas a allowlist
congelada na montagem enumera só o primeiro, e o ponto de enforcement **nega** o segundo.
Medido em T-035, com a allowlist de 5 caminhos deste bundle:

    node research/ferramentas/montar-contexto.js validate-outbox --bundle research/tarefas/T-035/bundle       --path linhagens/gea/GEA-01-hipotese-espectral-aneis.md
    -> { "path": ".../outbox/linhagens/gea/GEA-01-hipotese-espectral-aneis.md" }

    node research/ferramentas/montar-contexto.js validate-outbox --bundle research/tarefas/T-035/bundle       --path linhagens/gea/GEA-01-hipotese-espectral-aneis.log.md
    -> [OUTBOX_DENIED] Saida nao autorizada: linhagens/gea/GEA-01-hipotese-espectral-aneis.log.md

A ferramenta grava o `.log.md` por `fs` direto e nunca consulta `validateOutboxWrite`, então
**nada barra a escrita** — a negação só aparece se alguém for conferir depois. O comentário em
`preparar-linhagem.js:23` afirma que a restrição de escrita "e enforcada em
montar-contexto.js#validateOutboxWrite", e para este caminho ela não é.

Falseável: montar um bundle de migração cuja allowlist inclua `linhagens/<pfx>/<ID>.log.md` —
opcional, pela chave `outbox_opcional` que `OP-036` criou — e verificar que `validate-outbox`
aceita os dois caminhos e que a execução não produz nenhum terceiro.

## Por que vale

A allowlist é a fronteira de escrita que o revisor confere. Se ela diverge, por construção, do
que a ferramenta autorizada emite, então **toda** execução de migração termina com uma
divergência que não é falta do executor — e o revisor tem de decidir, caso a caso, se está
olhando um resíduo previsível ou uma escrita avulsa. As duas coisas ficam indistinguíveis, que
é exatamente o que a allowlist existe para separar.

Não fazer custa: cada tarefa de linhagem futura repete o achado, e a repetição treina o revisor
a tolerar caminho fora da allowlist — o que apaga o sinal quando a escrita avulsa for real.

Isto é `divergencia-nao-comparada` no sentido estrito: a norma (allowlist) e o código
(`preparar-linhagem.js`) descrevem o mesmo fato — quais arquivos existem na outbox ao final —
e nada os comparava até o primeiro exercício real.

## Custo estimado

Baixo. Uma linha por documento na allowlist gerada na montagem, ou a derivação automática do
`.log.md` a partir de cada `linhagens/<pfx>/<ID>.md` já listado. O que a encareceria é decidir
o contrário — mudar `preparar-linhagem.js` para não emitir histórico —, e isso é caro porque
quebra `historico-de-arquivo.md`, que não é do escopo desta oportunidade.

## Critério de morte

A tarefa derivada falha se, após a correção, uma execução de `preparar-linhagem.js --destino`
sobre uma lista de N documentos ainda produzir **qualquer** caminho na `outbox/` ausente da
allowlist. Uma tentativa; se o conjunto emitido não for função determinística da lista de
trabalho, a via de derivar a allowlist da lista está errada e o problema é outro — pivotar para
validação pós-execução em vez de predição na montagem.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `allowlist`, `outbox`, `log.md`,
`historico-de-arquivo` e `preparar-linhagem`. Quatro vizinhas reais, nenhuma cobrindo este eixo:

- **`OP-047` (encerrada)** — a mais próxima: trata do `.log.md` **na mesma rota `--destino`**,
  mas do `alvo`/`id` apontarem para caminho transitório. **Conferido nesta rodada que o conserto
  dela está de pé:** `preparar-linhagem.js:352-358` reescreve `alvo` no `aplicar` em vez de
  copiar o arquivo como está. Logo o `.log.md` que esta tarefa produziu carregar
  `alvo: research/tarefas/T-035/outbox/...` é o estado **pré-`aplicar` esperado**, e não
  regressão de `OP-047`. `OP-047` mede o *conteúdo* do histórico; esta mede se ele *pode existir*;
- **`OP-036` (encerrada)** — allowlist colidindo com o papel, no caso `propostas.md`. Foi ela que
  separou "o que pode escrever" de "o que tem de existir" e criou `outbox_opcional`. É o
  **mecanismo que esta oportunidade usaria**, não o mesmo defeito: lá a saída faltante vinha do
  documento do papel, aqui vem da ferramenta que o papel manda rodar;
- **`OP-017`** — criou a rota `--destino` e a fronteira de escrita, mas não enumera o que a rota
  emite;
- **`OP-039`** e **`OP-048`** — outros eixos da mesma ferramenta (transcrição de declaração,
  lista multi-população). Não tocam allowlist.

Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
