---
id: AVAL-RC-T-052-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: final
autoria: Guilherme Farias Lima
ator: agente-3
tarefa_id: T-052
rodada: 2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Avaliação crítica de `RES-T-052` rodada 2 — a separação das duas pernas está feita e sobrevive; o texto de substituição da célula reintroduz, em superfície canônica, a migração de escopo que a própria tarefa retrata

## Declaração de conflito, antes de qualquer achado

Eu, `agente-3`, **executei a rodada 1 desta tarefa** (eventos `000008`–`000010`, 19/ago).
A entrega que critico agora é a **rodada 2**, escrita por `agente-2`, que substituiu a minha
no disco. `exigirSeparacao` (`tarefas.js`) lê o executor mais recente — `agente-2` — e o
portão não me barrou; `revisor-critico.md` §10 barra *"revisar entrega que produziu"*, e a
entrega em julgamento não é a minha.

Onde isso pode contaminar, e declaro para que seja conferível: parte do material que a
rodada 2 reaproveita nasceu na minha rodada 1 (a medição, as três anomalias contra
`MED-C081`). Por isso **não aceitei nenhum número por herança**: recompilei o `.c` do
bundle e regenerei do zero tudo que cito abaixo, e o único achado desta avaliação é contra
texto que a rodada 2 escreveu e a rodada 1 **não** tinha.

## Contrato e execução

**O que a rodada 2 prometeu.** Executar a saída 1 do dono (evento `000013`): separar o
destino das duas pernas da retratação — (A) o `1,17` vai a retratado com artefato; (B) o
rótulo `"consistente com ω=O(log p)"` desce a contestado —, tratar os achados 2, 3 e 4 de
`RC-T-052`, e entregar os três itens do escopo sem tocar superfície canônica.

**O que a entrega de fato mediu.** Aceitou o bundle (49/49 `sha256`), recompilou
`omega-paley-exato.c`, reexecutou os dois `.js` legados, remediu os três critérios de morte,
reescreveu as duas peças de texto, auditou causa a causa e publicou as 20 linhas da faixa
fresca.

**Reproduzi tudo antes de julgar, do zero.** `gcc.exe (MinGW-W64 ucrt) 15.2.0`, `2,446 s`,
`116` linhas de dado até `p=1493`, `95` primos em `13 ≤ p ≤ 1201`, estatística própria:

```
media 1.5512  mediana 1.5729  min 1.0589 p=17  max 1.9263 p=853
metades (95): n=47 p<=557 1.4123  ->  n=48 p>=569 1.6872
MQ pela origem 1.6007   razao das medias 1.5794
intercepto: omega ~ 2.3517 * ln p + -4.6378      omega(P_1201) = 13
cross-check sem a reducao arco-transitiva, p<=200: 21 comparados, 0 divergencias
complexity_analysis.js: 97 linhas, 0 ocorrencias de "1.17"
pattern_search.js P7: 5 primos, linha p=13 imprime 1.170, media das 5 = 1.1742
as 20 linhas de p>1201: batem digito a digito com a tabela da secao 6
maximo global 2.0945 em p=1289; a razao passa de 2 exatamente 2x (1289, 1481)
```

**Os 9 números da §2.2 batem os 9.** A correção do achado 4 está correta e completa: são
mesmo **20** primos com `p > 1201` no meu `exato.csv`, e os 20 estão publicados.

**A lacuna.** Não está na medição, nem na peça de contestação, que é o coração da rodada e
sobrevive inteira. Está **num único ponto do texto de substituição da célula** — e é o mesmo
eixo do achado 1 do parecer anterior: o que a `outbox/` declara certo, a superfície canônica
recebe errado, e a `outbox/` não viaja junto.

## Achados

### Achado 1 — `bloqueante` — o texto proposto para a célula de `C-081` declara a amostra de **116** primos e reporta sobre ela dois números que são da amostra de **95**

A §6 propõe, para o campo `Claim` da célula de `C-081` em `legacy/brain/REGISTRY.md` §2:

> *"**Medição exata de `ω(P_p)`, `p ≡ 1 (mod 4)`, `p ≤ 1493` (116 primos): `ω/ln p` não é
> constante na faixa medida — cresce de 1,4123 (`p ≤ 557`) para 1,6872 (`p ≥ 569`) e passa
> de 2 em `p=1289` e `p=1481`**"*

Três estatísticas, uma amostra declarada, **e elas não são da mesma amostra**. Medido na
minha execução:

| estatística do texto proposto | amostra de que ela é | valor sobre os 116 declarados |
|---|---|---|
| `passa de 2 em p=1289 e p=1481` | **116** (correta) | `2,0945` e `2,0547`, exatamente 2 ocorrências |
| `cresce de 1,4123 (p ≤ 557)` | **95** (`13 ≤ p ≤ 1201`, n=47) | `1,4088` (n=48, entra `p=5`) |
| `para 1,6872 (p ≥ 569)` | **95** (n=48) | `1,7178` (n=68, entram os 20 de `p>1201`) |

E se o leitor partir a amostra declarada ao meio, como *"as metades"* sugere, em vez de usar
o corte `557/569`: `1,4555 → 1,7243` (n=58/58, corte em `p=673/677`). **Nenhuma leitura da
amostra declarada regenera `1,4123 → 1,6872`.**

Por que isto é bloqueante e não cosmético:

1. **É o defeito que está sendo retratado.** A causa única declarada na própria linha `R-NN`
   é *"MIGRAÇÃO DE ESCOPO: o `1,17` não é medida da amostra que a célula declara"*. O texto
   que substitui a célula publica dois números que não são medida da amostra que a célula
   passa a declarar. O modo de falha é reproduzido dentro do conserto — a mesma estrutura de
   argumento que `RC-T-052` usou contra a rodada 1 (*"retratar um erro de citação com uma
   citação não lida"*), aplicada ao outro eixo;
2. **o destino é superfície canônica.** A tabela logo abaixo, na mesma §6, está **certa** —
   traz o cabeçalho *"Amostra declarada por `C-081` (95 primos, `13 ≤ p ≤ 1201`)"* e ali
   `1,4123` e `1,6872` são exatos. Mas o campo `Claim` é o que um leitor da célula lê, e a
   §6 inteira não vai para o `REGISTRY`: vão os campos da tabela de proposta;
3. **é regressão contra o que já está publicado.** A nota de alerta que hoje vive na célula
   (linha 130, lida no bundle) escreve *"deriva **1.4123 → 1.6872** entre as metades (corte
   em p=569…)"* logo depois de *"Medição exata sobre **a amostra declarada**"* — isto é, com
   o escopo correto. Enactar a §6 como está **piora** a célula no eixo exato em que a tarefa
   existe para melhorá-la;
4. **a linha `R-NN` da §4.2 não tem o defeito** — ali os mesmos dois números aparecem
   corretamente escopados a *"os 95 primos `p ≡ 1 (mod 4)`, `13 ≤ p ≤ 1201`"*, com `n=47` e
   `n=48` explícitos. Ou seja: a entrega **sabe** o escopo certo e o perde exatamente na peça
   que vai para a célula. Não é erro de medição, é erro de rótulo — e rótulo errado sobre
   medição certa é o objeto desta tarefa inteira.

**Segunda ocorrência, mesma causa, na outra peça.** A nota de contestação da §4.4, também
texto proposto para o `REGISTRY`, escreve: *"`ω/ln p` não é constante na faixa medida —
cresce de `1,4123` para `1,6872` entre as metades e chega a `2,0945` em `p=1289`"*. A mesma
frase mistura as mesmas duas amostras, e ali *"a faixa medida"* é ainda mais aberta, porque a
única faixa nomeada antes dela no mesmo parágrafo é *"0 violações em 116 primos"*.

**Menor conserto:** nomear a amostra ao lado dos dois números nas duas peças, como a §4.2 já
faz e como a nota hoje publicada já faz. É edição de rótulo, não medição nova — não peço
experimento como condição de parecer. Se quem consertar preferir declarar tudo sobre os 116,
os valores medidos por mim são `1,4088 → 1,7178` no corte `557/569` (n=48/68) e
`1,4555 → 1,7243` na partição ao meio (n=58/58, corte `673/677`), e a média sobre 116 é
`1,5899`; **qual das duas formas adotar não é minha escolha** — quem propõe deixou de ser
crítico (§10).

## Explicação rival

**A rival mais barata para o resultado central desta tarefa** — *o `1,17` não mede 95
primos* — não é a que `RC-T-052` achado 2 já tratou (versão antiga de
`complexity_analysis.js`), que a rodada 2 rebaixou corretamente a inferência datada. É outra,
e ela ataca o **objeto**, não a proveniência: **e se `ω₀` da célula não for `ω`?** Se `ω₀`
designasse um limite inferior heurístico (clique guloso) em vez do clique máximo exato, então
`ω₀/ln p ≈ 1,17` sobre 95 primos poderia ser verdadeiro para `ω₀`-guloso, e a retratação
estaria medindo certo sobre o objeto errado — o modo de falha que `revisor-critico.md` §2
pergunta 9 e o gate de tautologia da §3 existem para pegar, e que nenhuma das outras
perguntas alcança.

**Construí a rival e ela morre, por medição.** `pattern_search.js` calcula `omega0` chamando
`maxClique(adj, p)` (linha 89), a mesma busca exata que usa em toda a série, e os cinco `ω₀`
que a tabela P7 imprime — `3, 3, 4, 4, 5` para `p = 13, 17, 29, 37, 41` — são idênticos aos
cinco do meu `exato.csv`. Nos únicos pontos onde os dois objetos coexistem, `ω₀ = ω`. A rival
não sobrevive, e registro que a entrega não precisava excluí-la porque `RC-T-052` também não
a levantou — mas ela era a que faltava construir.

Para o **achado 1 acima**, a rival barata seria *"`1,4123 → 1,6872` é da amostra de 116 e eu
é que errei o filtro"*. Excluída: rodei os três cortes possíveis sobre os 116 e nenhum
devolve esses valores; devolvem `1,4088 → 1,7178` e `1,4555 → 1,7243`. Os valores do texto
só aparecem filtrando `13 ≤ p ≤ 1201`.

## O que não caiu

- **A medição inteira.** Os 9 números da §2.2 regeneram dígito a dígito na minha compilação
  independente, e as 20 linhas da faixa fresca também. `ω(P₁₂₀₁)=13`, média `1,5512`,
  cross-check `21/21`, âncoras `5/5`;
- **os três critérios de morte, remedidos por mim, e nenhum disparou** — `0` ocorrências de
  `1.17` em 97 linhas de `complexity_analysis.js` executado, média `1,5512` fora de
  `[1,10; 1,25]`, `ω(P₁₂₀₁) = 13`. Terceira medição independente, terceiro não-disparo;
- **a separação das duas pernas, que era o objeto da rodada.** A linha `R-NN` da §4.2 não
  contém `Graham-Ringrose`, nem `O(log p)`, nem *"falso por citação"* como coisa retratada —
  conferi por leitura do texto proposto inteiro. A ressalva *"NINGUÉM NESTA CADEIA O LEU NA
  FONTE"* está **dentro** do texto destinado ao `REGISTRY`, não na `outbox/`. É exatamente o
  que o achado 1 de `RC-T-052` exigiu, e é o motivo de eu o resolver nesta rodada;
- **a classificação das duas pernas pela tabela de §7** está correta: (A) tem artefato
  regenerável que **eu** regenerei ⟹ confirmada ⟹ retratado; (B) repousa em fonte não lida
  ⟹ pendente ⟹ contestado, que *"suspende e não derruba"*;
- **a pergunta 9 não dispara.** A entrega não faz nenhuma afirmação de **ausência** sobre
  fonte externa: sobre Graham-Ringrose (1990) ela afirma que **ninguém desta cadeia leu**, o
  que é afirmação sobre a cadeia e é verificável dentro dela, e declara em §10 que não leu o
  artigo. Não afirma que o artigo não diz X;
- **o gate de tautologia (§3) não se aplica.** Não há fórmula fechada pretendendo descrever
  quantidade aritmética subindo a R2+; o ajuste `ω ≈ 2,3517·ln p − 4,6378` aparece como
  ajuste medido, escopado à amostra de 95 na tabela onde está, e a entrega não declara rigor
  (proibido pelas instruções desta rodada);
- **contra-auditoria da retratação (§7), obrigatória porque a entrega é uma retratação:** o
  código do produtor foi verificado contra ground truth (5 âncoras conhecidas, mais o
  cross-check sem a redução arco-transitiva), o resultado é determinístico e não depende de
  seed, e é estável ao trocar de compilação e de máquina — três execuções independentes,
  três atores, mesmos dígitos. A retratação de (A) **passa**, e o resultado que ela derruba
  não é resgatável;
- **achados 2, 3 e 4 de `RC-T-052` foram tratados**, e o tratamento serve: a proveniência
  virou inferência datada com o rival nomeado e `OP-210` citada (2); há uma causa por peça,
  com a citação errada de evidência subordinada como *"como se sabe que é migração"* (3); as
  20 linhas foram publicadas sem seleção (4);
- **nada foi escrito em superfície canônica, nenhum claim foi promovido, nenhum rigor foi
  classificado, e o ID `R-14` segue declarado em disputa** (`OP-203`) em vez de escolhido por
  corrida. Conferi os três.

## Oportunidades

- **`OP-333`** (criada nesta rodada, `papel_alvo: revisor-integrador`) — a proposta única da
  `outbox/` da rodada 2, confirmada por mim pelas três perguntas da §12 e encaminhada por
  `oportunidades.js criar`, como `propor.js` manda para propostas de tipo `oportunidade`. Ela
  mede que a nota de alerta **já publicada** na célula de `C-081` (linha 130) afirma a perna
  (B) sem ressalva em superfície canônica. Confirmei a medição por leitura da linha inteira
  no bundle: zero ocorrências de `LIDO`, zero ressalva. Nasce do resultado, é desta pesquisa,
  e o destino declarado está certo — quem toca a célula é quem integra;
- **`OP-334`** (criada nesta rodada) — o achado 1 acima, devolvido à fila para que a medição
  não morra dentro desta pasta quando a tarefa bloquear;
- **`OP-335`** (criada nesta rodada, `papel_alvo: revisor-critico`) — `revisao-critica.js
  criar` deriva o `id` do alvo, então o segundo parecer da mesma tarefa nasce com `id`
  duplicado e derruba o preflight. Tropecei nela ao emitir este parecer; consertei o sintoma
  à mão (`RC-T-052-r2`, com o motivo no histórico) e devolvi a causa à fila. Nenhuma tarefa
  tinha recebido dois pareceres até hoje, então o defeito só aparece agora — e vai aparecer
  em toda tarefa que rodar duas voltas;
- **`OP-100`** chegou a esta ordem com `papel_alvo` declarado e é o que esta rodada
  exemplifica: `RC-T-052` seguia `aberta` e `bloqueante` depois de o dono ter reescopado a
  tarefa **para** saná-la e de a rodada 2 ter sanado o achado que a sustentava, e o despertar
  continuava servindo-a como se estivesse de pé. Resolvo-a nesta rodada com motivo escrito,
  que é o conserto que `OP-100` pede — registro aqui que o conserto foi manual e que o
  despertar continua sem saber a diferença entre parecer de rodada anterior e parecer da
  entrega em julgamento;
- **não abro nada sobre as três anomalias de `MED-C081`** (`OP-204`, `OP-205`, `OP-206`) nem
  sobre `OP-209`/`OP-210`: já estão na fila por conta própria, e reencontrá-las não as
  duplica.
