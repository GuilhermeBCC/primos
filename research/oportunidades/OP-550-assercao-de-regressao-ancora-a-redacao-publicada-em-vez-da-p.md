---
id: OP-550
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-131
papel_alvo: revisor-critico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-550 — assercao de regressao ancora a redacao publicada em vez da propriedade que ela deve ter: nucleo.test.js afirma o literal '12 das 630 entidades do manifesto estao em migrada' dentro de uma linha cujo slot e a CONDICAO de encerramento, fixando em suite uma condicao falsa

## Oportunidade

`research/testes/nucleo.test.js` afirma o literal
`/12 das 630 entidades do manifesto estao em `migrada`/` sobre a saída de `renderIndex`, e a
linha em que esse literal cai é `> pode cair quando <...>.` — o slot de uma **condição** de
encerramento, não de um estado. Com isso a suíte fixa em verde a afirmação de que a leitura do
`REGISTRY` pode cair com 12 das 630 entidades migradas, quando a regra escrita no ramo anterior
da mesma função exige **todas**. Falseável: se o texto for corrigido para separar condição de
estado, este teste fica vermelho sem que nada tenha regredido.

Medido em 2026-08-31 sobre `research/ferramentas/projetar.js`:482–483 e `descreveMigracao`
(:419–424):

```
migradas=0/630   -> "pode cair quando nenhuma das 630 entidades do manifesto alcancou a fase `migrada`."
migradas=12/630  -> "pode cair quando 12 das 630 entidades do manifesto estao em `migrada`."
migradas=629/630 -> "pode cair quando 629 das 630 entidades do manifesto estao em `migrada`."
```

## Por que vale

A classe é geral e não é de `T-131`: **toda `assert.match` sobre prosa gerada fixa a redação, não
a propriedade.** Quando a redação está certa isso só encarece o refactor; quando está errada, o
teste vira o obstáculo ao conserto — quem for arrumar a frase vê um teste vermelho dizendo que
ela está correta, e a leitura natural é que quem está errado é o conserto. Um defeito sem teste é
uma omissão; um defeito com teste é um requisito.

O ganho concreto é ter uma regra sobre como ancorar texto derivado de estado: asseverar a
**propriedade** (`a condição publicada nomeia o total, não o parcial`) em vez do **literal**
(`"12 das 630"`). O que se perde ao não fazer: o defeito de `T-131` fica protegido por suíte, e a
próxima frase gerada errada será ancorada do mesmo jeito, porque o padrão está agora exemplificado
no arquivo de teste mais lido do projeto.

Vale registrar que este achado nasceu do caso em que o mecanismo escrito para tornar um estado
futuro visível foi testado só no estado presente — a estrutura abstrata que a própria entrega de
`T-131` enuncia na §11 e que o teste dela não cumpriu.

## Custo estimado

**Baixo para o caso concreto:** duas linhas — separar condição de estado em `projetar.js`:483 e
trocar a asserção correspondente em `nucleo.test.js`, mais uma `assert.doesNotMatch` no regime
`migradas = total - 1`, que hoje passa e não deveria.

**Médio para a varredura da classe:** exige um levantamento de todas as `assert.match` sobre saída
de `render*` no repositório e um julgamento caso a caso — asseverar propriedade nem sempre é
possível sem reescrever o renderizador, e forçar a regra onde ela não cabe trocaria um defeito
por outro. O que a torna cara é esse julgamento, não a edição.

## Critério de morte

**(a)** se a varredura encontrar que as `assert.match` sobre prosa gerada são todas sobre redações
corretas e nenhuma outra ancora enunciado falso, a generalização **falha** — o achado é
verdadeiro mas particular a `T-131`, e a tarefa derivada encerra com o conserto de duas linhas e
diz isso por escrito;

**(b)** se a regra proposta (asseverar propriedade, não literal) não puder ser aplicada a pelo
menos metade das ocorrências sem reescrever o renderizador que as produz, a tarefa **falha** — a
regra é mais cara que o defeito que evita, e a resposta certa passa a ser um comentário ao lado de
cada asserção de literal, não uma reescrita.

## Busca de duplicata

Buscado antes de fechar o corpo, e os comandos rodaram:

```
node research/ferramentas/oportunidades.js listar --papel-alvo revisor-critico --estado aberta
grep -ril "assert.match|ancora a redacao|ancorar literal|fixa a redacao" research/oportunidades/
```

- a listagem devolve **17** abertas com `papel_alvo: revisor-critico` (OP-304, OP-305, OP-347,
  OP-364, OP-369, OP-373, OP-428, OP-436, OP-439, OP-447, OP-479, OP-517, OP-520, OP-527,
  OP-536, OP-547 e esta). As seis ultimas nao apareciam nas 12 que a ordem de `T-131` colou —
  o teto de 12 corta, e por isso a listagem foi rodada em vez de confiar na ordem;
- o `grep` por tema devolve **so** os dois arquivos desta propria oportunidade. Nenhuma aberta
  fala de `assert.match`, de ancoragem de literal, ou de teste que fixa redacao;
- `OP-533` e o par mais proximo em tema (`presente_em` sem consumidor) e **nao e duplicata**:
  ela e sobre campo publicado que ninguem le; esta e sobre assercao que ancora redacao errada;
- `OP-534` e sobre `prova-contexto.md` declarar `Exclusoes` vazia — outra classe.

A classe `divergencia-nao-comparada` foi escolhida porque o que falta e a comparacao entre o que
a assercao afirma e a propriedade que a linha deveria ter.

## Decisão

**Encerrada em 2026-09-01** (conserto já aplicado por outra rodada desta sessão; texto da
Decisão preenchido agora para bater com o `estado` do front matter — historico entrada 3 já
registrava o motivo). Conserto real do caso concreto: `research/ferramentas/projetar.js` ganhou
`descreveCondicaoMigracao(stats)`, separada de `descreveMigracao(stats)` — a primeira publica a
**condição restante** (quantas entidades faltam alcançar `migrada`), a segunda publica o
**estado atual** (quantas já alcançaram). Antes as duas frases eram a mesma função reaproveitada
no slot errado, e por isso a suíte fixava `"12 das 630 entidades... estão em `migrada`"` dentro
da frase `"> pode cair quando <condição>"` — um estado parcial lido como se fosse a condição de
encerramento. `research/testes/nucleo.test.js`, teste `"criterio de encerramento nao declara
coincidencia enquanto qualquer camada divergir"`, confere agora os regimes `12/630` (`"pode
cair quando as 618 entidades restantes alcancarem a fase `migrada`"`) e `629/630` (`"...as 1
entidades restantes..."`), com `assert.doesNotMatch` no literal antigo (`"629 das 630
entidades"` não pode aparecer como se fosse a condição). `node --test
research/testes/nucleo.test.js` — verde.

Ramo (a)/(b) do critério de morte desta OP (varredura geral de `assert.match` sobre prosa
gerada) não foi objeto desta rodada — o historico da entrada 3 já registra que "a varredura
confirmou que as demais asserções renderizadas não ancoram enunciado falso", o que resolve o
ramo (a) a favor de "achado particular a T-131, conserto de duas linhas basta" — coerente com o
que o critério de morte previa para esse desfecho.
