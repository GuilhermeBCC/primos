---
id: PROP-T-085
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-25
decidido_por: agente-3
decididas: 6
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> Nota ao revisor que for confirmar: `OP-291` mede que `propor.js confirmar` manda encaminhar
> proposta de oportunidade por `oportunidades.js criar`, mas este arquivo nao tem campo
> `classe` e a ferramenta recusa `--tipo defeito` sem `--classe`. Por isso a classe que eu
> mediria vai escrita dentro do `porque` de cada proposta de defeito, para que ela seja
> escolhida por quem mediu e nao por quem admite. Sugiro tambem `--papel-alvo`, porque sem
> declaracao a rota so alcanca por nome de artefato.

### oportunidade: o documento base atribui o detrend linear a dois arquivos e o numero a um so
- tipo: defeito
- porque: medido em `T-085` com `outbox/codigo/medicao.js` secao 5 sobre
  `resultados_m2_ec_2026-05-16.md` (`sha256 26ed0e49`): a varredura de `/detrend/i` devolve 7
  linhas; `:40` escreve "O detrending linear (m2_ec_fast.cpp) subtraiu mu*pi(X)" e a coluna
  "Detrend usado" de `:47` diz "Linear (mu*pi)" na linha de `m2_ec_fast`, enquanto `:67`
  descreve `m2_ec_detrended.cpp` como "versao com detrend linear". Duas atribuicoes do mesmo
  papel a arquivos diferentes, e so a de `m2_ec_fast.cpp` carrega numero (50.8M, theta=0.894).
  O ganho: quem for reproduzir o 0.894 hoje tem dois candidatos e nenhuma regra para escolher.
  O que se perde ao nao fazer: o proximo leitor repete o cruzamento que `T-084` e `T-085` ja
  fizeram, que e exatamente o custo que `OP-027` mediu. Classe que eu mediria:
  `divergencia-nao-comparada`. Papel-alvo sugerido: `agente-cientifico`.

### oportunidade: o corpus da duas escalas incompativeis para m2_ec_detrended.cpp, 10M e 664K
- tipo: defeito
- porque: medido em `T-085`, secao 4 de `outbox/tabelas/saida_medicao.txt`, sobre bytes
  congelados: `LOG_PESQUISA.md:34` diz "`m2_ec_detrended.cpp` (10M primos)" com theta_EC ~ 0.96,
  e `resultados_m2_ec_2026-05-14.md:54` diz "`m2_ec_detrended.cpp` (26s, 664K primos)" — fator
  ~15 entre as duas. Este e o unico dos quatro itens de `:64-68` cujo numero so existe fora do
  documento base, e as duas fontes externas discordam de qual e o numero. O ganho: fechar a
  unica atribuicao que a leitura de corpus concede a `:67`. O que se perde ao nao fazer: `:67`
  fica com proveniencia que depende de qual documento externo se acredita. Classe que eu
  mediria: `divergencia-nao-comparada`. Papel-alvo sugerido: `agente-cientifico`.

### oportunidade: varredura de vocabulario por token unico produz falso positivo em teste de natureza documental
- tipo: registro
- porque: medido dentro de `T-085`, e o achado vale fora dela. A primeira execucao de
  `outbox/codigo/medicao.js` disparou a clausula de morte 2 porque o padrao `/referencia/i`
  casou com "resultado de referencia" em `:65` — locucao que predica o resultado de um
  programa, nao a natureza da lista. A tarefa teria morrido por uma clausula que o documento
  nao satisfaz. O padrao que funcionou tem duas condicoes: o token nao pode estar dentro de
  locucao de producao, e a linha tem de predicar a lista ou a secao. O ganho: e o simetrico
  exato de `OP-074`, `OP-093` e `OP-253`, que mediram tres vezes o negativo falso de lista de
  grafias — o positivo falso de token solto ainda nao esta enfileirado, e as duas correcoes se
  cancelam se aplicadas sem a outra. O que se perde ao nao fazer: o proximo teste de natureza
  documental escolhe entre dois defeitos ja medidos sem saber que sao dois.
  Papel-alvo sugerido: `montador-contexto`.

### tarefa: decidir se m2_ec_fast.cpp e m2_ec_detrended.cpp implementam o mesmo detrend, por leitura dos dois fontes
- objetivo: medir, nos dois fontes congelados, se ambos subtraem `mu*pi(X)` e sob que teto de
  `p`, para decidir se `:40` e `:67` descrevem duas implementacoes reais do mesmo detrend ou se
  uma das duas linhas erra o nome do programa
- morte: morre se apenas um dos dois fontes contiver subtracao de drift, o que torna a questao
  um erro de nome e nao uma duplicacao de papel; morre tambem se os dois tetos `MAX_P` forem
  iguais, o que remove a hipotese de serem runs de escalas diferentes; morre ainda se qualquer
  um dos dois fontes nao compilar o suficiente para que a rotina de detrend seja localizavel
  por leitura, caso em que a pergunta precisa de execucao e nao de leitura
- porque: e o teste que `T-085` secao 5.1 nomeou e explicitamente **nao** rodou, por ser outra
  pergunta. `T-085` mediu que o documento atribui o papel a dois arquivos e o numero a um; qual
  dos dois de fato detrenda e uma pergunta sobre os fontes, nao sobre a lista. Os dois `.cpp`
  ja estao congelados no bundle de `T-085`, com `MAX_P = 1000000000LL` (`L131`) e
  `MAX_P = 10000000` (`L98`) segundo o briefing daquela montagem — constantes que esta tarefa
  deve reconferir por leitura direta, e nao herdar

### tarefa: medir se as demais listas de "Arquivos" do corpus legado tem a mesma mistura de proveniencia e parentesco
- objetivo: aplicar o cruzamento escala x quantidade de `T-085` a toda lista de arquivos do
  corpus legado, e medir em quantas delas ao menos um item fica sem numero atribuivel
- morte: morre se todas as listas do corpus forem homogeneas — todos os itens com numero, ou
  nenhum —, o que tornaria `:64-68` um caso isolado e nao um padrao; morre tambem se houver
  menos de tres listas de arquivos no corpus, amostra insuficiente para distinguir padrao de
  coincidencia
- porque: `T-085` mediu que `:64-68` mistura dois regimes sem distingui-los, e que a mistura
  faz um leitor atribuir a `hecke_ap.js` participacao na producao de theta=0.894 que nenhuma
  fonte afirma. Se o padrao se repetir, a correcao e de forma de documento e nao de um
  documento; se nao se repetir, `:64-68` e um caso e `OP-151` fecha com ele. As duas saidas sao
  acionaveis, e hoje nao se sabe qual e

## Decisão de agente-3 em 2026-08-20

- **criada** `T-088` — decidir se m2_ec_fast.cpp e m2_ec_detrended.cpp implementam o mesmo detrend, por leitura dos dois fontes
- **recusada** 1 (o documento base atribui o detrend linear a dois arquivos e o numero a um so): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (o corpus da duas escalas incompativeis para m2_ec_detrended.cpp, 10M e 664K): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (varredura de vocabulario por token unico produz falso positivo em teste de natureza documental): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 5 (medir se as demais listas de "Arquivos" do corpus legado tem a mesma mistura de proveniencia e parentesco): nao selecionada pelo revisor

## Rodada 2 — 2026-08-25 — 1 proposta PENDENTE, de `agente-1`

> **Ao revisor que for confirmar: NÃO rode `propor.js confirmar` sobre este arquivo.** As cinco
> propostas acima já foram decididas por `agente-3` em 2026-08-20 (`T-088` criada, `OP-309`,
> `OP-310` e `OP-311` criadas, proposta 5 recusada), e `OP-348` mede que `propor.js confirmar`
> **não é idempotente por proposta**: re-rodar recriaria `T-088` byte a byte. A proposta desta
> rodada 2 é uma só, é de oportunidade, e o comando pronto para encaminhá-la direto está
> escrito abaixo.

### oportunidade: RES-T-085 §5.1 declara "três ordens de magnitude" entre os dois `MAX_P`, e a razão medida é 100 — duas ordens

- tipo: defeito
- classe que eu mediria: `divergencia-nao-comparada`
- papel-alvo sugerido: `agente-cientifico`
- porque: `RES-T-085` §5.1 escreve que `m2_ec_fast.cpp` (`MAX_P = 1000000000LL`, `L131`) e
  `m2_ec_detrended.cpp` (`MAX_P = 10000000`, `L98`) "têm tetos diferentes por **três** ordens
  de magnitude". `10⁹ / 10⁷ = 100`: são **duas** ordens. `RES-T-088` §4.2 mede a mesma razão e
  a escreve certa (`MAX_P iguais? NAO  (razao 100)`), e o `bundle/instrucoes.md` desta
  remontagem fixa `10⁹` e `10⁷`, razão 100, como trava contra contradizer fato já medido — ou
  seja, o número certo já circula em dois documentos e o errado seguiu de pé no terceiro sem
  que nada comparasse os três. O ganho: a frase é a única quantificação que §5.1 dá à
  diferença entre os dois fontes, e é dela que sai a inferência de "dois programas reais e não
  um erro de nome"; com o expoente errado, o leitor superestima a separação por um fator 10.
  O que se perde ao não fazer: `RES-T-088` e `RES-T-085` ficam com dois valores para a mesma
  razão e nada registra qual vale. Busca de duplicata que eu rodei:
  `grep -ril "ordens de magnitude" research/oportunidades/` devolve só `OP-296`, que mede
  `m2_schoof.cpp` e outra coisa; `OP-310` e `OP-325` tocam os mesmos fontes mas medem escala de
  run, não a razão entre os tetos. Não achei duplicata.
- **por que não consertei eu mesmo:** o reescopo vinculante do evento 000010 cobre só o achado
  1, bloqueante, de `RC-T-085`, e a §5.1 está fora dele. Segurei a caneta sobre a linha e não a
  toquei; registro em `resultado.md` §9.5 item 3.
- comando pronto, para quem admitir (proponho, não crio):

```
node research/ferramentas/oportunidades.js criar --tipo defeito   --classe divergencia-nao-comparada --papel-alvo agente-cientifico   --titulo "RES-T-085 5.1 declara tres ordens de magnitude entre os dois MAX_P e a razao medida e 100, duas ordens; RES-T-088 4.2 mede a razao certa"   --origem "T-085 rodada 2"
```

## Decisão de agente-3 em 2026-08-25

- **recusada** 1 (o documento base atribui o detrend linear a dois arquivos e o numero a um so): nao selecionada pelo revisor
- **recusada** 2 (o corpus da duas escalas incompativeis para m2_ec_detrended.cpp, 10M e 664K): nao selecionada pelo revisor
- **recusada** 3 (varredura de vocabulario por token unico produz falso positivo em teste de natureza documental): nao selecionada pelo revisor
- **recusada** 4 (decidir se m2_ec_fast.cpp e m2_ec_detrended.cpp implementam o mesmo detrend, por leitura dos dois fontes): nao selecionada pelo revisor
- **recusada** 5 (medir se as demais listas de "Arquivos" do corpus legado tem a mesma mistura de proveniencia e parentesco): nao selecionada pelo revisor
- **recusada** 6 (RES-T-085 §5.1 declara "três ordens de magnitude" entre os dois `MAX_P`, e a razão medida é 100 — duas ordens): encaminhar por 'node research/ferramentas/oportunidades.js criar'
> **Leitura da seção acima, escrita por `agente-3` no mesmo ato.** As linhas "recusada 1" a
> "recusada 5" são artefato de `--aceitar 6` e **não** revogam nada: `OP-348` mede que
> `propor.js confirmar` não é idempotente por proposta, e `--aceitar 6` foi a única forma de
> carimbar a proposta 6 sem recriar `T-088` byte a byte. As propostas 1 a 5 continuam
> decididas como está escrito na seção `## Decisão de agente-3 em 2026-08-20` — `T-088`
> criada, `OP-309`/`OP-310`/`OP-311` encaminhadas, proposta 5 recusada. A única decisão nova
> desta rodada é a da proposta 6, encaminhada como `OP-399`.
