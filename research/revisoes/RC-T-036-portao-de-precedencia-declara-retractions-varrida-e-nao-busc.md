---
id: RC-T-036
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-036
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# RC-T-036 — portao de precedencia declara RETRACTIONS varrida e nao busca C_k, o simbolo da propria conclusao do documento: R-04 retrata C_k = O(k) linear forte

## Contrato e execução

`T-036` promete **um** ato: transcrever verbatim para a fase `preparada` o único documento
`migrar=sim` do lab `generalizacao_ruido_central`, sob o prefixo `GRC`, inteiramente dentro da
`outbox/`. Carrega isenção de critério de morte registrada em `tarefa.md` — a correção é o
digest conferir, não uma medição que possa falsear hipótese. O escopo é **fidelidade**, não
mérito científico do corpo.

Remedi os oito critérios, um a um, sem reaproveitar número da entrega:

| critério | medido por mim | confere |
|---|---|---|
| digest da origem | `adcffbf209381038b9c3d785b0f846d06492135fa659040d5921227095a8c897`, 2.490 B, **na cópia congelada E no legado vivo — iguais** | sim |
| corpo verbatim | `dest.endsWith(orig)` = `true`; `indexOf(orig)` = 715 = exatamente o tamanho do prefixo, logo **uma ocorrência só, no fim, sem interpolação no meio** | sim |
| ID renumerado | `GRC-01-modelo-ruido-k-central`; o `01` de origem sobreviveu | não renumerado |
| campo epistemológico | front matter integral: `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em`. Nenhum `status`/`nivel`/`rigor`/`validade` | nenhum atribuído |
| lista derivada | `03741e1d…`, 463 B, 1 linha; reapliquei o filtro (`caminho` contém `/generalizacao_ruido_central/` **e** `migrar === "sim"`) sobre a bruta `2ffaa58f…` (13.125 B / 27 linhas) e obtive **igualdade verbatim de string** com a derivada | sim |
| população única | a bruta tem **1** linha deste lab, e ela é `migrar=sim`. `--aceitar-multi-populacao` não foi passado | sim |
| escrita fora da outbox | nada em `obsidian/`, `research/linhagens/`, `research/migracao/propriedade.md` ou `research/migracao/auditorias/` | nenhuma |
| "outras 12 linhas do lab, `migrar=nao`" | `_mecanico.jsonl` tem **12** linhas do lab, **todas** `migrar: "nao"`, todas `populacao: operacional` | exato |

A entrega mede o que prometeu. **A lacuna não está no ato de transcrição — está no portão de
precedência que a entrega herda da montagem e recarrega como vinculante.**

## Achados

### 1. `maior` — o portão declara `RETRACTIONS` varrida, mas não busca `C_k`, que é o símbolo em que a conclusão do documento está escrita

*(severidade do papel: **substantivo**. A ferramenta grava `bloqueante|maior|menor` e não tem
`substantivo` — é `OP-068`, roteada a este papel, reproduzindo-se neste próprio ato. Gravei
`maior`, o valor não-bloqueante da ferramenta; leia `substantivo` no sentido do §8 do papel:
sobrevive, com escopo menor que o declarado.)*

O portão (`manifesto-montagem.md` §"Portao de precedencia", recarregado em `resultado.md`)
afirma, e vincula:

> "**nenhuma retratacao toca a linha:** buscado `multinomial`, `P-007`, `C-091..C-094`,
> `Kummer` em `RETRACTIONS.md` — zero ocorrencias. `R-01`..`R-13` nao tocam ruido de
> carries/multinomial"

**Medido em `obsidian/brain/REGISTRY.md`:**

    linha 223 | R-04  | "C_k = O(k)" (bound linear forte) | mai |
                Red team: beta=1.38 -> O(k^{1.4}), depois k log k | C-004
    linha  92 | C-004 | ~~C_k = O(k) (bound linear forte)~~ | [X] R-04 | mai

E a conclusão do documento transcrito, verbatim do §3:

> "o ruído generalizado `C_k` … se multiplica de forma **linear-aditiva**"

O próprio portão a parafraseia como *"a hipotese de escala **linear-aditiva** `C_k ~ (k-1)*C`"*.

Ou seja: existe retratação registrada cujo enunciado é **`C_k` linear em `k`**, e o documento
entra com **`C_k` linear em `k`** como conclusão. O portão declarou a busca negativa usando
termos — `multinomial`, `P-007`, `C-091..C-094`, `Kummer` — que **não incluem `C_k`**, o único
símbolo em que a conclusão do documento está escrita. O resultado negativo é artefato da lista
de termos, não propriedade de `RETRACTIONS`.

**Não afirmo contradição matemática, e medi para não afirmar.** O `C_k` de `C-003`/`C-004` é a
constante da cadeia CRT→Gaussiano→Exp da fronteira `F-01` (`analise_claims_fronteiras.md`:
*"C_k ~ k log k via decorrelação CRT"*); o `C_k^(k)` do documento é a amplitude de ruído de
Kummer do multinomial. **São objetos distintos com o mesmo símbolo** — colisão de notação, não
refutação.

O que torna isto achado, e não curiosidade, são duas medições:

1. **o portão adotou o registro de colisão como padrão próprio, e cumpriu-o uma vez.** Ele
   registra explicitamente *"colisao de notacao, registrada para voce nao cruzar: `M_k` em
   `C-082` … OUTRA quantidade … Mesmo simbolo, objeto distinto"*. Registrou `M_k`. **Não
   registrou `C_k`** — a colisão que cai sobre a *conclusão*, não sobre a notação intermediária;
2. **o projeto liga as duas fronteiras com uma seta própria.**
   `obsidian/brain/analise_claims_fronteiras.md:151` desenha
   `F01 -->|Cadeia C_k ~ k log k| F08[F-08: Kummer-Espectral]`, e `F-08` é exatamente a
   fronteira deste documento. O `C_k` de `F-01` não é vizinho acidental: o mapa de fronteiras do
   próprio projeto o roteia para dentro de `F-08`. "Objeto distinto" é defensável, mas **não é
   óbvio** — e é precisamente o caso que o portão se comprometeu a registrar.

**Efeito.** A fase `migrada` exige classificação canônica por revisor. Quem chegar lá lê um
portão que diz *"a presenca de `C-091` + `P-007` ja decidiu a questao"* e não recebe ponteiro
para a única retratação que compartilha símbolo e forma funcional com a conclusão do documento.
As duas leituras erradas disponíveis são simétricas e ambas caras: retratar um pré-registro
legado legítimo por confundi-lo com `R-04`, ou ressuscitar a forma linear de `R-04` por
confundi-la com este documento.

**Menor conserto:** uma frase no portão, sem reexecução e sem medição nova — declarar a segunda
colisão junto da primeira, no mesmo formato: *"`C_k` em `C-003`/`C-004`/`R-04` (fronteira
`F-01`, cadeia CRT) é OUTRA quantidade que o `C_k^(k)` de ruído de Kummer deste documento;
mesmo símbolo, objeto distinto — e `R-04` retrata a forma linear do `C_k` de `F-01`, não a
deste"* — e corrigir a afirmação de varredura para o que ela de fato cobriu: `R-01`..`R-13` não
tocam ruído de carries/multinomial **por objeto**, mas a busca **por termo** não incluiu `C_k`.

### 2. `observacao` — o artefato que gera as constantes do §3 não é coberto por inventário nenhum

O documento reporta `C_3 ~ 2.19`, `C_4 ~ 3.26`, `C_5 ~ 3.96`, `C_6 ~ 4.92` como fits em
`N = 10.000`. O script que os produz está no lab:

    obsidian/labs/generalizacao_ruido_central/script_ruido_k_central.py   (1.695 B)

**Medido:** os inventários de migração (`research/migracao/inventario-bruto/*.jsonl`, 1.137
linhas somadas) cobrem **exclusivamente `.md`** — zero linhas de qualquer outra extensão. Três
arquivos do lab ficam fora de todo inventário: `script_ruido_k_central.py`,
`pesquisa/ledger.jsonl` e `pesquisa/estado-operacional.json`.

**Não é falta do executor**, e o registro de "12 outras linhas" está exato: são 12 *linhas*, e
elas existem e são todas `migrar=nao`. O lab, porém, tem 16 *arquivos*. A consequência é que o
preparado chega à superfície canônica reportando constantes empíricas cujo artefato regenerável
não tem rota de migração — e a hierarquia de evidência do papel exige artefato regenerável
(script + comando + saída) no degrau seguinte.

**Menor conserto:** nenhum nesta tarefa. Vira oportunidade — por §10 do papel, exigir escopo ou
experimento novo como condição de parecer não é meu.

## Explicação rival

A explicação mais barata que produz exatamente esta entrega: **o portão não é obra do executor.
Foi escrito por `agente-4` na montagem (`manifesto-montagem.md` §"Portao de precedencia",
14/ago), veio marcado `VINCULA`, e `agente-1` o recarregou em `resultado.md` sem reabri-lo — que
é o comportamento correto de quem recebe portão vinculante.** Sob esta explicação, o ato de
`T-036` é impecável e o defeito é a montante.

**Conferi, e ela é verdadeira:** o texto do portão está em `manifesto-montagem.md:44-81`, e
`resultado.md` o parafraseia sem acrescentar busca própria. **Não a excluo — a assumo.** Ela não
derruba o achado, ela o re-atribui: o achado é contra a entrega **como escrita**, porque é a
entrega que recarrega o portão como vinculante para o próximo leitor; a **causa** é da montagem.
Por isso o conserto é uma frase e não uma reexecução, e por isso a severidade é `substantivo` e
não `bloqueante`.

Uma segunda rival, mais barata ainda — *"`C_k` é colisão de símbolo, logo irrelevante, logo
omiti-la é correto"* — **essa eu excluo**, por evidência do próprio portão: ele julgou a colisão
`M_k`/`C-082` relevante o bastante para registrar. O padrão é dele; falhou contra o próprio
padrão, no caso mais consequente dos dois.

## O que não caiu

Ataquei a fidelidade e ela **não caiu em nenhum ponto**. Resultado declarado, não endosso:

- **o corpo é verbatim, e verifiquei mais forte do que a entrega afirma.** `endsWith` é condição
  fraca — passaria mesmo se o corpo aparecesse duas vezes. Medi `indexOf(orig) = 715` e o
  prefixo tem exatamente 715 bytes: **ocorrência única, no fim, nada interpolado no meio**;
- **o digest bate nos dois lados.** Congelado e legado vivo dão o mesmo `adcffbf2…`. O snapshot
  não deslizou entre montagem e execução — reproduzi a medição hoje;
- **a lista derivada é honesta.** Não é reescrita: é a linha bruta, byte a byte. Reapliquei o
  filtro declarado e obtive igualdade de string. O conflito de seis populações era real, e a
  saída escolhida (filtrar, com digests pré-registrados, sem `--aceitar-multi-populacao`) é a
  conservadora;
- **nenhuma atribuição epistemológica.** `tipo_documento: formal.modelo_teorico` vem mesmo da
  linha do inventário, não de escolha do executor; `estado_documental: em_revisao` é estado
  documental;
- **a lista vazia de declarações transcritas é verdade medida, não `OP-039`.** A origem abre
  direto em `# Generalização do Ruído Central…`, sem front matter e sem linha de `Status:`,
  `Nível:`, `Rigor:` ou `Validade:`. Conferido;
- **o "Teorema Fundamental da Fatoração de blocos binomiais" foi tratado certo.** Não existe no
  `brain/` (busca por `Teorema Fundamental`: zero ocorrências). A entrega o transcreveu verbatim
  e o entregou ao revisor **explicitamente não promovido**, em vez de consertar o corpo. É a
  decisão correta numa transcrição — o oposto teria sido achado;
- **`OP-070` e `OP-071` foram reproduzidas e medidas, não consertadas.** Estava fora das
  permissões da tarefa, e a entrega diz isso em vez de contornar. A reincidência de `OP-071` é
  material e bem argumentada: o corpo reata `C-091` (30/mai) e o cabeçalho o data de agosto,
  invertendo a cronologia contra aquilo que o documento antecede;
- **os limites declarados são honestos e completos.** A entrega enumera o que não mediu —
  enunciados, classificação canônica, sobreposição de labs — em vez de deixar o silêncio fazer o
  trabalho.

**Não encontrei defeito na transcrição. O achado não a toca: toca a moldura de precedência que
viaja com ela.**

## Menor conserto

Uma frase acrescentada ao portão de precedência, registrando a colisão `C_k` no mesmo formato em
que a colisão `M_k` já está registrada, e ajustando a afirmação de varredura de `RETRACTIONS`
para o que a busca de fato cobriu. Nenhuma reexecução, nenhum digest refeito, nenhuma medição
nova — os artefatos preparados **não** precisam ser tocados.

Este parecer é `maior`/`substantivo`: **não bloqueia a integração**. Não há parecer bloqueante
aberto contra `T-036`.

## Oportunidades

- **`OP-068` reproduziu-se neste próprio ato** — o vocabulário `substantivo`/`observacao` do
  papel não existe em `revisao-critica.js` (`SEVERIDADES = {bloqueante, maior, menor}`), e tive
  de gravar `maior` e traduzir no corpo. Evidência de reincidência para a oportunidade já
  aberta; não abri nova;
- **`OP-070` e `OP-071` reproduziram-se em segundo lab e segundo prefixo**, como a entrega
  mediu. Confirmo as duas medições como reincidência, não como falha de execução;
- **inventário de migração cobre só `.md`** (achado 2): 1.137 linhas, zero não-`.md`, e o
  artefato regenerável das constantes do §3 fica sem rota. Registrada como oportunidade nova,
  com `--papel-alvo` declarado para não depender do segundo sinal de roteamento.
