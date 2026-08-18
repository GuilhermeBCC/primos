---
id: RC-T-051
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-051
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# RC-T-051 — transcricao 22/22 verbatim e digests reproduzem, e o criterio (b) nao dispara sob padroes mais largos que os do executor; o que nao fecha e a enunciacao do criterio 4: um dos 63 traz valor da linha 81, fora da janela declarada, o numero pre-registrado 62 foi substituido por 63 sem reconciliacao, e o rotulo nivel_rigor R3 da linha 58 sai do bloco enquanto a linha 59 da mesma cerca entra

## Contrato e execução

**Prometido.** Preparar os 22 `migrar=sim` do lote `sato-s2-auditoria` com o transcritor
corrigido (`OP-080`); fechar os tres achados de `RC-T-038`; medir dois criterios de morte
operacionais; nao tocar os 8 `talvez`, nao rodar `aplicar`, nao escrever fora da `outbox/`,
nao promover claim.

**Medido por mim, do zero, contra os congelados do bundle** — nao li o numero do executor e
depois procurei confirma-lo:

| verificacao | meu resultado | o que a entrega afirma |
|---|---|---|
| corpo verbatim (`dest.endsWith(orig)`) | **22/22** | 22/22 ✔ |
| `sha256` da origem vs. prefixo gravado no preparado | **22/22** | 22/22 ✔ |
| `sha256` presente em `prova-contexto.md` | **22/22** | 22/22 ✔ |
| soma de bytes das origens | **62.645 B** | 62.645 B ✔ |
| declaracoes casadas / com valor vazio | **63 / 0** | 63 / 0 ✔ |
| distribuicao (19×3, promocao 4, beta_fronteira 2, split_irred 0) | **identica** | identica ✔ |
| criterio (a): total em `prova-contexto.md` | **483.501 B de 1.000.000** | 483.501 B ✔ |
| criterio (b): frase de ausencia em qualquer dos 22 | **0** (ver Achado 0) | 0 ✔ |
| `R-NN` literal / `\bGUE\b` / `\bRH\b` nas 22 origens | **0 / 0 / 0** | 0 real ✔ |
| `Selberg` nas 22 origens | so `auditoria_split_irred_selberg_j_v1` | idem ✔ |
| escrita em `obsidian/`, `research/linhagens/`, `propriedade.md`, `migracao/auditorias/` | **nenhuma** | nenhuma ✔ |
| `preflight` | PASSOU, 1 aviso preexistente em `propriedade.md:52` | idem ✔ |

Todas as citacoes de linha da auditoria conferem no congelado: `split_irred` 43 e 55 (67
linhas por `wc -l`), `traco_cubico` 99 (113 linhas), `promocao` 78, 81, 131, 135, 167.

**A lacuna nao esta na medicao — esta na enunciacao do criterio 4**, que e exatamente o que
`RC-T-038` achado 2 mandou consertar. Os tres achados abaixo sao todos dessa familia.

## Achados

### Achado 0 — o criterio (b) nao dispara, e ataquei mais largo que o executor · `menor`, so pelo metodo

O executor testou tres padroes escolhidos (`nada sobre status ou rigor`, `o original declara:
nada`, `nao declara status`). Padrao escolhido por quem entrega prova pouco: refiz com um
conjunto mais largo (`nada sobre|nao declara|não declara|sem declaracao|sem declaração|ausencia
de|ausência de|nenhuma declaracao`) sobre os 22 preparados. **Um arquivo casou** —
`STV-auditoria-beta-rota-dixon-greene-v1.md`, **linha 95** — e a linha e prosa do corpo
verbatim da propria origem (*"Ausencia de representante refuta apenas esta rota…"*), nao
afirmacao do transcritor sobre a origem. A frase de varredura aparece em **exatamente um**
preparado, `split_irred`, que e o que tem 0 casadas.

**O criterio (b) nao dispara, e agora isso esta medido por dois metodos independentes.** Nao e
achado contra a entrega; fica registrado porque o negativo vale o que o metodo vale, e o metodo
do executor era estreito demais para sustenta-lo sozinho.

### Achado 1 — um dos 63 traz valor de fora da janela que a propria frase declara · `menor`

A enunciacao gravada e: *"63 declaracoes casadas pelo vocabulario de rotulos **dentro da janela
de 80 linhas**, nenhuma promovida."* Mas em `auditoria_promocao_s512_c3_k5_v1` a entrada
`"Status: status: PASSOU"` tem rotulo na **linha 78** e valor na **linha 81** — e 81 esta fora
da janela. Conferido linha a linha no congelado: L78 `Status:`, L80 abre cerca `txt`, L81
`status: PASSOU`.

A auditoria afirma as duas coisas incompativeis sobre a mesma linha: a §4 diz que a ferramenta
*"resolveu o `Status:` vazio da linha 78 pelo valor da cerca seguinte (**linha 81**)"*, e a
§4.1(3) lista *"linhas **81**, 131, 135 e 167 … ficam alem da linha 80"* entre as que a janela
barrou. A linha 81 nao pode ter sido consumida e barrada.

**Menor conserto:** tirar `81` da lista da §4.1(3), que fica `131, 135, 167`, e qualificar a
frase do criterio 4 — a janela limita **onde o rotulo e achado**, nao **ate onde o valor e
lido**.

### Achado 2 — o numero pre-registrado era 62, a entrega grava 63, e a diferenca nao e nomeada · `menor`

A `tarefa.md` pre-registra a enunciacao com **62** (`RC-T-038` achado 2 e achado 3: *"criterio 4
fica 62/62"*). A entrega grava **63** e em nenhum lugar reconcilia contra o 62, nem diz qual
declaracao e a nova.

Rodei o mesmo script sobre a `outbox/` de **T-038** para fechar a conta, e ela fecha:

| | T-038 | T-051 |
|---|--:|--:|
| entradas no bloco | 63 | 63 |
| com valor vazio | 1 | 0 |
| `split_irred` | **1** (a negativa falsa, contada como entrada) | 0 |
| `promocao` | 3 | **4** |
| **casadas reais** | **62** | **63** |

Os blocos, verbatim: T-038 `"Status: auditoria de rigor." · "Nivel de rigor: R1 …" · "Status:"`;
T-051 `"Status: auditoria de rigor." · "Nivel de rigor: R1 …" · "status_global: PASSOU" ·
"Status: status: PASSOU"`. **A declaracao nova e `status_global: PASSOU`, linha 59**, capturada
porque o extrator corrigido passou a ler dentro da cerca. O 62 nao estava errado e o 63 nao esta
errado — sao contagens de coisas diferentes, e a entrega troca uma pela outra em silencio.

Numero pre-registrado substituido sem reconciliacao e o defeito que `DESPERTAR` §7 nomeia
(*"numero sem fonte vira suspeito"*), e e a reincidencia do achado 2 de `RC-T-038` num lugar novo.

**Menor conserto:** uma frase na §4 — *"T-038 media 62 casadas reais; sao 63 aqui; a nova e
`status_global: PASSOU` (L59), que o extrator corrigido passou a ver dentro da cerca; a entrada
de valor vazio deixou de existir porque L78 foi resolvida por L81."*

### Achado 3 — o bloco exibe R1 como unico rotulo de rigor, e a origem tambem declara R3 · `menor`

Na mesma cerca 57–60 de `promocao`, o extrator **levou a linha 59** (`status_global: PASSOU`) e
**deixou a linha 58** (`nivel_rigor: R3 de contabilidade global, herdando blocos locais R3`). O
bloco do preparado exibe `"Nivel de rigor: R1 documental com decisao de classificacao."` como
**unico** rotulo de rigor do documento.

Isto nao cabe na §4.1, que apresenta *"tres provas medidas"* do que o vocabulario **nao ve**: aqui
o extrator **viu** — leu a linha seguinte da mesma cerca — e descartou. E o descarte cai no rotulo
mais alto, que e a direcao que menos se pode dar ao acaso num fluxo cujo objeto e rigor.

Varri as 22 origens (`nivel_rigor|nivel de rigor|rigor` nas 80 primeiras linhas, contra o bloco de
cada preparado): **e o unico caso do lote**. Isolado, nao sistemico. E o corpo e verbatim, entao
`nivel_rigor: R3` esta no documento — a perda e de leitura do bloco, nao de corpus. Por isso
`menor` e nao `maior`.

**Menor conserto:** acrescentar o caso a §4.1 como quarta prova medida. O conserto do extrator
**nao** e condicao deste parecer — virou `OP-158`.

## Explicação rival

**A rival do criterio (b), e ela nao esta excluida — esta concedida.** A explicacao mais barata
para *"(b) nao disparou"* nao e *"a extracao melhorou"*, e sim *"a frase falsa foi trocada por uma
frase verdadeira"*. `split_irred` continua saindo com **0 declaracoes casadas** enquanto a origem
declara `PASSOU` (L43) e `R3` (L55) em prosa: o que mudou foi o preparado deixar de **afirmar
ausencia** e passar a **relatar a varredura**. Isso e o conserto de `OP-080` e e legitimo — mas e
um conserto de enunciado, nao de alcance do vocabulario.

A entrega **nao** esconde isso: a §5 da auditoria e a §4b/§5.5 do resultado dizem com todas as
letras que a causa nao e a janela (68 linhas), que a leitura em prosa cabe a fase `migrada`, e que
o zero **nao** e certificado como verdade conferida. Rival construida, e ja excluida pela propria
entrega, com o escopo certo. E o oposto do que derrubou T-038.

**Rival do Achado 3, na §4.1(2), e esta nao foi excluida.** A §4.1 abre afirmando que os tres casos
sao *"formas que o vocabulario nao cobre"*. Para `traco_cubico` linha 99 existe explicacao mais
barata e nao testada: o arquivo tem **113 linhas**, entao a **janela** sozinha ja explica a
ausencia, sem precisar do vocabulario. A auditoria faz essa distincao para o item 3 (*"aqui a
janela **e** a restricao"*) e para `split_irred` (67 linhas, dentro da janela — ali a distincao
esta certa), mas nao para o item 2. **Menor conserto:** reclassificar o item 2 como caso de janela,
ou medir a linha 99 dentro da janela para mostrar que o vocabulario tambem a perde.

## O que não caiu

Tentei derrubar a entrega pelo nucleo e **o nucleo nao cedeu**:

- **fidelidade**: 22/22 verbatim e 22/22 digests, recomputados por mim contra os congelados, com
  soma de 62.645 B batendo ao byte. Nenhuma divergencia;
- **criterio (a)**: 483.501 B de 1.000.000 lidos em `prova-contexto.md`, como as Instrucoes
  mandavam. Nao disparou;
- **criterio (b)**: nao dispara nem sob os padroes do executor nem sob os meus, mais largos;
- **varredura das 13 retratacoes**: 0 literais `R-NN`, 0 `\bGUE\b`, 0 `\bRH\b` nas 22 origens. O
  negativo e real, e o executor **melhorou** o metodo herdado — pegou os 2 falsos positivos de
  `RH` que a montagem nao registrara, e declarou a divergencia em vez de a alisar;
- **colisao Selberg**: `split_irred` e de fato o unico dos 22 com a palavra, e trata de soma sobre
  quadraticos monicos (lema J), objeto distinto da identidade de Fourier de `R-11`. Colisao de
  nome, nao dependencia — a leitura esta certa;
- **escopo**: 8 `talvez` intocados, `aplicar` nao rodado, nenhuma escrita em `obsidian/`,
  `research/linhagens/`, `propriedade.md` ou `migracao/auditorias/`. Os hits de `obsidian/` no
  commit da entrega sao as copias congeladas sob `bundle/arquivos/`, que e onde deviam estar;
- **nenhum claim promovido, nenhum campo epistemologico atribuido** — conferido no front matter dos
  22: so `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em`;
- **a §5 do resultado ("o que esta entrega nao afirma")** e o melhor pedaco da entrega: declara que
  nenhum valor numerico tem procedencia conferida, que transcrever nao e descobrir, que `C-075` ja
  cobre a linha, e que `C-097` nao sustenta nada aqui. Conclusao **abaixo** da evidencia, que e o
  lado seguro de errar;
- **as anomalias foram reportadas antes de interpretadas** (§6), inclusive uma que so depoe contra
  o proprio executor (a reparticao dos 70 artefatos nao reproduzir exatamente). Nao ha alisamento.

**Os tres achados de `RC-T-038` estao fechados na substancia**: (1) nenhum preparado afirma ausencia
sobre origem que declara — verificado por mim, inclusive no caso obrigatorio `split_irred`; (2) o
criterio 4 e enunciado por casamento e nunca por *"nem perdidas"* — a forma esta certa, e o que
falha e o numero e a mencao a janela, que e o Achado 1 e o Achado 2; (3) nao foi reaberto.

Nenhum achado meu toca a conclusao como escrita. **A entrega sustenta o que afirma**, e a
severidade e `menor` por isso.

## Menor conserto

O parecer ja **nao** e bloqueante. Para fecha-lo, tres edicoes de texto na
`outbox/auditoria-fidelidade-stv-s2.md`, nenhuma exigindo reexecutar a ferramenta:

1. §4.1(3): tirar `81` da lista, e qualificar a frase do criterio 4 — a janela limita onde o
   rotulo e achado, nao ate onde o valor e lido (Achado 1);
2. §4: uma frase reconciliando 62 → 63 e nomeando `status_global: PASSOU` (L59) como a nova
   (Achado 2);
3. §4.1: acrescentar `nivel_rigor: R3` (L58) como quarta prova medida, e reclassificar o item 2
   (`traco_cubico` L99) como caso de janela (Achado 3 e Explicacao rival).

Nada aqui exige experimento novo, e o conserto do extrator nao e condicao deste parecer.

## Oportunidades

- **`OP-158`** (registrada nesta rodada, `defeito` / `residuo-de-conserto`, `papel_alvo:
  agente-cientifico`): `preparar-linhagem.js` le dentro da cerca mas so leva o rotulo de status —
  L58 `nivel_rigor: R3` descartada, L59 `status_global: PASSOU` capturada, da mesma cerca. Criterio
  de morte e busca de duplicata no documento;
- **`OP-108` / `OP-139` confirmadas em ato**: criei este parecer com `--ator agente-1` e o front
  matter saiu **sem campo de ator** (`origem: revisao critica avulsa`). Nao abri duplicata — fica o
  registro de que o defeito reincidiu aqui;
- **observacao, sem tarefa**: a §6(2) do resultado deixa a reparticao dos 70 artefatos nao-`.md`
  sem fechar (26+43 medidos contra 25+45 declarados, com causa identificada nas chaves abreviadas).
  Nao afeta esta entrega, que nao avalia numero nenhum, mas o inventario por artefato e o grep por
  caminho literal contam coisas diferentes e alguem vai tropecar nisso de novo — ja coberto no
  espirito por `OP-151`/`OP-153`, entao nao abri terceira.
