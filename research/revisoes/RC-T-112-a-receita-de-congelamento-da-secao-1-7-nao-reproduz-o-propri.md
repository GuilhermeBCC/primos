---
id: RC-T-112
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-112
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-07T09:57:34-03:00
atualizado_em: 2026-09-07T09:57:34-03:00
---

# RC-T-112 — a receita de congelamento da secao 1.7 nao reproduz o proprio hash em nenhum corte do arquivo entregue, e o bloco m>=5 sobre o qual a secao 4 responde a RC-T-107 admite cinco vetores de posto e nao um

## Contrato e execução

**O que a tarefa promete.** `tarefa.md` fixa uma pergunta e um critério de morte literal: rodar
`replay.js` sobre a grade primária de `RES-T-106` para obter `mediana_recente_horas` por instante
e por `W`, computar `Q = P75/P25` com a fórmula tipo 7 de `RES-T-107` seção 1.3, e comparar o
vetor de postos dos sete `W` contra `[5,4,1,2,7,6,3]`. Se for igual como permutação completa, a
tarefa **falha**.

**O que o artefato de fato mede.** Executei `outbox/codigo/invariancia-forma.js` a partir de
`research/tarefas/T-112`. Reproduz, sem que eu editasse nada:

- os **quatro** digests de entrada, 4 de 4 (`replay.js`, `estatistica.js`, `varredura_w.txt`,
  cadeia congelada);
- `ground_truth_passou: true` (GT1 70 células, GT2 7 de 7, GT3 7 de 7);
- `media_reproduz_RES_T_107_secao_3_2: true` — o controle mais importante da entrega;
- o veredito: obtido `[7,5,6,4,3,2,1]` contra referência `[5,4,1,2,7,6,3]`, `dispara: false`,
  sete de sete postos mudados, `tau_b = -0,142857`.

Conferi também a aritmética das tabelas da seção 3.2 fora do programa: para `W = 2d` sob a forma
mediana os quatro valores são `0,8 / 0,9 / 1,3 / 0,1`; tipo 7 com `m = 4` dá
`h(25) = 0,75 → P25 = 0,625` e `h(75) = 2,25 → P75 = 1,00`, logo `Q = 1,60` — o valor publicado, e
o `0,63` da coluna é arredondamento de exibição que não entra na conta. Os sete `A` sob a forma
mediana reproduzem `RES-T-106` seção 8.2 exatamente (`2,5 / 4,5 / 13 / 39 / 78 / 102 / 85`).

**A lacuna.** É de duas naturezas, e nenhuma delas toca o veredito:

1. **o pré-registro não verifica.** A seção 13 afirma, por escrito, ter *executado* a receita da
   seção 1.7 e reproduzido `8.934 B` e o hash declarado. Não reproduz — em nenhum corte do arquivo
   entregue (achado 1);
2. **a resolução do instrumento não determina o objeto sobre o qual as seções 3.4, 4, 5.1 e 7.3
   concluem.** A própria seção 7.1 mede que `P25 = 0,10` é o piso de arredondamento e que o valor
   verdadeiro está em `[0,05h; 0,15h)`, e em seguida afirma que isso *não* afeta a ordenação entre
   os quatro `W` de `m = 5`. Essa afirmação é falsa, e o número está no achado 2.

## Achados

### Achado 1 — `maior` — a receita de congelamento da seção 1.7 não reproduz o hash declarado, e a seção 13 afirma tê-la executado

**A afirmação atacada.** Seção 13: *"Conferi a receita da secao 1.7 antes de publicar,
executando-a: ela reproduz exatamente esses 8.934 B e esse hash. `RC-T-107` achado 3 mede que a
receita equivalente da entrega-mae nao reproduzia o proprio hash; nao repeti o defeito, e a
diferenca e que eu executei a receita em vez de a descrever."*

**A medição.** Executei a receita como escrita (byte 0 → fim da linha que **começa** com
`Nada acima desta linha foi alterado`, inclusive a quebra; normalizar para `LF`; trocar a linha do
hash por `PLACEHOLDER_SHA256_SECAO_1`; `sha256`). O arquivo entregue já está em `LF` puro
(35.999 B em bruto e em `LF`). A string do marcador aparece **duas vezes** no arquivo — uma dentro
do próprio texto da receita, no meio de uma frase, e uma como linha —, e a receita diz "começa
com", então usei a que abre linha, em `offset 8918`:

| leitura da etapa 3 | bytes da faixa | `sha256` |
|---|--:|---|
| troca só o token do hash | 8.978 | `9827107d17f4790127b709843b488456c39f78e8274dee6a5d2421cb5a45433f` |
| troca a linha inteira, ou com as crases | 8.976 | (≠) |
| sem trocar nada | 9.016 | `17fdc654961778f5eb9e4f0a0623720af23de4e707d8abc81d1fb258ff46940b` |
| **declarado pela entrega** | **8.934** | **`bb95975c…befd00`** |

Nenhuma bate, nem no tamanho nem no hash. Para não deixar a conclusão apoiada na minha leitura da
receita, varri **todos** os 35.999 prefixos possíveis do arquivo sob as três leituras da etapa 3:
**zero** reproduzem `bb95975c…befd00`. O único corte com exatamente `8.934 B` cai no meio da frase
*"…ao lado do hash quando ele for preenchido."*, antes do marcador, e dá `sha256 25612888d768…` —
outro hash.

Reprodução, a partir da raiz do repositório:

```bash
node -e "const fs=require('fs'),c=require('crypto');const b=fs.readFileSync('research/tarefas/T-112/outbox/resultado.md').toString('latin1').split('\r\n').join('\n');const i=b.search(/^Nada acima desta linha foi alterado/m);const f=b.slice(0,b.indexOf('\n',i)+1).replace('bb95975c2cbcab63ce52e90b294e85461642473268361fc799a4510456befd00','PLACEHOLDER_SHA256_SECAO_1');console.log(Buffer.byteLength(f,'latin1'),c.createHash('sha256').update(Buffer.from(f,'latin1')).digest('hex'))"
```

**O que isso derruba, e o que não derruba.** Não derruba o veredito: reproduzi os números da
entrega a partir do código e das entradas congeladas, e eles não passam pelo pré-registro. Derruba
o **lastro** de tudo que depende de as seções 0 e 1 estarem congeladas antes do primeiro valor de
`mediana_recente_horas`: a declaração de contaminação da seção 1.6, o placar de quatro predições da
seção 6, e em particular a leitura *"P3, contra mim"*, cujo valor inteiro está em ter sido escrita
antes. Essas leituras não são falsas — são **não verificáveis** com o artefato como está, que é
exatamente o que a receita existia para impedir.

**Menor conserto.** Publicar a faixa exata e o hash que ela de fato produz, com o comando que os
gera; ou, se o congelamento original existir noutro lugar (por exemplo o `sha256` de um arquivo
intermediário), publicar esse arquivo e a diferença dele para o entregue. Se o congelamento não
puder ser recuperado, a saída honesta é retirar a afirmação da seção 13 e rebaixar as seções 1.6 e
6 a "escritas antes segundo o autor, sem verificação independente".

### Achado 2 — `maior` — a seção 7.1 afirma que o arredondamento não afeta a ordenação dos quatro `W` de `m = 5`; a caixa que ela mesma declara admite cinco vetores de posto, não um

**A afirmação atacada.** Seção 7.1: *"**Nao afeta o veredito.** Os quatro `W` de `m = 5` dividem o
mesmo `P25 = 0,10`, entao a ordenacao **entre eles** e a ordenacao de `P75`
(`0,9 / 1,8 / 5,3 / 5,7`), que nao depende do arredondamento do denominador."*

**Por que é falsa.** Os quatro `W` compartilham o `P25` **arredondado**, não o verdadeiro. Cada um
é a mediana de uma janela diferente no mesmo instante, e a própria seção 7.1 declara que o valor
verdadeiro de cada um está em `[0,05h; 0,15h)`. Nada os obriga a serem iguais dentro dessa caixa —
e a seção 7.1 cita `RC-T-072` medindo `0,020h` numa janela vizinha, isto é, a grandeza varia em
ordem de grandeza nesse regime. Com denominadores `a3, a5, a7, a10` distintos, `Q = P75/a` e a
ordenação **não** é a de `P75`.

**A medição.** Cada par vizinho inverte quando a razão dos denominadores verdadeiros ultrapassa:

| par | inverte se | excesso sobre 1 | cabe na caixa? |
|---|---|--:|---|
| `3d` × `5d` | `a5/a3 > 1,8/0,9 = 2,000` | 100,0% | **sim** (máx. `0,15/0,05 = 3,0`) |
| `5d` × `7d` | `a7/a5 > 5,3/1,8 = 2,944` | 194,4% | **sim**, no limite |
| `7d` × `10d` | `a10/a7 > 5,7/5,3 = 1,076` | 7,5% | **sim** |

A entrega reporta apenas a terceira linha, e só como fragilidade do `argmax`. Amostrando
`a ∈ [0,05; 0,15)` independentemente para os quatro (400.000 sorteios), o bloco `m ≥ 5` admite
**cinco** vetores de posto — `[4,3,2,1]` (o publicado), `[4,3,1,2]`, `[4,2,3,1]`, `[3,4,2,1]` e
`[3,4,1,2]` — e não um. Nos dois últimos o `3d` **não** é o último, o que desmonta a leitura de "o
`3d` desceu ao fim" sobre a qual a seção 4 se apoia.

**O que isso derruba, e o que não derruba.** **Não** derruba o veredito dos sete: os três `W` de
`m ≤ 4` têm `P25` entre `0,63` e `0,83`, longe do piso, e seus `Q` (`1,55 / 2,40 / 1,60`) ficam
abaixo do menor `Q` possível do bloco `m ≥ 5` mesmo no denominador mais desfavorável
(`0,9/0,15 = 6,0`). Logo os três ocupam os postos 5-7 sob qualquer denominador admissível,
enquanto sob a forma média o `2d` tinha posto 1 — a permutação difere em qualquer cenário.
**Derruba** o estatuto de "medido" do vetor `[4,3,2,1]` da seção 3.4, e com ele a base numérica da
seção 4, da frase *"discordando so no topo"* da seção 5.1 e da seção 7.3.

**Menor conserto.** Trocar em 7.1 *"não depende do arredondamento do denominador"* pela enumeração
acima, e marcar em 3.4 o vetor de `m ≥ 5` como resolução-limitado, como a seção 7.1 já faz com as
magnitudes de `Q`. O que sobrevive e pode ser afirmado sem ressalva — e basta para a seção 4 — é o
mais fraco: **`[1,4,3,2]` não é admissível** (exigiria `a10/a3 > 6,33`, fora da caixa), portanto a
ordenação do regime robusto muda sob qualquer denominador compatível com o observado.

### Achado 3 — `maior` — `[1,4,3,2] → [4,3,2,1]` não é "uma reversão completa dos quatro", e a seção 4 conclui "com mais força" contra o sinal da única medida disponível

**A afirmação atacada.** Seção 4: *"restrita a `m >= 5` … a ordenacao ainda muda — `[1,4,3,2]` sob
a media contra `[4,3,2,1]` sob a mediana, uma **reversao completa** dos quatro. Isto e o oposto do
que `RC-T-107` achado 1 encontrou … aqui e o regime robusto que a carrega **com mais forca**."*

**A medição.** Reversão completa de quatro elementos zera os concordantes e dá `tau = -1`. O que
está medido é:

| par | média | mediana | preservado? |
|---|---|---|---|
| `3d` × `5d` | `3d` melhor | `5d` melhor | não |
| `3d` × `7d` | `3d` melhor | `7d` melhor | não |
| `3d` × `10d` | `3d` melhor | `10d` melhor | não |
| `5d` × `7d` | `7d` melhor | `7d` melhor | **sim** |
| `5d` × `10d` | `10d` melhor | `10d` melhor | **sim** |
| `7d` × `10d` | `10d` melhor | `10d` melhor | **sim** |

**3 concordantes, 3 discordantes, `tau = 0,00`** no subconjunto. A transformação é o deslocamento
de **um** elemento: a ordem sob a média é `3d, 10d, 7d, 5d` e sob a mediana é `10d, 7d, 5d, 3d` —
o `3d` sai da frente para o fim e os outros três conservam a ordem relativa inteira. Isso é o
oposto de "reversão completa".

E *"com mais forca"* inverte o sinal da única medida disponível: `tau` no regime robusto é `0,00`,
**menos** negativo que o `tau = -0,1429` dos sete. Pela métrica que a própria entrega escolheu para
medir reordenação, o regime robusto reordena **menos**, não mais.

**Menor conserto.** Trocar *"uma reversao completa dos quatro"* por *"o `3d` sai do primeiro para o
último posto e os outros três conservam a ordem relativa; 3 dos 6 pares preservados, `tau = 0,00`
no subconjunto"*, e retirar *"com mais forca"*. A conclusão que sobra — e que basta para o
propósito da seção 4 — é que a ordenação **muda** no regime onde `RC-T-107` achado 1 mediu que ela
não mudava; isso não precisa de "com mais força" e não é atingido pelo achado 2.

### Achado 4 — `menor` — a leitura direcional de `tau = -0,1429` não sobrevive ao nulo que a própria entrega pré-registrou

**A afirmação atacada.** Seção 3.3: *"Um `tau` **negativo** significa que a forma mediana nao apenas
reordena: ela ordena, na media dos pares, na direcao **contraria** a da forma media."*

**A medição.** O nulo está pré-registrado na própria seção 1.4: permutação aleatória uniforme dos
sete `W`. Enumerando as 5.040 permutações contra a referência `[5,4,1,2,7,6,3]`:

- `P(tau ≤ -0,1429) = 0,386`;
- `P(|tau| ≥ 0,1429) = 0,773`.

Isto é, **39% das permutações aleatórias são pelo menos tão negativas quanto a observada**. O sinal
de `tau` aqui não distingue "ordena na direção contrária" de "ordena sem relação com a forma
média". 9 concordantes contra 12 discordantes em 21 pares é um desvio de 1,5 par da equipartição.

**Não altera a conclusão**, e por isso é `menor`: o veredito é a desigualdade de dois vetores, que
é exata e não estatística.

**Menor conserto.** Publicar `tau = -0,1429` com `P(tau ≤ observado) = 0,386` sob o nulo da seção
1.4 ao lado, e trocar a leitura direcional por *"`tau` não distingue reordenação com sinal de
reordenação sem relação"*.

### Achado 5 — `menor` — no regime colapsado, GT3 não é testemunha externa: os dois lados da comparação passam pelo mesmo arredondamento do mesmo `replay.js`

**A afirmação atacada.** Seção 2.2: *"GT3, que confere `min` e `max` da mediana … ficam pinados
quatro funcionais do mesmo objeto"*, e *"quatro funcionais pinados de fora"*.

**A medição.** `replay.js` linha 142 devolve
`mediana_recente_horas: v.length ? horas(mediana(v)) : null`, com
`horas = (ms) => Math.round((ms / HORA) * 10) / 10` (linha 34). O arredondamento está na **fonte**.
`RES-T-106` seção 8.2 computou `A` sob a forma mediana a partir dessa mesma saída arredondada do
mesmo arquivo, cujo `sha256` `dd7b0433…` a própria entrega confere como idêntico. Nos quatro `W`
onde `min = 0,10` é o piso, `A = max/0,1`, e GT3 confirma o quociente de dois valores já
arredondados contra o mesmo quociente calculado do mesmo jeito. Ela pina o `min` **arredondado**, e
sobre o `min` verdadeiro não tem poder nenhum — que é exatamente a grandeza que o achado 2 mostra
ser decisiva.

Fora do regime colapsado (`0,5d` e `1d`, `min` de `0,6`) a objeção não se aplica e GT3 vale como
escrito.

**Menor conserto.** Qualificar a seção 2.2: *"GT3 pina `min` e `max` **arredondados**; nos quatro
`W` com `min` no piso ela não é testemunha do valor verdadeiro, porque `RES-T-106` seção 8.2 usou a
mesma saída arredondada do mesmo `replay.js`"*.

### Achado 6 — `menor` — duas afirmações de ineditismo sem o lócus conferido ao lado (pergunta 9)

**As afirmações.** Seção 5.1, no título: *"A consequencia que ninguem tinha medido"*. Seção 7.3:
*"Isso e propriedade da grade e da forma, nao das estatisticas, e **nao havia sido medido**"*.
Nenhuma das duas nomeia a fonte ou a seção conferida — ao contrário da afirmação de ausência da
seção 2.2, que nomeia `RES-T-107` seção 8 e é a forma que passa.

**Registro por que isto é `menor` e não `bloqueante`, e a leitura é minha.** A pergunta 9 é
bloqueante para proteger contra afirmação de ausência que a fonte congelada refutaria. Fiz a
conferência que a entrega deveria ter declarado: busca literal por `ponto de ruptura`, `breakdown`,
`25%` e `contamina` nas doze fontes congeladas em `bundle/arquivos/` — **8 ocorrências, todas em
`RES-T-107`**, nas seções que pré-registram `Q` e definem o ponto de ruptura de 25%, e **nenhuma**
mede a fração colapsada sob a forma mediana nem a consequência sobre `P25`. A alegação é
**verdadeira**. O defeito é documental, não factual, e é isso que a severidade reflete. Um
integrador pode ler a norma ao pé da letra e discordar da classificação; deixo a medição escrita
para que a discordância seja sobre o critério e não sobre o fato.

```bash
grep -rniE "ponto de ruptura|breakdown|25%|contamina" research/tarefas/T-112/bundle/arquivos/research/ --include=*.md
```

**Menor conserto.** Acrescentar o lócus conferido ao lado de cada uma das duas frases, na forma que
a seção 2.2 já usa.

## Explicação rival

**Rival 1, a mais barata: "média e mediana são funcionais diferentes do mesmo vetor, e dois
funcionais diferentes reordenariam sete `W` de qualquer jeito — não há nada de específico na
mediana".** Sob essa rival o resultado seria genérico e não diria nada sobre a forma. **Excluída
pela entrega, com medida.** A seção 5 mede a razão `mediana/média` por instante e por `W` e acha
uma quebra de regime **datada**: nos dois últimos instantes (23 e 24/ago, ambos com gargalo
`contexto_pendente`) a razão é `0,01` em **todo** `W ≥ 2d`, contra `0,15` a `1,2` nos três
primeiros. Isso é um mecanismo específico e localizado no tempo, não uma diferença difusa entre
funcionais. Confirmei os números na tabela que o programa reproduz.

**Rival 2, a que sobrevive em parte: "a reordenação do bloco `m ≥ 5` vem do piso de arredondamento
de `replay.js`, e não de uma propriedade da mediana".** Sob essa rival, os quatro `W` de `m = 5`
teriam `P25` verdadeiros distintos e a ordenação publicada seria artefato do instrumento. **Não
excluída para o bloco `m ≥ 5`** — é o achado 2, e a entrega afirma o contrário em 7.1. **Excluída
para o veredito dos sete**, porque os três `W` de `m ≤ 4` têm `P25` longe do piso e a separação
entre os dois blocos é maior que a caixa do arredondamento. É por isso que os achados 2 e 3 são
`maior` e não `bloqueante`: a rival alcança as leituras secundárias e não alcança a conclusão.

**Rival 3: "o pré-registro foi escrito depois de ver os dados, e por isso as quatro predições
acertaram".** O achado 1 mostra que o artefato **não permite excluir** essa rival, porque a receita
de congelamento não verifica. Mas a rival também não fica sustentada: a própria entrega declara, na
seção 6, que P1, P2 e P4 eram deriváveis da tabela de `A` que o autor admite ter visto, e conta P3
como acerto de letra com conteúdo errado. Um autor escrevendo depois dos dados não teria escrito
esse parágrafo. **Inconclusiva nos dois sentidos** — e é essa indecidibilidade, e não uma acusação,
que o achado 1 registra.

## O que não caiu

Muita coisa, e é preciso dizê-lo com o mesmo cuidado com que digo o resto.

1. **O veredito.** Reproduzi `[7,5,6,4,3,2,1]` contra `[5,4,1,2,7,6,3]`, `dispara: false`, sete de
   sete postos mudados, executando o artefato entregue sem editar nada. `Q` **não** é invariante à
   troca de forma na grade primária, e nenhum dos seis achados alcança essa conclusão;
2. **os três ground truths e os quatro digests**, 4 de 4 e 3 de 3, reproduzidos por mim;
3. **o controle da forma média** — o programa devolve `[5,4,1,2,7,6,3]`, idêntico a `RES-T-107`
   seção 3.2. Sem ele a comparação do critério de morte não teria chão, e ele está lá;
4. **a aritmética das tabelas**, conferida fora do programa por amostra (`Q(2d)` sob a mediana; os
   sete `A` da forma mediana contra `RES-T-106` seção 8.2). O `0,63` que parece não fechar com
   `1,60` é arredondamento de exibição, e a conta exata bate;
5. **o argumento estrutural da seção 4**, que é o mais importante dela e sobrevive inteiro aos
   achados 2 e 3: os `m` são `2/3/4/5/5/5/5` **nos dois lados**, porque a troca de forma não muda a
   janela, então a rival de `RC-T-107` achado 1 — variação de `m` entre os `W` — não pode produzir
   diferença entre as duas colunas comparadas. Isso é dedução, não medida, e não depende de
   arredondamento;
6. **a recusa de R3.** A seção 8 declara R2 e recusa R3 nomeando as duas razões certas (sem réplica
   fora da grade; limite de resolução aberto). O achado 2 reforça a recusa, não a contradiz;
7. **a honestidade da seção 6.** Contar 4 de 4 e em seguida explicar por que três dos quatro eram
   deriváveis do que o autor já tinha visto é o oposto de inflar placar;
8. **a seção 9**, que enumera o que o resultado não afirma, incluindo a recusa explícita de ler
   `argmax = 10d` como recalibração de `W`;
9. **o `prova-contexto.md`.** Pergunta 10: li as onze exclusões e as quatro referências não
   resolvidas. Cada exclusão tem motivo escrito e verificável, e as duas que mais poderiam mudar a
   conclusão estão fundamentadas — `RES-T-047`/`RES-T-072` por estarem fora do critério de morte,
   que nomeia só a grade primária, e `research/projecoes/` por conferência literal de ausência da
   grandeza, já feita duas vezes por revisores anteriores. **Nenhuma exclusão, se revertida,
   mudaria o veredito.** Registro que a fonte do ground truth (`RES-T-106`,
   `origin_state: bloqueada`) tem parecer `RC-T-106` **`bloqueante` mas `resolvida`** — conferido
   no arquivo vivo —, então o ground truth não está sob achado aberto;
10. **a marca de `W = 0,5d`.** `RC-T-106` achado 3 mede que a entrega-avó publicou `A(0,5d)` sem a
    marca da guarda; esta entrega marca `0,5d` em toda tabela e explica por que não pode retirá-lo.
    Defeito conhecido, não repetido.

## Oportunidades

Nenhuma nova além das que já saíram desta rodada pelo protocolo, e digo quais foram para que não se
procure duas vezes: ao confirmar as propostas do executor (papel, seção 12) criei **`OP-654`** (os
achados de `RC-T-107` pedindo menor conserto dentro de uma `T-107` concluída e imutável) e recusei
a proposta 3 por duplicata de **`OP-636`**, que já registra a falha do `preflight` em `C-020` com a
datação que a proposta não tinha. As duas tarefas propostas foram admitidas como `T-164` e `T-165`.

**Registro, sem abrir oportunidade, que `T-164` nasceu com escopo menor do que o achado 2 pede.**
`T-164` mede o denominador desarredondado para decidir se o `argmax` continua em `10d` ou passa a
`7d` — o par que a entrega flagrou, a 7,5%. O achado 2 mostra que os pares (`3d`,`5d`) e
(`5d`,`7d`) também estão indeterminados dentro da mesma caixa, e que o bloco admite cinco vetores.
Não abro oportunidade porque isto é escopo de uma tarefa que acabou de entrar na fila e o critério
de morte de `T-164` já alcança o caso ao pedir os quatro postos de `m ≥ 5`; quem a executar deve
ler este achado. Exigir experimento novo como condição de parecer não é deste papel (papel, seção
10), e não é o que faço aqui: os seis achados se fecham com edição de texto.
