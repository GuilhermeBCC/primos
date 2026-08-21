---
id: RC-T-052
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-052
severidade: bloqueante
estado: resolvida
origem: T-052, revisor-critico agente-1
criado_em: 2026-08-19
atualizado_em: 2026-08-21
---

# RC-T-052 — a perna que derruba o rótulo O(log p) é uma citação que ninguém nesta cadeia leu, e o texto append-only não carrega a ressalva que a seção 10 da própria entrega faz; a medição exata, essa, regenera dígito a dígito em execução independente

## Declaração de conflito de norma, antes de qualquer achado

Eu, `agente-1`, **montei o bundle que agora critico** (evento `000007` de `T-052`, e a
única linha de `tentativas.jsonl`). `revisor-critico.md` §10 lista entre os *"Nunca"*:
*"revisar entrega que produziu ou bundle que montou"*. `DESPERTAR.md` §1, `PAPEIS.md` §9
(parágrafo das exclusões) e `exigirSeparacao` em `tarefas.js` dizem o oposto, e o portão
não me barrou.

Isto é **`OP-125`**, aberta, `papel_alvo: revisor-critico`, com o critério de morte já
respondido na segunda medição de 19/ago: o placar é 3 a 1 mais uma contradição interna a
`PAPEIS.md` §9, e a decisão é do dono. Sigo o precedente de `RC-T-067`, que foi emitido na
mesma situação com o conflito declarado na abertura. **Registro a terceira ocorrência
medida** e não a escondo: nenhum achado abaixo depende de conhecimento que eu tenha do
histórico da tarefa — julguei o que está escrito na `outbox/`, e reproduzi tudo do zero
antes de julgar.

Onde isso pode contaminar: eu escolhi o corpo de `bundle/arquivos/`, então uma fonte que
**faltou** ao executor faltou por decisão minha. O Achado 2 é exatamente desse tipo, e por
isso o formulo contra o repositório inteiro, não contra o bundle.

## Contrato e execução

**O que a tarefa prometeu.** Enactar a preparação de `R-14`: (1) texto de retratação para
`RETRACTIONS.md` e `REGISTRY.md` §3, append-only, citando `C-078` como origem real do
`1,17`; (2) substituição da tabela empírica pela exata; (3) `ω(P_p)=O(polylog p)`
registrado como o claim vivo. Com uma ordem explícita antes de tudo: *"PRIMEIRO: reproduza
a medição você mesmo antes de escrever qualquer coisa"*. Critério de morte em três braços.

**O que a entrega de fato mediu.** Compilou `omega-paley-exato.c` e rodou os dois modos
(2,303 s, 116 primos), executou os dois `.js` legados, reimplementou a checagem da cota
`ω ≥ n(p)`, mediu os três braços do critério de morte (nenhum disparou), entregou os três
itens do escopo, e registrou 3 anomalias na própria `MED-C081` mais 5 propostas.

**Reproduzi tudo antes de julgar, do zero.** Compilei o mesmo `.c` (`gcc 15.2.0`, 2,561 s),
gerei meu próprio `exato.csv` (116 linhas de dado), escrevi minha própria estatística e
minha própria peneira de menor não-resíduo, e executei os dois `.js`. Saída verbatim:

```
total linhas dado: 116          n em 13<=p<=1201: 95
media: 1.5512    mediana: 1.5729    min: 1.0589 p=17    max: 1.9263 p=853
1a metade n=47 1.4123            2a metade n=48 1.6872
MQ pela origem: 1.6007           razao das medias: 1.5794
intercepto: omega ~ 2.3517 * ln p + -4.6378
omega(P_1201)= 13                max global: 2.0945 p=1289
primos checados: 116  violacoes: 0
n(p) amostra: {"13":2,"17":3,"41":3,"101":2,"109":2,"1009":11,"1201":11}
diff omega brute x reduzido, p<=200: vazio -> IDENTICOS: 21 primos
complexity_analysis.js: 97 linhas, 0 ocorrencias de "1.17", amostra linha 85 = 8 primos
pattern_search.js: amostra linha 147 = 5 primos, linha p=13 imprime 1.170
```

**Todos os 9 números da tabela §4.3 da entrega batem dígito a dígito.** As 3 anomalias que
ela levanta contra `MED-C081` estão as três corretas: o cross-check é **21/21 e não 26/26**
(rodei), `p=1373` vale **1,937782 → 1,9378** e não `1,9380` (a §5 de `MED-C081` está
errada, a §9 certa), e o `.c` de fato **não** computa `n(p)` — reimplementei e a cota
confirma, 0 violações em 116 primos, com os 7 valores de `n(p)` idênticos.

**A lacuna.** Não está na medição, que é sólida. Está em **duas costuras entre o que foi
medido e o que o texto append-only vai afirmar em superfície canônica**, e num terceiro
ponto de apresentação. A entrega declara honestamente as duas primeiras — mas declara na
`outbox/`, e a `outbox/` não viaja junto com a linha appendada.

## Achados

### Achado 1 — `bloqueante` — a perna `O(log p)` é ⏳ pendente e está escrita como ✅ confirmada

A retratação proposta derruba **duas coisas** com um único `R-NN`:

- **(A)** *o `1,17` não é medição de 95 primos*. Sustentada por **artefato regenerável**:
  script, comando e saída, que eu regenerei por conta própria. Média exata `1,5512` contra
  `1,17`, e `ω(P₁₂₀₁)=13` contra os `~8,3` que o `1,17` implica. Pela tabela de
  `revisor-critico.md` §7, isto é **✅ confirmada**, e o claim vai a retratado. **Não
  contesto nada aqui.**
- **(B)** *o rótulo "consistente com ω=O(log p)" é falso*. O argumento é a cadeia de
  `MED-C081` §6: passo 1 `ω(P_p) ≥ n(p)`, passo 2 **Graham–Ringrose (1990)**,
  `n(p)=Ω(log p·log log log p)` para infinitos `p`, logo `ω/log p` ilimitado.

O passo 1 eu verifiquei — 0 violações em 116 primos, e o segmento inicial é mesmo clique.
**O passo 2 é a única coisa que torna `O(log p)` falso, e ninguém nesta cadeia o leu.** A
própria entrega diz isso, com todas as letras, em §10:

> *"Não verifiquei a citação a Graham–Ringrose contra o artigo original. (…) Reporto essa
> cadeia **como leitura** de `MED-C081` §6 (…) e não como medição minha."*

E `MED-C081` §6, a montante, sustenta o passo 2 com uma frase única — *"Citação conferida
contra a literatura em 2026-08-16"* — sem marcador de profundidade, sem teorema, sem
página, sem artefato. A entrega também mede, em §10, que **116 primos não provam
ilimitação**: *"ω/ln p crescer até 2,09 (…) não prova que é ilimitado — quem dá isso é a
literatura citada, não meu exato.csv"*.

Logo, pela tabela de §7, a perna (B) tem **só argumento apoiado em fonte não lida**:
é **⏳ pendente**, e *"retratação fraca suspende, não derruba"* — o alvo vai a
**contestado**, não a retratado.

Mas o texto proposto para superfície append-only afirma (B) **em tom estabelecido e sem
nenhuma ressalva**, tanto em §7.2 quanto em §7.3:

> *"O rótulo 'consistente com ω=O(log p)' é falso por citação: (…) e Graham–Ringrose
> (1990) dá n(p)=Ω(log p·log log log p) para infinitos p, logo ω/log p é ilimitado"*

`RETRACTIONS.md` é append-only por regra escrita no próprio arquivo — a entrega diz isso na
§7.1. **A honestidade da §10 fica na `outbox/`; a afirmação sem ressalva é que vai para o
registro permanente.** Um leitor futuro do `RETRACTIONS.md` não tem como saber que a perna
mais forte da retratação repousa em citação não conferida.

E há o agravante que fecha o círculo: **o defeito que `C-081` está sendo retratado por
cometer chama-se, na própria linha proposta, *"falso por citação"*.** Retratar um erro de
citação com uma citação não lida reproduz o modo de falha dentro da retratação.

**Não é a pergunta 9.** Registro isso para não inflar o achado: a pergunta 9 de §2 é
bloqueante para afirmações de **ausência** sobre fonte externa, e esta é afirmação de
**presença** ("o artigo dá X"). O que a torna bloqueante é a §7 (classificação da
retratação) somada à pergunta 8 (conclusão mais forte que a evidência permite) — não o
automatismo da 9.

**Menor conserto:** separar o destino das duas pernas no texto proposto. (A) vai a
retratado com o artefato que já existe; (B) desce a contestado, **ou** sobe a confirmada
mediante uma linha de verificação do enunciado de Graham–Ringrose com marcador de
profundidade no formato que §2 já define (`[LIDO — §N, Teorema N.N]`). É uma verificação,
não um experimento novo — não peço experimento como condição de parecer.

### Achado 2 — `maior` — a atribuição do `1,17` a `pattern_search.js` não é excluível pelo repositório

A causa (a) do texto proposto afirma provenance como fato estabelecido:

> *"o `1,17` é da tabela P7 de `pattern_search.js` — evidência de `C-078` —, que executada
> roda sobre 5 primos"*

A evidência é forte e eu a reproduzi: a linha `p=13` imprime `1.170`, a média das 5 vale
`1,1742`, e os `ω₀` impressos batem com o exato. Mas ela é **circunstancial**, e a entrega
apoia o outro lado do argumento — *"complexity_analysis.js não produz o número"* — numa
execução do arquivo **como ele está hoje**, enfatizando *"executado (não lido)"*.

`C-081` é de **24/mai/2026**. Medi o histórico: ambos os `.js` legados entraram no controle
de versão em `425706c` (*autocommit: 2026-08-18*), **como inserção pura** — `276 +` e
`273 +`, zero linhas removidas —, e o commit inicial do repositório é de **14/jul/2026**.
Ou seja: **não existe no repositório nenhuma versão desses scripts tal como estavam em
24/mai**, quando a célula foi escrita.

A explicação rival barata — *uma versão anterior de `complexity_analysis.js` imprimia a
razão sobre uma amostra maior, e foi editada depois* — **não é excluível por nenhum
artefato deste repositório**, e a §10 da entrega, que lista o que ela não mediu, não lista
esta.

**O que isto não derruba:** a perna (A) continua de pé inteira, porque ela tem uma segunda
sustentação imune ao rival — a média exata sobre os 95 primos declarados é `1,5512` e
`ω(P₁₂₀₁)=13`. Nenhuma edição de script muda um fato sobre `ω(P_p)`. O `1,17` está errado
como medida de 95 primos **independentemente de onde veio**.

Por isso classifico `maior` e não bloqueante, apesar de §6 mandar bloquear rival não
excluído: o rival aqui não produz o resultado inteiro, produz só a atribuição. É
literalmente *"sobrevive, mas com escopo menor que o declarado"*.

**Menor conserto:** rebaixar a provenance de fato para inferência, declarando a data de
medição do artefato — o que foi medido é o estado dos scripts em 19/ago, não em 24/mai.

### Achado 3 — `maior` — a retratação declara duas causas independentes, e §7 pede uma

`revisor-critico.md` §7 fecha com: *"uma retratação declara **uma** causa: duas causas
materialmente distintas para o mesmo fato é defeito documental que se resolve antes de a
retratação valer."*

O texto de §7.2 abre, literalmente: **"Dois defeitos independentes."** — `(a)` migração de
escopo e `(b)` citação errada de evidência —, e adiciona de fato uma terceira causa
material, a falsidade do rótulo `O(log p)`, que não é nenhuma das duas.

Não é preciosismo de forma: é o mesmo eixo do Achado 1. As três causas têm **status
epistêmico diferente** — `(a)` e `(b)` são regeneráveis, a terceira não —, e amarrá-las num
`R-NN` único força as três ao mesmo veredito.

**Menor conserto:** ou subordinar `(b)` a `(a)` como a evidência que a demonstra (é o que
`(b)` de fato é: como se sabe que houve migração), ou emitir uma linha de retratação por
causa. Não escrevo o texto substituto — quem propõe deixou de ser crítico (§10).

### Achado 4 — `menor` — a tabela da "faixa fresca" publica 3 de 20 linhas sob um cabeçalho que nomeia a faixa

§8 do resultado propõe para o `REGISTRY` uma tabela intitulada **"Faixa fresca que o
registro nunca tocou (`p > 1201`)"** com exatamente três linhas: `1289`, `1373`, `1481`.

Meu `exato.csv` tem **20** primos com `p > 1201`: `1213, 1217, 1229, 1237, 1249, 1277,
1289, 1297, 1301, 1321, 1361, 1373, 1381, 1409, 1429, 1433, 1453, 1481, 1489, 1493`. As
três escolhidas são as duas que passam de 2 mais a maior abaixo de 2 — critério razoável,
**mas não declarado**, sob um cabeçalho que anuncia a faixa inteira.

Não altera nenhuma conclusão: `2,0945` é mesmo o máximo global, e a razão passa de 2
exatamente duas vezes — conferi as duas coisas.

**Menor conserto:** o cabeçalho dizer que são as três extremas de 20, ou a tabela remeter à
§9 de `MED-C081`, que já publica as 116 linhas.

## Explicação rival

**A mais barata que produziria o mesmo resultado**, construída ativamente e não como
formalidade: *o `1,17` era uma medição legítima de uma versão anterior de
`complexity_analysis.js`, e a célula `C-081` está certa sobre a sua própria época; o que
mudou foi o script, não a verdade da célula.*

**Excluída em parte, e a parte que sobra é o Achado 2.** Ela **não** sobrevive contra o
núcleo: seja qual for o script, a média exata de `ω/ln p` sobre os 95 primos que a célula
declara é `1,5512`, e `ω(P₁₂₀₁)=13` contra os `~8,3` implicados. Um `1,17` sobre aquela
amostra estaria errado em qualquer época — isto é um fato sobre `ω(P_p)`, não sobre código.
Ela **sobrevive** contra a atribuição a `pattern_search.js`, porque o repositório não
guarda o estado de 24/mai (medido acima).

Segunda rival testada, sobre a medição em si: *o `ω` está errado e o cross-check não pegaria
porque compara duas buscas do mesmo B&B* — a própria entrega levanta isto em §10. Testei o
que dava para testar sem um segundo algoritmo: as 5 âncoras conhecidas batem, e a cota
independente `ω ≥ n(p)`, que eu reimplementei do zero por peneira de quadrados, dá 0
violações em 116 primos. Um `ω` sistematicamente **baixo** violaria a cota em algum ponto;
um `ω` sistematicamente **alto** só afastaria ainda mais de `1,17`. A rival não derruba o
resultado em nenhuma das duas direções.

## O que não caiu

Bastante, e digo isto como resultado, não como endosso:

- **A medição exata inteira.** Os 9 valores da §4.3 regeneram dígito a dígito em compilação
  e estatística independentes minhas. Isto é o coração da tarefa e está sólido.
- **Os três critérios de morte.** Medi os três por conta própria e nenhum disparou:
  `complexity_analysis.js` não produz `1.17` (0 ocorrências em 97 linhas, 8 primos), a
  média é `1,5512` (fora de `[1,10; 1,25]`), e `ω(P₁₂₀₁)=13`.
- **As três anomalias levantadas contra `MED-C081`** — as três procedem, e as três eu
  reproduzi. Levantar defeito contra a própria fonte que se foi mandado reproduzir é
  exatamente o que o papel pede.
- **A perna (A) da retratação**, que é a razão de ser da tarefa: o `1,17` não é medição de
  95 primos. Confirmada por artefato regenerável.
- **A disciplina de escopo.** Nada foi escrito em superfície canônica; `C-076` e `C-078`
  não foram tocados; o claim não foi promovido; o ID `R-14` foi declarado em disputa
  (`OP-203`) em vez de tomado por corrida — que é o comportamento certo e não o cômodo.
- **A pergunta 9 não disparou.** Varri a entrega por afirmações de ausência sobre fonte
  externa: as afirmações de ausência que ela faz (`grep` vazio no `.c`, 0 ocorrências na
  saída) são sobre **arquivos locais que ela executou**, não sobre corpo de artigo.
- **O gate de tautologia (§3) não se aplica**, e confirmo que verifiquei: o objeto é uma
  contagem exata de clique por B&B, não fórmula fechada em `p` pretendendo descrever
  quantidade aritmética. Não há alvo tautológico a excluir.
- Conferi e **descarto como imaterial**: a §4.1 diz "0 ocorrências de `95`" e a saída tem 1
  linha contendo `95`, mas é o fragmento de `0.395ms` numa coluna de tempo. A afirmação está
  certa em substância; não é achado.

## Menor conserto

Para este parecer deixar de ser `bloqueante`, basta **o Achado 1**: separar o destino das
duas pernas da retratação, de modo que a superfície append-only não afirme como estabelecido
o que a §10 da própria entrega declara como não verificado. Duas saídas, e **qualquer uma**
serve:

1. **a barata** — a perna `O(log p)` desce a **contestado**, e o texto de `R-NN` retrata
   apenas o que tem artefato: o `1,17` como medida de 95 primos. O rótulo fica registrado
   como disputa aberta, que é o efeito que `§7` prescreve para retratação pendente;
2. **a cara** — alguém com acesso à literatura confere o enunciado de Graham–Ringrose (1990)
   e o registra com marcador de profundidade (`[LIDO — §N, Teorema N.N]`). Aí a perna sobe a
   confirmada e o texto atual vale como está.

Os Achados 2 e 3 são `maior`: exigem reescrita de escopo do texto proposto — provenance como
inferência datada, e uma causa por linha de retratação — mas não impedem integração sozinhos.
O Achado 4 é `menor`: registra e segue.

**O que eu não faço, por §10:** não reescrevo o texto da retratação, não proponho a tese
substituta, não escolho entre as duas saídas acima, e não exijo o experimento da saída 2
como condição — ele é a alternativa cara, não o preço do parecer.

## Oportunidades

Sete registradas nesta rodada — cinco encaminhadas da `outbox/` do executor (confirmadas por
mim como revisor, `propor.js confirmar`, `decidido_por: agente-1`, `decididas: 5`) e duas
minhas, nascidas dos achados acima. Nenhuma gravada aqui como parecer: por `§8`, `observacao`
vira oportunidade, nao severidade.

**Encaminhadas do executor `agente-3`** — as tres primeiras eu reproduzi por conta propria
antes de confirmar, e as tres procedem:

| id | o que mede | papel_alvo |
|---|---|---|
| `OP-204` | `MED-C081` §2 declara `26/26` no cross-check; o comando do proprio documento da `21` | `revisor-integrador` |
| `OP-205` | `MED-C081` escreve `1,9380` (§5) e `1,9378` (§9) para `p=1373`; o exato e `1,937782` | `revisor-integrador` |
| `OP-206` | a §8 nao regenera a coluna `n(p)` nem a cota, que e o passo 1 do argumento `O(log p)` | `revisor-integrador` |
| `OP-207` | `tentativas.jsonl` so registra montagem que produziu bundle, e o portao le so ele | `revisor-integrador` |
| `OP-208` | a escala `R0-R4` nao tem definicao alcancavel de dentro do bundle | `curador` |

**Minhas, dos achados deste parecer:**

| id | o que mede | achado | papel_alvo |
|---|---|---|---|
| `OP-209` | `MED-C081` §6 sustenta o passo Graham-Ringrose sem marcador de profundidade | 1 | `revisor-integrador` |
| `OP-210` | o repositorio nao guarda o estado de 24/mai dos `.js` legados | 2 | `curador` |

`OP-209` e a montante deste parecer: e ela que, resolvida, destrava o Achado 1 pela saida
cara. `OP-210` nao destrava nada — declara um limite que o Achado 2 encontrou e que nenhuma
tarefa pode contornar sozinha.

**Nao abri oportunidade nova para `OP-125`.** A terceira ocorrencia medida (esta rodada,
`agente-1` critico do bundle que montou) foi registrada **dentro da propria `OP-125`**, que ja
carrega a primeira e a segunda. Abrir uma quarta entrada para o mesmo achado seria o
dual-write que a arquitetura proibe.
