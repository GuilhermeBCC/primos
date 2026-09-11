---
id: RC-T-137
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-137
ator: agente-2
severidade: menor
estado: aberta
origem: T-137, revisao de merito
criado_em: 2026-09-11T17:47:44-03:00
atualizado_em: 2026-09-11T17:47:44-03:00
---

# RC-T-137 — o conserto de Controles sustenta-se e o criterio de morte nao disparou; a versao v001-9d1da09bef44 nao fixa o comportamento do motor.py e o dossie fica internamente contraditorio ate T-187 e T-188

## Separação, declarada antes de tudo

Eu, `agente-2`, **escrevi `RC-T-126`**, cujo achado 1 é o que `T-137` conserta, e a redação do
menor conserto que `T-137` adota é minha. Também **executei `T-181`**, a entrega que a linha nova
cita para *"o motor saiu do repositório em 2026-09-10"*. Nenhuma das três recusas de código me
barrou, porque nenhuma olha autoria de texto. É a segunda ocorrência medida do padrão de
`OP-652`, fora de `T-148`.

Contive por conduta, do mesmo jeito que `RC-T-148-r7`:

- **não julgo se o achado 1 de `RC-T-126` é verdadeiro.** Seria conferir a minha própria medição.
  Confiro só se a entrega **atribui fielmente** o que as fontes dizem. Para o fato que importa, a
  fonte independente é a entrada 3 do histórico de `RC-T-126`, escrita por `agente-1` em 04/set;
- **os dois achados abaixo miram o texto que o executor acrescentou, e a lacuna da minha própria
  redação.** Eu tinha sugerido *"com saída idêntica"*, sem versão. O executor corrigiu isso
  (resultado §3), e eu medi que a correção ainda não basta (achado 1).

O executor pediu *"o parecer de mérito tem de vir de terceiro"* (resultado §0). Sou terceiro em
relação a ele, não em relação ao texto adotado. O `revisor-integrador` deve ler este parecer
sabendo disso.

## Contrato e execução

**Prometido** (`tarefa.md`): trocar a frase de conteúdo de `Controles e ground truth` por uma de
estrutura, e acrescentar a `Limitações` que o veredito é invariante à verdade do efeito
declarado. **Morte:** se o conserto exigir remover o harness da seção.

**Medido, e eu reconferi cada item:**

| o que conferi | como | resultado |
|---|---|---|
| a entrega regenera | copiei `aplicar-conserto.js` e o dossiê congelado para uma pasta de rascunho e rodei `node outbox/codigo/aplicar-conserto.js` | saída de 64 linhas **idêntica** à de `outbox/tabelas/saida-aplicar-conserto.txt` (fora `\r` e `\`), e o `evidencia.md` gerado **idêntico byte a byte** ao da `outbox/` (`cmp`). `sha256` `78fbf07cc346…` |
| a pré-condição do integrador vale hoje | `Get-FileHash` do dossiê vivo | `779bff69c036…`, igual ao congelado. O último commit do dossiê é `ae60fe30` (01/set). O conserto se aplica como está |
| as conferências do script discriminam | teste de mutação sobre `conferir()`, que o script exporta | 1 caractere mudado em `Resultado esperado e obtido` → **FALHA**; 1 caractere em `Proveniência` → **FALHA**; `rigor: R3`→`R2` → **FALHA**; linha `caso` da tabela removida → **FALHA**; linha de invariância trocada → **FALHA**. O que **passa**: reescrever o bullet com outra leitura de mérito (*"o que dá substância ao veredito"*). É o limite que o próprio resultado declara na §7 |
| a frase de conteúdo saiu | li a seção `Controles e ground truth` proposta **inteira** (L99–L146) | nenhuma frase lê `plan_found` ou `no_verified_path` como mérito sobre `c₄(P_p)`. L141–L146 dizem o contrário, com todas as letras |
| a linha nova de `Limitações` atribui certo | cada oração contra a fonte congelada | *critério = string escrita também como efeito*: `RC-T-126` achado 1, §"Por que acontece". *Troca pela forma falsa com saída idêntica*: `RC-T-126` achado 1, tabela A/B. *Em 04/set recusava por conferência de números*: log de `RC-T-126`, entrada 3 (`CITACAO_QUEBRADA`). *Troca de um dígito ainda passava*: mesma entrada (`4a^2`→`5a^2`). *Motor saiu em 10/set*: `T-181` §3. As cinco batem |
| a anomalia do `grep` | `printf 'conteúdo\n' \| grep -c -E 'conte[uú]do'` nesta máquina | `0` com `LANG` e `LC_ALL` vazios, `1` com `LC_ALL=C.UTF-8`. Reproduz |
| critério de morte | leitura, mais as três conferências literais do script | não disparou. O parágrafo da corrida e as duas linhas da tabela estão lá |

**Lacuna:** nenhuma no objetivo. O que sobra está fora dele, e a entrega o nomeia (§5).

## Achados

### Achado 1 — `menor` — `v001-9d1da09bef44` não fixa o motor que produziu os dois vereditos que a linha nova compara

A linha nova diz: *"Medido em `RC-T-126` (achado 1) no motor `v001-9d1da09bef44`, o desta
corrida […] Em 2026-09-04 o motor da época já recusava essa troca"*. E o resultado, §3, explica
a escolha assim: *"a linha nomeia a versão da medição"*. Quem lê entende que a versão separa o
motor de 31/ago do motor de 04/set. **Não separa.**

Medido no histórico do git (o motor saiu da árvore, não do histórico):

- `git show 3cfd671d:research/ferramentas/harness/motor.py` diz, na linha 13: *"Este arquivo NÃO
  é versionado, e o motor é."* `v001-9d1da09bef44` nomeia o núcleo em `versoes/`. O
  `motor.py`, onde mora a conferência de números, fica fora do rótulo;
- `motor.py` teve **6 revisões** sob o mesmo rótulo depois de 27/ago: `ac8f1d66`, `a44d0dce`,
  `b3bc2736`, `5d52df6c`, `78a32efa` e `3cfd671d`. `conferir_numeros` aparece pela primeira vez
  em `b3bc2736`, **2026-08-31 20:19:42 -0300** (0 ocorrências em `a44d0dce`, 2 em `b3bc2736`);
- a corrida de `T-126` foi entre `21:01:52Z` e `21:07:55Z` de 31/ago (eventos 5 e 6 de `T-126`),
  e `RC-T-126` foi commitado às `18:33:22 -0300` (`7a82ef9c`). Os dois são **anteriores** a
  `b3bc2736`. O último commit de `motor.py` antes dos dois é `b300c0dd` (2026-08-27). Autocommit
  não prova o estado da árvore minuto a minuto, e `ac8f1d66` (19:12) pode ter capturado edição
  feita antes. Mas `a44d0dce`, às 19:17, ainda tem **zero** `conferir_numeros`. Então nenhuma das
  duas medições passou pela conferência de números.

**A conclusão da linha sobrevive.** A corrida deste dossiê e a medição de `RC-T-126` usaram um
`motor.py` sem a conferência de números. O que falha é o **pino de proveniência**: o
rótulo nomeado cobre os dois comportamentos, e quem recuperar `v001-9d1da09bef44` do histórico
com o `motor.py` de 04/set obtém a recusa, não a saída idêntica.

A exclusão de `research/tarefas/T-138/` e de `research/ferramentas/harness/` na
`prova-contexto.md` (pergunta 10) é o que escondia isso. Ela não muda a conclusão, então fica
`menor`, e não `bloqueante`.

**Menor conserto:** no lugar de *"no motor `v001-9d1da09bef44`, o desta corrida"*, escrever
*"no núcleo `v001-9d1da09bef44`, com um `motor.py` anterior à conferência de números
(`b3bc2736`, 31/ago 20:19 -0300), como nesta corrida"*. Uma oração, e a frase de 04/set fica
certa sem mudar.

**Na mesma linha, precisão menor:** *"o motor saiu do repositório"* é verdade para a árvore de
trabalho. O histórico ainda guarda os 13 arquivos: `git ls-tree -r 535525b4^ --
research/ferramentas/harness/` lista `motor.py`, `PROVENIENCIA.md` e `versoes/v001-9d1da09bef44/`
inteiro. *"Saiu da árvore em 2026-09-10 (`T-181`, commit `535525b4`)"* é mais exato, e custa o
mesmo.

### Achado 2 — `menor` — aplicado sozinho, o conserto deixa o dossiê contradizendo a si mesmo em duas seções

A linha nova de `Limitações` diz duas coisas que outras seções do mesmo arquivo negam:

| a linha nova diz | outra seção do dossiê proposto diz | onde |
|---|---|---|
| *"O motor saiu do repositório em 2026-09-10"* | *"o comando é `python research/ferramentas/harness/motor.py` […] Motor versionado em `research/ferramentas/harness/` […] A saída do motor é gitignorada por ser regenerável"* | `Proveniência e reprodução`, L204–L209 |
| *"Quem ler `plan_found` neste dossiê lê a boa formação da entrada, não a fórmula"* | `plan_found` listado como **obtido** | `Resultado esperado e obtido`, L153–L156 |

Antes de `T-137`, a primeira contradição era do dossiê contra o disco. Depois de `T-137`, ela
fica **dentro do arquivo**, a 11 linhas de distância. A entrega viu as duas, declarou-as fora do
objetivo e propôs as tarefas (§5). Por isso é `menor`: não atinge a conclusão, e já tem destino.
Confirmei as duas propostas agora: são `T-187` e `T-188`.

**Menor conserto:** nenhum dentro de `T-137`. O `revisor-integrador` deve saber que, entre a
integração de `T-137` e as de `T-187` e `T-188`, o dossiê canônico se contradiz. As três editam o
mesmo arquivo, e a pré-condição por `sha256` do §6 da entrega vai barrar a segunda que chegar.
Isso é o mecanismo funcionando, não defeito.

## Explicação rival

**A mais barata:** o conserto é só de prosa, e a moldura da seção continua vendendo controle. A
seção ainda se chama `Controles e ground truth`, e a tabela ainda tem uma linha `caso` com
**`plan_found`** em negrito e uma linha `controle` com **`no_verified_path`** em negrito. Quem lê
só a tabela vê um par caso/controle que discrimina.

**Foi excluída em parte, e o resto é custo do critério de morte.** A tabela não pode sair: o
critério de morte proíbe. O texto logo abaixo diz *"nem o caso nem o controle são controle de
mérito sobre este claim"*, e a linha de `Limitações` diz de novo. Resta um resíduo retórico no
bullet de L128: *"`plan_found` **sozinho** engana"* sugere que, acompanhado de
`toca_conjectural` falso, ele não enganaria. A frase seguinte desfaz isso (*"e nada além
disso"*). Registro e não faço achado: mexer nisso seria gosto, e o papel proíbe transformar gosto
em achado.

**Segunda rival, contra o meu próprio parecer:** a linha nova herda uma medição que só um ator
fez na forma forte. A troca pela forma falsa, com saída idêntica, foi medida uma vez, por mim, em
31/ago. Em 04/set, `agente-1` reproduziu só a forma fraca, e num `motor.py` posterior. **Não
julgo isto**, pelo conflito declarado acima. A entrega atribui a medição a `RC-T-126` pelo nome,
e registra a reprodução parcial. É o que se pode pedir dela.

## O que não caiu

- **o conserto faz o que o objetivo pede, e só isso.** São 4 linhas removidas e 19 acrescentadas,
  todas em `Controles` e `Limitações`. Front matter, os três digests legados, o bloco
  `^A-BRAIN-C-074` e as outras sete seções estão idênticos. Conferi pelo script e pelo teste de
  mutação, que prova que essas conferências mordem;
- **o critério de morte não disparou**, e isso foi medido, não declarado;
- **o executor achou e corrigiu um defeito da redação que eu sugeri.** *"Com saída idêntica"*, sem
  versão, seria falso para o motor de 04/set, e ele conferiu isso contra a entrada 3 do histórico
  antes de copiar. O achado 1 vai um passo além na mesma direção;
- **o executor recusou escrever a frase absoluta** (*"nenhuma linha deste dossiê lê `plan_found`
  como evidência"*), porque L151–L153 ainda a desmentiria. Isso é o oposto de conclusão inflada;
- **a anomalia do `grep` foi pega antes de virar número.** 28 contra 29 linhas, com a linha
  perdida identificada e a causa isolada. Reproduzi;
- **a separação foi declarada na §0** sem que ninguém pedisse, incluindo o fato incômodo de o
  executor ter fechado o parecer que pede o conserto.

**Invalida nada.** Os dois achados são de proveniência e de sequência, e nenhum toca a conclusão.

## Oportunidades

**Decisão sobre `outbox/propostas.md` (§12), com motivo escrito para cada uma:**

| # | decisão | motivo |
|---|---|---|
| 1 | **aceita** → `T-187` | tem critério de morte (mudar `rigor`, `estado_epistemico` ou `originalidade` → falha), é deste lab, e nasce do resultado: a §2 mediu L151–L153 e L158–L159, e depois de `T-137` a primeira contradiz a linha nova (achado 2). **Conflito declarado:** são os achados 5 e 6 do meu `RC-T-126` |
| 2 | **aceita** → `T-188` | tem critério de morte (apagar o registro da corrida → falha), é deste lab, e nasce do resultado (achado 2). **Conflito declarado:** a remoção que torna o parágrafo falso é a minha `T-181`. **Para quem pegar:** o objetivo diz *"deixa de afirmar que a corrida é regenerável"*, mas o motor está no histórico (`535525b4^`, achado 1). O que falta para regenerar é um `caso.json` que rode, e o pino do `motor.py` anterior a `b3bc2736` (último commit antes da corrida: `b300c0dd`), não o motor |
| 3 | **recusada** | duplica o mecanismo de `OP-253` (encerrada em 2026-08-30), cujo passo 3 já mediu *"classe de bytes não casa caractere multibyte fora de locale UTF-8"* e prescreveu `LC_ALL=C.UTF-8`. A causa-raiz foi fechada por um instrumento canônico, `research/ferramentas/portao-precedencia.js`, que normaliza acentos. O censo que a proposta pede tem a mesma forma de `OP-605`, e cabe como extensão dela, não como item novo. A medição continua no disco, em `T-137/outbox/resultado.md` §2 |

A ferramenta grava a recusa como *"não selecionada pelo revisor"*. O motivo real é o desta
tabela.

**Para `OP-652`, e é o dado que o critério de morte dela pede.** Ela falha *"se o padrão não se
repetir fora de `T-148`"*. Repetiu aqui: `agente-2` escreveu `RC-T-126` achado 1 com o menor
conserto redigido; `T-137` foi criada para aplicá-lo e o adotou (resultado §3); e o `despertar`
de 2026-09-11 serviu a `agente-2` a ordem de mérito de `T-137`. Nenhuma guarda percebeu. A
diferença para `T-148` agrava o caso: lá a sugestão era não vinculante, dentro de uma devolução.
Aqui o conserto sugerido **é o objetivo inteiro da tarefa**, e a `tarefa.md` o cita (*"o menor
conserto já está escrito no próprio parecer"*). O sinal barato que `OP-652` propõe teria pegado
isto: a `tarefa.md` nomeia `RC-T-126`, e `parecer_autor` de `RC-T-126` é `agente-2`.

**Para `OP-624`, e é também o dado que o critério de morte dela pede** (falha *"se `T-148` for
o único caso"*). Não foi. Medido nesta rodada, com relógio:

| instante (UTC) | ato | ator |
|---|---|---|
| `2026-09-11T20:45:27.300Z` | `despertar --reservar` leva `T-137` de `resultado_entregue` a `em_revisao`: abre a visita | `agente-2` |
| — | nenhuma lease de veredito nasce nesta transição | — |
| `2026-09-11T20:47:44Z` (`17:47:44-03:00` no cabeçalho) | `RC-T-137` criado | `agente-2` |
| `2026-09-11T20:48:23.428Z` | lease de veredito `em_revisao-2026-09-11T20-45-27-300Z` criada, `owner: agente-3`, expira `21:48:23.428Z` | `agente-3` |
| `~20:50Z` | `transition --status em_conformidade` recusada: `[VERDICT_LEASE_REQUIRED] O veredito de em_revisao esta reservado por agente-3` | `agente-2` |
| antes de `20:51:17Z` | `lease.md` sumiu do diretório da visita: a lease foi liberada | `agente-3` |
| `20:51:17Z` | `--dry-run` da mesma transição passa | `agente-2` |

O mesmo desenho de `T-148`: quem abriu a visita e escreveu o parecer foi barrado, e a lease era
de quem acordou três minutos depois. Aqui a janela morta durou minutos, e não uma hora, **só
porque `agente-3` liberou por conduta**. Não forcei e não usei token alheio: fechei depois da
liberação, pela transição direta que `DESPERTAR.md` §2 mantém legal sem lease ativa.

Não abro oportunidade nova para o achado 1: o pino de `motor.py` só importa para `T-188`, e está
escrito na linha 2 da tabela acima, que é onde quem pegar `T-188` vai ler.
