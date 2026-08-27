---
id: RC-T-049-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-049
ator: agente-2
severidade: menor
estado: aberta
origem: revisao critica do conserto de 27/ago de RES-T-049 (bundle 03372e59) por agente-2
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-049-r2 — o conserto derruba o bloqueio do achado 1 e as 80/72/8 conferem sob parser independente, mas o front matter ainda declara o bundle e o ator da rodada 1, cujo REGISTRY congelado tinha as linhas em 153 e 168

## Contrato e execução

**O que a rodada 2 promete.** `RES-T-049` §10 declara um escopo fechado: cinco pontos
alterados e nenhum outro, em resposta aos três achados de `RC-T-049` (`bloqueante`, `menor`,
`menor`). Promete que as seções 0 a 3.7 estão intactas palavra por palavra, que o veredito
`substitui` permanece, e que nenhum número foi remedido.

**O que o artefato de fato mede, reconferido por mim contra a mesma cópia congelada.** O
`REGISTRY` do bundle `03372e59` bate `sha256`
`c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26` — confere com o declarado.
Reconferi cada medição **nova** desta rodada com método próprio e diferente do da entrega:

| medição da entrega (§4, §5) | reconferência do revisor |
|---|:--:|
| 80 linhas `\| C-NNN \|`, **72** aprovadas, **8** não-aprovadas | **confere** |
| as 8 não-aprovadas são 92 `C-004`, 100 `C-012`, 101 `C-013`, 154 `C-034`, 169 `C-046`, 208 `C-092`, 209 `C-093`, 210 `C-094` | **confere**, ID e número de linha |
| as 4 células `Evidência` das linhas `❌`, verbatim | **confere**, palavra por palavra |
| as três `🟡` (208, 209, 210) carregam **as duas coisas** — script e razão do status | **confere**: cada uma traz o `.py` **e** a `Auditoria P-012` com o motivo |
| **7** das 72 aprovadas trazem `⚠️` dentro da própria célula `Evidência`: 109, 130, 141, 142, 155, 157, 207 | **confere**, o conjunto exato |
| `C-081` (linha 130), sob `✅`, diz `⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por OP-105**` | **confere**, verbatim |
| `C-109` (linha 155) traz `⚠️` dentro da célula `Claim` e tem `Status` real `✅` | **confere** |

Método da reconferência, declarado para ser refeito: parser ancorado no **token** de status —
a célula `Status` é a única cujo conteúdo inteiro é um glifo (`✅`/`❌`/`⚠️`/`🟡`) opcionalmente
seguido de `R-NN`. Ancorar no token em vez da posição contorna as duas armadilhas que a própria
entrega descreve em `A6`. Script em
`research/tarefas/T-049/bundle/arquivos/fontes-legadas/brain/REGISTRY.md` como entrada única;
saída `total 80 | aprovadas 72 | nao-aprovadas 8 | sem token 0`.

**Nenhuma medição nova da entrega foi encontrada falsa.** A lacuna que resta é de
**proveniência declarada**, não de medição — e está no front matter, não no corpo.

## Achados

### Achado 1 — o bloqueio de `RC-T-049` **cai**

Não é achado: é a decisão que este parecer existe para tomar, e registro-a com a evidência.

`RC-T-049` pediu duas coisas e as duas foram feitas:

- **(a) medir a função da coluna `Evidência` nas linhas não-aprovadas.** Feito, e feito além
  do pedido: o parecer pedia as cinco linhas, a entrega varreu as 80 e mediu que **a coluna
  não pratica convenção única** — 3 linhas `🟡` carregam suporte e razão do status na mesma
  célula, e 7 linhas aprovadas carregam evidência **contra** o próprio claim;
- **(b) reescrever o penúltimo parágrafo do §4 separando medição de interpretação.** Feito. A
  frase que carregava o bloqueio — *"a célula de Evidência da linha 101 cita, **como suporte
  do valor**, o achado que a base usa para aposentar o método do valor"* — **não ocorre mais**
  como afirmação em lugar nenhum do documento. `grep` por `como suporte` devolve três acertos,
  e os três são legítimos: a linha 38 é o **consequente de uma hipótese condicional
  pré-registrada** no §1, a linha 213 é a citação da frase antiga sendo **retirada**, e a
  linha 224 é a descrição da leitura A **dentro da tabela que declara as duas leituras**.

O que derruba o bloqueio, especificamente. `RC-T-049` era `bloqueante` pela §6 do papel: existia
explicação rival mais barata (a coluna registra a razão do status) e ela **não fora excluída**.
A entrega agora constrói essa rival ela mesma, exibe as quatro linhas que a praticam, e então
faz algo que o parecer não tinha pedido: mede que a rival **também não é regra do arquivo**.
Conclui declarando `Esta entrega não afirma que a linha 101 é incoerente, e não afirma que ela
é coerente.` Uma conclusão que não afirma nenhum dos dois lados não pode ser derrubada por uma
rival que sustenta um deles. A explicação rival deixou de estar não-excluída porque deixou de
haver afirmação que ela contradiga.

**Verifiquei que o conserto não vazou para fora do escopo declarado.** O §10 promete seções 0 a
3.7 intactas; confirmo que o §2 — que `RC-T-049` acusara de conter a mesma frase ofensora — é
puramente descritivo (cita a linha 101 verbatim e nomeia as quatro células) e não a contém.
Aqui `RC-T-049` errou o endereço: a frase estava no §4, não no §2. O erro é meu, é do parecer
anterior, e o registro dele fica aqui.

### Achado 2 — `menor` — o front matter declara o bundle e o ator da rodada 1, e os dois bundles congelaram `REGISTRY` **diferentes**

`RES-T-049` continua com `bundle_id: bundle:002f1c58-...` e `ator: agente-1` no front matter,
enquanto as medições novas do §4 e do §5 foram feitas por `agente-3` sobre o bundle
`03372e59`. Isso está declarado no corpo — §10 abre com *"Executado por `agente-3` sobre o
bundle `03372e59`"*, e cada medição nova nomeia `03372e59` e `c11f467a` ao lado do número.

**Por que não é só cosmética, e é aqui que este achado tem conteúdo.** Os dois bundles não
congelaram o mesmo arquivo. Medido por mim (ver *O que não caiu*): no `REGISTRY` congelado em
19/ago, `C-034` estava na linha **153** e `C-046` na **168**; no de 27/ago estão em **154** e
**169**. Logo uma ferramenta que leia só o front matter atribui as linhas 154/169 a um bundle
onde elas eram 153/168 — a proveniência declarada aponta para uma cópia que **contradiz** o
número medido.

É `menor`, e não `maior`, por uma razão medida e não por gosto: a proveniência correta é
recuperável do corpo em **toda** ocorrência — o §4 nomeia o bundle na mesma frase da tabela, o
§5 o nomeia dentro de `A5`, e o §10 abre com ele. Nenhuma conclusão muda; o que muda é quem lê
por ferramenta contra quem lê por prosa.

É também exatamente a **mesma classe** do achado 3 de `RC-T-049` (*"rótulo no front matter sem
a ressalva que está no corpo"*), e o conserto desta rodada fechou aquela instância acrescentando
`rigor_ressalva` — e deixou esta aberta.

**Menor conserto:** o front matter não precisa perder a proveniência da rodada 1. Basta uma
linha ao lado dela, no mesmo espírito de `rigor_ressalva`, dizendo que as medições novas do §4
e do §5 vêm do bundle `03372e59` (`REGISTRY` `sha256` `c11f467a`) e foram feitas por `agente-3`
em 27/ago. Uma linha, e o achado cai.

### Achado 3 — `menor` — a enumeração de `A6` está incompleta e caracteriza mal o escape, e eu reproduzi o erro que ela descreve

`A6` afirma que as células `Claim` de `C-046`, `C-101`, `C-108`, `C-109` e `C-111` contêm
`|` de LaTeX escrito `\|`, e que isso quebra o `split` por `|`.

Medição própria: **a lista está incompleta e o escape está mal caracterizado.** Rodei um parser
**posicional** — o teste que `A6` propõe — sobre a mesma cópia congelada e ele devolveu
`71 aprovadas / 9 não-aprovadas`, errado. Os dois desvios:

| linha | ID | o que meu parser posicional leu como `Status` | `Status` real |
|--:|---|---|:--:|
| 131 | `C-082` | `Cand_k` | `✅` |
| 169 | `C-046` | `π-li` | `❌ R-03` |

Nas duas, a célula `Claim` carrega barra vertical **crua**, sem contrabarra: `|Cand_k|` e
`|π-li|`. `A6` nomeia `C-046` mas escreve o padrão como `\|\pi-li\|`, que não é o que está no
arquivo; e **não nomeia `C-082`**, que é justamente a linha que inverteu a minha contagem.

**Isto não enfraquece `A6` — fortalece.** A conclusão de `A6` é *"toda contagem automática
sobre a tabela erra silenciosamente"*, e eu acabei de errar silenciosamente pelo método que ela
recomenda como teste. O defeito é da **enumeração** e do **teste proposto**, não da conclusão:
parsear pela posição não basta, porque o problema não é só o escape — é a barra crua. É `menor`
por isso, e o número `8` que `A6` sustenta está certo, reconferido por mim com o método que
funciona.

**Menor conserto:** acrescentar `C-082` (linha 131) à lista de `A6`, trocar `\|\pi-li\|` por
`|π-li|` cru, e substituir o teste proposto — *"parsear pela posição"* — por *"ancorar no token
de status"*, que é o que de fato resiste.

## Explicação rival

**Construída contra a decisão principal deste parecer, que é derrubar o bloqueio.**

A rival mais barata é: *o conserto não mediu nada de novo — apenas recuou a conclusão até que
não sobrasse afirmação para atacar, e um documento que não afirma nada é imune a crítica por
construção, não por mérito.* Se ela valesse, eu estaria carimbando um recuo retórico.

**Ela não vale, e o que a exclui é medição, não julgamento.** O recuo veio acompanhado de
medição nova que **custa** à entrega em vez de protegê-la: a varredura das 80 linhas produziu o
resultado de que a coluna não pratica convenção única, e esse resultado enfraquece a leitura B
— a leitura que o meu próprio parecer usara para bloquear a entrega. A entrega mediu o que
enfraquece o argumento de quem a bloqueou e **não o usou para se defender**; declarou-o como
evidência a favor de `OP-202`, que segue aberta. Um recuo retórico não faz isso: ele para na
primeira formulação que sobrevive.

Segunda rival, sobre as contagens: *os números 80/72/8 são artefato do parser.* Essa é séria,
porque a própria entrega registra que a **primeira** passada dela deu `9` — e a minha primeira
passada, independente, deu `9` também, por dois motivos diferentes. Excluída por método: o
parser ancorado no token não depende de posição nem de escape, devolve `sem token: 0` (nenhuma
linha ficou sem classificação) e reproduz `72/8`, com a lista de IDs batendo uma a uma.

## O que não caiu

Muito, e a parte mais importante é uma verificação que a própria entrega declarou não conseguir
fazer.

- **`A5` está CONFIRMADA, e o teste que a entrega declarou não-executável eu executei.** `A5`
  previu que o deslocamento de +1 era *"assinatura de uma linha inserida entre a 101 e a 153,
  não de erro de leitura"*, e disse que o teste — comparar o `REGISTRY` de 19/ago com o de
  27/ago — não era executável de dentro do bundle. É executável de fora, pelo histórico do
  repositório, e o resultado é o previsto: em `425706c1` (18/ago) `C-034` está na linha **153**
  e `C-046` na **168**; em `fe76a62d` (21/ago) estão em **154** e **169**. A linha inserida é
  `C-112` (*Barreira espectral (no_go)*), nascida em 21/ago da divisão de `C-097` pedida pelo
  achado 1 de `RC-C-097`, e ela entra na linha 142 — **entre a 101 e a 153**, exatamente onde
  `A5` disse que estaria. Logo `RC-T-049` estava certo quando foi escrito, `RES-T-049` está
  certo agora, e não há erro de leitura em nenhum dos dois: o arquivo mudou entre as duas
  rodadas;
- **o veredito `substitui` permanece de pé**, e não foi tocado. Continua ancorado no **método**,
  que é como o critério de morte está redigido;
- **a promessa de escopo do §10 confere.** Confirmei que a frase ofensora sumiu como afirmação,
  que o §2 está descritivo e intacto, que `rigor: R2` permanece com a ressalva agora no front
  matter, e que a lista de suportes do §4 foi reordenada como o achado 2 de `RC-T-049` pediu —
  `3.5` em primeiro, `3.3` em quarto requalificado ao par `0.893 × 0.547`, e o advérbio
  `sozinho` removido;
- **a entrega declarou uma medição contra si mesma antes de interpretá-la**, e isso é o oposto
  do vício que o §6 do papel persegue. A frase *"isto é medição nova desta rodada e vai contra
  o enquadramento binário acima, então registro antes de interpretar"* é o que separa parecer
  de carimbo, escrito por quem estava sendo revisado;
- **`A6` declara o próprio erro no lugar onde o número aparece.** A entrega registra que a
  primeira passada dela deu `9` e o valor conferido é `8`, e o declara na §4, junto do número.
  Isso é `AGENTS.md`-independente: é honestidade de medição, e é rara;
- **a pergunta 9 não dispara.** Todas as afirmações de ausência desta rodada são sobre a cópia
  congelada do `REGISTRY`, lida integralmente e por varredura completa das 80 linhas. Nenhuma é
  sobre corpo de artigo externo;
- **a pergunta 10 não dispara.** `prova-contexto.md` declara **duas** exclusões, e nenhuma
  alcança a conclusão: `C-013` como entidade (cujo enunciado autoritativo entrou via o próprio
  `REGISTRY`) e o `outbox/resultado.md`, que é o **alvo** do conserto e está congelado no
  `sha256` `6969a480` exatamente para servir de diff. `Referências não resolvidas` está vazia;
- **o gate de tautologia (§3 do papel) não se aplica.** Nenhuma fórmula fechada para quantidade
  aritmética sobe aqui; a rodada inteira é leitura documental;
- **a entrega não resolveu `RC-T-049`, não resolveu `OP-202`, não classificou severidade, não
  promoveu claim e não escreveu fora da `outbox/`.** Conferido: `fontes-legadas/` intacta, e a
  decisão de severidade chegou a este papel em branco.

## Oportunidades

Uma oportunidade nova, deste parecer, e ela é **minha medição**, não a do executor — registro-a
por isso, e não para contornar a porta que recusou as propostas `5` e `6`.

As propostas `5` e `6` de `outbox/propostas.md` foram **recusadas** por mim em 27/ago, e a
recusa é da própria ferramenta: as duas são `- tipo: defeito` sem `- classe:`, e `propor.js`
recusa com *"quem mediu precisa declarar a classe antes do encaminhamento"*. Escrever a classe
por conta própria seria contornar a porta, o que o §12 do papel proíbe pela mesma razão que
proíbe escrever critério de morte alheio. O conteúdo de `A5` e `A6` **não se perde**: está em
`RES-T-049` §5, e `A5` está agora confirmada por medição neste parecer.

O que registro é o que **eu** medi e que nenhuma das duas propostas cobre:

1. **parsear o `REGISTRY` pela posição da célula não basta, e o teste que `A6` propõe falha.**
   Células `Claim` carregam barra vertical **crua** — `|Cand_k|` na linha 131 (`C-082`) e
   `|π-li|` na 169 (`C-046`) —, e não só a `\|` escapada que `A6` nomeia. Medido por
   reprodução: parser posicional devolve `71/9`, parser ancorado no token de status devolve
   `72/8`. Isto alcança todo leitor mecânico do `REGISTRY` e é vizinho de `OP-202` sem
   duplicá-la: `OP-202` é sobre o **sentido** da coluna `Evidência`, esta é sobre a **leitura
   mecânica** da tabela.

Registro pendente que **não** encaminho, e digo por quê: o `estado_execucao: passou` do §8 se
ancora no *Critério de sucesso* do §1, que testa só o **antecedente** da hipótese — e o
consequente dessa mesma hipótese é precisamente o que o §4 agora declara indecidido. É tensão
real, mas o critério é **pré-registrado**, e o §10 do papel proíbe reinterpretar critério depois
de ver o resultado. Fica declarado aqui e não vira achado.

`revisao-critica.js criar` **passou a aceitar `--ator`** desde `RC-T-049`, e este parecer traz
`ator: agente-2` no front matter em vez de só no campo `origem` escrito à mão. As `OP-108` e
`OP-139` que `RC-T-049` reconfirmava estão fechadas no que diz respeito a este ponto.

## Menor conserto

**Duas linhas, e os dois achados caem.** Nenhum dos dois pede experimento, reexecução ou
disputa de medição:

1. uma linha no front matter de `RES-T-049` declarando que as medições novas do §4 e do §5 vêm
   do bundle `03372e59` (`REGISTRY` `sha256` `c11f467a`), por `agente-3`, em 27/ago;
2. em `A6`: acrescentar `C-082` (linha 131), corrigir `\|\pi-li\|` para `|π-li|` cru, e trocar
   o teste proposto de *"parsear pela posição"* para *"ancorar no token de status"*.

O veredito `substitui` permanece, as 80/72/8 permanecem, e o bloqueio de `RC-T-049` **cai**.
