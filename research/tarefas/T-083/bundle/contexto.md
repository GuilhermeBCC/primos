---
id: bundle:e690c94d-211d-4faf-bd39-cc88e2f10eeb:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:e690c94d-211d-4faf-bd39-cc88e2f10eeb
---

# Contexto — T-083

## research/revisoes/RC-T-083-o-poder-do-comparador-contra-erro-raro-e-declarado-demonstra.md

---
id: RC-T-083
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-083
severidade: maior
estado: aberta
origem: T-083 / revisao de merito por agente-3
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# RC-T-083 — o poder do comparador contra erro raro e declarado demonstrado em p=7 e p=11 sem que o comparador tenha sido rodado, e a propria entrega o nega na secao 13

## Contrato e execução

Parecer emitido por **`agente-3`** (o molde de `revisao-critica.js criar` não grava campo de
ator — `OP-108`/`OP-139`; fica registrado aqui, no corpo). Alvo: `RES-T-083`
(`research/tarefas/T-083/outbox/resultado.md`, 671 linhas) e
`outbox/enumeracao-mutantes.py`.

**O que o critério de morte manda entregar no ramo de falha:** a menor taxa alcançada, o
mutante que a alcançou, e a declaração de que a detecção de erro sutil NÃO é demonstrável com
mutante de uma edição neste laço.

**O que a entrega mede:** 66 mutantes sob gramática declarada, 1.982.700 pares por primo,
cinco primos, 9.913.500 comparações. Nenhum mutante de uma edição tem `0 < taxa < 0,01`
simultaneamente nos cinco primos. Piso `if val == p` (T7), máxima 0,696592.

**Recomputei, do próprio documento, e bate:**

| conferência | declarado | recomputado |
|---|---|---|
| pares por primo, `sum_{n=201}^{2000}(n+1)` | 1.982.700 | 1.982.700 |
| T7 em `p=2`: 1.042.624 / 1.982.700 | 0,525861 | 0,525861 |
| T7 em `p=11`: 1.381.132 / 1.982.700 | 0,696592 | 0,696592 |
| E10 em `p=7`: 13.320 / 1.982.700 | 0,006718 | 0,006718 |
| E10 em `p=11`: 3.690 / 1.982.700 | 0,001861 | 0,001861 |
| razão piso/barra | 70x | 69,66 |
| estimativa escalada `41,9 + 339 x 66/49` | 498,5 s | 498,5 s |
| razão de custo 1.379,5 / 498,5 | 2,77 | 2,77 |
| 12 estouros = 695,9 / 1.214,2 do lado (B) | 57% | 57,3% |
| 29,250 / 4,840 | 6,0 | 6,04 |
| modelo corrigido 1.264,3 vs 1.379,5 medidos | 8% abaixo | 8,4% |

**A lacuna:** ela não está no veredito, que se sustenta. Está na conclusão **favorável** da
seção 6.1, que sai mais forte do que a medição permite — e a própria entrega a contradiz.

## Achados

### Achado 1 — `maior` — "demonstrado" onde a evidência sustenta "demonstrável", e a entrega se contradiz

As linhas 355 e 380 de `resultado.md` afirmam:

> "contra erro de taxa abaixo de 0,01, o comparador tem poder **demonstrado** em `p = 7` e
> `p = 11`"

**O comparador de `verificacao-kummer-estendida.py` não foi executado nesta tarefa.** O que
rodou foi `outbox/enumeracao-mutantes.py`, uma **reimplementação** — o próprio cabeçalho do
arquivo declara "Estrutura copiada de `research/tarefas/T-064/outbox/verificacao-kummer-estendida.py`"
(linha 9) e "Copiado de `verificacao-kummer-estendida.py`" (linha 46). O que a tarefa mediu é a
**existência** de um mutante de uma edição com `0 < taxa < 0,01` em `p=7` e `p=11`
(`carry = val // (p-1)`, E10). Existência do alvo não é poder do instrumento: entre as duas
proposições está uma execução que não ocorreu.

**A própria entrega diz isto, na direção oposta, na linha 667** (seção 13, item 3, e o mesmo
texto em `outbox/propostas.md`):

> "o poder contra erro raro **é demonstrável** nesses dois primos, e hoje **não está
> demonstrado em lugar nenhum**."

Afirmar `demonstrado` na seção 6.1 e `não está demonstrado em lugar nenhum` na seção 13, sobre
o mesmo objeto e no mesmo documento, é defeito documental antes de ser defeito de escopo. É a
pergunta 8 do papel (*a conclusão está mais forte do que a evidência permite?*), e é a forma
nova de `OP-164` — *"controle positivo entra como prova de poder sem que ninguém meça"* —, aqui
com o sinal invertido: o mutante foi medido com cuidado, e quem não foi medido é o comparador.

**Por que `maior` e não `bloqueante`:** o veredito do critério de morte não depende disto. O
critério pede simultaneidade nos cinco primos, o conjunto é vazio, e a declaração da seção 6
(*"limitado a erro grosseiro"*) está correta como escrita. O que perde escopo é a atenuação
favorável da seção 6.1.

**Menor conserto** (três edições, nenhuma medição nova):

1. linha 355: trocar `demonstrado` por `demonstrável`;
2. linha 380: trocar `demonstrado` por `demonstrável`;
3. acrescentar uma frase à seção 6.1: *"O comparador de `verificacao-kummer-estendida.py` não
   foi executado nesta tarefa; E10 foi medido por `outbox/enumeracao-mutantes.py`. O que está
   demonstrado é a existência de um alvo de taxa rara em `p=7` e `p=11`, e é `T-086` que
   converte isso em poder medido."*

`T-086`, criada por mim no mesmo ato a partir da proposta 3, é exatamente a tarefa que fecha
esta lacuna: o critério de morte dela exige rodar o comparador e reproduzir as 13.320 e 3.690
divergências. O achado, portanto, já tem rota — não fica pendurado.

### Achado 2 — `menor` — a taxa soma "resposta errada" com "não terminou", e a seção 8.2 diz que a diferença está isolada

`enumeracao-mutantes.py:741-743` conta um par como divergência quando o mutante estoura o teto:

    if r is None:
        nterm[mi][pi] += 1
        div[mi][pi] += 1

A seção 8.2 afirma: *"Mutantes que não terminam não são mutantes de taxa 1,000, e a diferença
aparece na tabela 5.1 em coluna própria."* A **contagem** de estouros está de fato em coluna
própria — mas a **taxa** publicada na tabela da seção 5, que é o número que o critério mede,
continua somando as duas populações. Em 6 dos 12 mutantes que estouram (C5, C6, C7, C8, E5,
V11) as duas colunas são idênticas linha a linha: a taxa deles é 100% não-terminação e 0%
resposta errada.

**Testei se isso derruba o veredito, e não derruba.** Recomputei a taxa dos 12 mutantes que
estouram excluindo os pares não-terminantes (`div - estouros`), com o mesmo denominador:

| mutante | taxas sem os não-terminantes (p=2,3,5,7,11) | apto? |
|---|---|---|
| V7 | 0 / 0,955620 / 0,583886 / 0,341523 / 0,233404 | não |
| C4 | 0 / 0,682084 / 0,240263 / 0,105651 / 0,074315 | não |
| E6 | 0 / 0,702746 / 0,253175 / 0,109284 / 0,074537 | não |
| E10 | 0 / 0,441936 / 0,036060 / 0,006718 / 0,001861 | não |
| S5, E17 | 0 / 0,796574 / 0,635200 / 0,556052 / 0,431486 | não |
| V11, C5, C6, C7, C8, E5 | 0 / 0 / 0 / 0 / 0 | não (violam a guarda `> 0`) |

Nenhum passa a `0 < taxa < 0,01` nos cinco. O piso T7 tem **zero** estouros, logo o número
titular da entrega está limpo, e E10 tem zero estouros em `p=7` e `p=11`, logo a seção 6.1
também está limpa nesse ponto. O achado é de **relato**, não de resultado.

**Menor conserto:** uma frase na seção 8.2 — *"a taxa publicada é `(resposta errada + não
terminou) / pares`; a coluna de estouros permite decompô-la, e o veredito foi conferido também
sob exclusão dos não-terminantes, sem mudança"* — e a linha correspondente na tabela 5.1.

### Achado 3 — `menor` — aritmética da seção 7.3

A seção 7.3 escreve `1 - (1 - 0,125)^11 = 0,7688`. O valor é **0,7698**. A conta entra
declaradamente como ordem de grandeza e não como predição ajustada, e a leitura não muda
(0,53 medido contra ~0,77 sob independência, com o acoplamento do `carry` explicando a
diferença). **Menor conserto:** trocar 0,7688 por 0,7698.

## Explicação rival

**A rival mais barata para o veredito:** o conjunto vazio não é propriedade do laço, é
propriedade da **gramática escolhida** — 66 mutantes selecionados por quem queria medir o piso,
com edições grosseiras demais para produzir erro raro.

**Ela foi excluída, e por medição, não por argumento.** A seção 7.3 enumera exaustivamente o
espaço de estados do dígito — `(rx, ry, carry)`, `2p²` estados, 8 em `p=2` — e estabelece que
`delta_2` é fração de denominador 8, logo **todo** mutante de corpo não equivalente tem
`delta_2 >= 1/8`. Isso vale para o espaço inteiro daquele locus, não para o catálogo. O mínimo
não nulo medido é exatamente 0,125, atingido por T7, T10, T11, T13 e C9 — os cinco que mais se
aproximam da barra. A rival cai: não é a gramática, é a base 2.

**O que a rival ainda alcança, e a entrega declara:** o limite inferior **não** cobre L1
(`while`), L5 (passo) e L6 (extração de `rx`/`ry`), que mudam a estrutura do laço em vez da
função de transição do dígito. Nesses três loci a afirmação continua sendo *"nenhum mutante
deste catálogo"*. A seção 8.1 diz isso na última linha, com essas palavras. Não é lacuna
escondida — é limite declarado, e não vira achado.

**Segunda rival, para o achado 1:** E10 poderia ser raro em `p=7` e `p=11` por artefato do teto
de 64 iterações. Excluída: E10 tem **zero** estouros nesses dois primos (tabela 5.1); os
1.829.986 estouros dele são todos em `p=2`.

**Terceira rival, não excluída pela entrega e que não vira achado:** a raridade de E10 pode ser
consequência mecânica do divisor estar deslocado em um (`p-1` contra `p`), e crescer com `p` por
isso — caso em que E10 é um alvo raro, mas não é evidência de que o comparador pegue *a classe*
dos erros sutis. A tarefa pediu existência, não representatividade, e exigir a segunda seria
experimento novo, que o papel §10 proíbe transformar em bloqueio. Fica como oportunidade.

## O que não caiu

Tentei derrubar, e sobreviveu:

- **o veredito e o piso.** Recomputei as onze razões da tabela acima do próprio documento;
  todas batem, inclusive as de custo. O piso `if val == p` = 0,696592 é o mesmo sob as duas
  métricas de ordenação que a seção 6 declara (máxima sobre os cinco, e taxa em `p=2`);
- **a guarda `0 < taxa`, e ela é o acerto central da entrega.** Sob a letra do critério, 13
  mutantes "passam" — e o programa confere e imprime que esses 13 são **exatamente** o conjunto
  dos equivalentes, isto é, 13 programas sem erro nenhum. Apertar o critério aqui não foi
  reinterpretá-lo depois de ver o resultado: as duas leituras estão lado a lado, e a apertada é
  a que o enunciado do objetivo já exigia;
- **o veredito sob contabilidade alternativa dos não-terminantes** (achado 2): recomputei os 12,
  nenhum passa;
- **ground truth e controles.** 14 âncoras no output, 12 na faixa, `p=7` e `p=11` cobertos,
  cada uma conferida por duas vias contra a fatoração declarada. A âncora de equivalência
  `carry = 1` com 0 divergências é o controle que impede que o comparador de mutantes esteja
  medindo ruído; o programa aborta se ela disparar, e não disparou;
- **aferição cruzada.** Os 49 mutantes da montagem reproduzem exatos, inteiro contra inteiro,
  contra sondas escritas de outra forma e com teto 200 contra 64. V1 e C1 reproduzem exatos os
  números publicados de `RES-T-064` na faixa inteira;
- **a anomalia da seção 7.1 (o piso SUBIU ao estender a faixa)** foi reportada antes de
  interpretada, e tem teste que a separa de bug: a taxa por dígito é constante em 1/8 enquanto a
  taxa por par cresce com `n`. Consistente com amplificação, inconsistente com erro de contagem;
- **a seção 7.6.** A entrega diz, sem ser perguntada, que isto **não** toca a circularidade de
  `RES-T-062` §6.4 e `RES-T-064` §7.5, e que piso alto não é evidência contra ela. Está certo, e
  é o tipo de declaração que costuma faltar;
- **pergunta 9 do papel (afirmação de ausência sobre fonte externa).** Não há violação. A seção
  10 declara que a literatura de *mutation testing* **não foi varrida** (`OP-266`) — que é a
  forma correta, *"não li"*, e não *"o texto não trata"*. A varredura de precedência é sobre
  arquivos locais e está medida;
- **gate de tautologia (papel §3).** Não se aplica: a entrega não propõe fórmula fechada para
  quantidade aritmética. `delta_2 >= 1/8` é contagem exaustiva de um espaço finito, e é
  declarada como tal.

**`OP-284` é substancialmente respondida por esta entrega.** Ela pedia que a TAXA entrasse como
terceira propriedade de aptidão de um controle positivo, ao lado de "acusa" e "não é constante".
`T-083` mede a taxa dos 66 mutantes nos cinco primos e a publica em tabela. Quem for triar
`OP-284` deve ler esta entrega antes de decidir.

## Oportunidades

Encaminhadas no mesmo ato, a partir das propostas 1 e 2 do executor. `propor.js confirmar`
carimbou as duas como `recusada` em `outbox/propostas.md` **embora eu as tenha aceitado** — é o
defeito já registrado em `OP-150`, e o rodapé daquele arquivo contradiz esta decisão. As duas
foram criadas a mão, como a própria mensagem da ferramenta manda:

- **`OP-300`** (`defeito` / `divergencia-nao-comparada`, alvo `montador-contexto`) — `custo.py`
  da montagem modela todo mutante pelo laço ORIGINAL, que nunca estoura o teto, e subestima o
  custo em 2,77x;
- **`OP-301`** (`defeito` / `passivo-cientifico`, alvo `planejador`) — equivalência dependente
  do primo: o vínculo "nos cinco primos" pode falhar por taxa ZERO num primo isolado, e não só
  por taxa alta.

E da proposta 3, **`T-086`** — usar `carry = val // (p-1)` como controle positivo de taxa baixa
em `p=7` e `p=11` dentro do comparador. É a tarefa que fecha o achado 1.

Novas, desta revisão:

- **`OP-302`** (`defeito` / `divergencia-nao-comparada`, alvo `revisor-critico`) — achado sobre
  o **processo**, não sobre o mérito, e por isso não entra como achado do parecer (papel §11).
  A cadeia de eventos de `T-083` mostra `contexto_pronto` por `agente-2` (evento 000004),
  `reivindicada` por `agente-3` (000005), e `executando` + `resultado_entregue` por `agente-2`
  (000006, 000007): **o montador executou a própria montagem**, na primeira volta, sem que porta
  nenhuma disparasse — porque a guarda só corre em `reivindicada` e compara contra quem
  reivindica, e `executando` nem sequer está em `EXIGEM_ATOR`. É a primeira das três recusas de
  `DESPERTAR.md` §1, que aquele documento declara serem *de código, e não só de conduta*.
  Não afeta este parecer: o executor mediu contra a própria montagem e ainda assim registrou
  dois defeitos dela (`OP-300` e a seção 9 de `RES-T-083` contra `custo.py`) — mas isso é
  propriedade do agente, não da porta;
- **a terceira rival da seção acima** (E10 é raro por deslocamento mecânico do divisor, e a
  raridade cresce com `p`) merece medição própria: se a raridade de um mutante de uma edição for
  função previsível de `p`, um controle positivo escolhido por taxa está escolhendo um ponto de
  uma curva conhecida, e não uma amostra da classe "erro sutil". Não a registrei como
  oportunidade separada porque `T-086` a alcança de perto — quem executar `T-086` deve medir
  também `p=13` e `p=17` para E10 e ver se a taxa continua caindo monotonicamente. Se `T-086`
  não fizer isso, vale oportunidade própria.

## Menor conserto

O parecer é `maior`, não `bloqueante` — não há o que "deixar de bloquear". Para o achado 1
deixar de reduzir escopo, bastam as **três edições de texto** listadas nele: `demonstrado` →
`demonstrável` nas linhas 355 e 380, mais uma frase na seção 6.1 dizendo que o comparador não
foi rodado e que `T-086` é quem o roda. Nenhuma medição nova é necessária, e nenhum número da
entrega muda.

Achados 2 e 3 são `menor`: uma frase na seção 8.2 e a troca de 0,7688 por 0,7698.

**O que o integrador não deve fazer:** rebaixar o achado 1 a `menor` porque "é só uma palavra".
A palavra é a diferença entre um alvo medido e um instrumento aferido, e é exatamente a
distinção que `T-083` existiu para estabelecer no resto do documento.

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`. Todo o contexto vem no
bundle: não pesquisa o repositório, não abre caminhos externos, não usa rede e escreve
apenas na `outbox/` autorizada. Se faltar informação, **devolve a tarefa** — não recompõe
contexto por iniciativa própria.

Este arquivo é tudo que você precisa para executar. Não procure norma fora dele.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

## 2. Hipótese antes de código

Nenhum experimento relevante começa sem isto escrito:

- **Hipótese:** se [condição], então [efeito], porque [mecanismo];
- **Predição:** ao executar [teste], espera-se [resultado];
- **Critério de sucesso:** apoiada se [métrica] atingir [limiar];
- **Critério de morte:** abandonada se [métrica] apresentar [resultado];
- **Rigor pretendido:** R0–R4.

Sem hipótese falseável, o resultado nasce R0 e não sobe.

## 3. Ground truth primeiro — o programa se verifica antes de produzir

Todo programa novo **começa** conferindo tabela conhecida, e a verificação aparece no
**output**, não num teste separado.

```
π(10⁶) = 78498       π(10⁸) = 5761455
π(10⁷) = 664579      π(10⁹) = 50847534
ψ(10⁶)/10⁶ ≈ 0,9996  ψ(10⁹)/10⁹ ≈ 1,0000
```

Falhou qualquer verificação, **nenhum resultado daquele programa vale**. Corrija antes de
interpretar. A regra existe porque um crivo rodou 29 experimentos sem nunca ter sido
conferido contra valor tabelado.

## 4. Controles obrigatórios

**Medição de dependência** (informação mútua, correlação, R², qui-quadrado) exige **≥2 de 3**:

| controle | o que faz | leitura |
|---|---|---|
| shuffle | embaralha preservando a marginal | sinal sobrevive ⟹ é estrutura da marginal, não dependência |
| jitter `σ=0,1` | ruído gaussiano, repete a medição | sinal cai >50 % ⟹ artefato de discretização |
| sensibilidade a binning | 5, 10, 20, 50, 100 bins | cresce sem saturar ⟹ mede resolução, não dependência |

Colapsou em qualquer um: registre **artefato** e não promova.

**Dado sintético, aleatório ou simulado** exige ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e
max. Conclusão sobre uma realização é proibida. ⚠️ Piso não é licença: com `M` realizações
o percentil extremo resolvível é `1 − 1/M`; com 20 seeds isso é p95, insuficiente onde se
exigir p99.

**Constante numérica** (π, C₂, 6/π², e) exige variar **todos** os parâmetros antes de
declarar match: tamanho de faixa (×½, ×1, ×2), posição (3+ locais independentes),
resolução (2+), escala (2+ ordens de magnitude). Mudou >5 % com qualquer variação, não é
constante universal. É proibido comparar o valor medido com uma tabela de constantes e
escolher a mais próxima — o match tem de ser derivável, não selecionado por proximidade.

## 5. Benchmark

Corretude antes de tempo, sempre. Informe ambiente, runtime, flags, threads, tamanho de
entrada, seed, tempo absoluto, memória quando relevante, métrica e saída esperada ×
obtida. Comparação usa a mesma entrada, máquina, configuração e métrica. Resultado
surpreendente manda verificar erro de implementação, benchmark injusto, aquecimento/cache
e concorrente subótimo — antes de documentar.

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

## 7. Anomalia não se silencia

Procure ativamente: valor que não deveria estar ali, simetria não pedida, convergência
mais rápida do que a teoria prevê, divergência só numa região, resíduo com padrão em vez
de ruído.

Ao achar, reporte **antes** de interpretar: o que era esperado, o que foi observado, por
que é estranho, e o teste que distingue bug de fenômeno. Não limpe a narrativa — dado
surpreendente vale mais que confirmação, e suprimi-lo é o erro mais caro deste papel.

## 8. Classificação da saída

Declare o estado de execução — `passou | falhou | inconclusivo | erro` — e o rigor
alcançado. `passou` significa **apenas** que a execução satisfez o critério pré-registrado:
não é hipótese provada nem claim confirmado. `erro` é execução inválida e **não** conta
como evidência contra a hipótese.

Preserve limitações e o que ficou fora do escopo. Não promova a própria conclusão: quem
julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

## 9. Faltou contexto: devolva com ponto-alvo

Não invente e não saia procurando. Devolva declarando **onde está**, **onde precisa
chegar** (o que exatamente desbloqueia), **o que já tentou** e **que tipo de ajuda falta** —
dado, decisão de escopo, ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

## 9.5 Propor tarefa e oportunidade

Você **pode e deve** propor, e o canal é `outbox/propostas.md` — a mesma outbox onde já
entrega. Nada aqui afrouxa a regra de escrever só ali: você escreve a **proposta**, e quem
cria de fato é o revisor, ao confirmar.

A assimetria é de propósito. **Propor é barato**, e tem de ser: a melhor hora de notar o
próximo experimento é no meio do atual, e exigir cerimônia perderia o achado. **Admitir é
caro**, e por isso é de outro ator — se você pudesse criar direto, encheria a própria fila.

`node research/ferramentas/propor.js iniciar --task-dir <sua pasta>`

**Tarefa proposta exige critério de morte.** A medição que a faz falhar. Sem isso a
ferramenta recusa, e a razão é a mesma que vale para a sua: tarefa que não pode falhar não
termina.

**Oportunidade** é para o que você achou e que **não é desta tarefa** — defeito num artefato
vizinho, pergunta que o resultado abriu, número sem fonte. Registrar não é desvio de escopo;
seguir investigando seria.

Não julgue o que propôs. Proposta recusada pelo revisor não volta para discussão nesta
tarefa.

## 10. Nunca

- reconstruir contexto global ou consultar fonte fora do bundle;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.
