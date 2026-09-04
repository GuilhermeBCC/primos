---
id: RC-T-066
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-066
severidade: bloqueante
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-20
atualizado_em: 2026-09-03T22:04:14-03:00
---

# RC-T-066 — o 6/8 nao sobrevive as proprias exclusoes da entrega: C-040 e C-078 caem por (a) e (c) aplicadas como a secao 5.5 as aplicou, e a contagem volta ao intervalo de sucesso

## Contrato e execução

**O que a entrega promete afirmar.** Que o critério de morte pré-registrado de `T-066`
disparou — *"6 ou mais das 8 com consumidor achado trivialmente"* — e que, portanto, o
passivo de `T-055` é majoritariamente **defeito de redação** e não dado inerte, de modo que
a prática (a) de `T-055` "está mirando o alvo errado" (§0, §10).

**O que o artefato de fato mede.** Três coisas, e elas não são a mesma:

1. **medições mecânicas, reproduzíveis, que eu reproduzi**: 93/93 `sha256` conferem
   (`Parte A`); `Ressonador` e `C-020` dão 0 em cada um dos 6 arquivos textuais de
   `complexidade_np_bacias_crt/`; o artigo de `C-050` tem **798** linhas visíveis e termina
   em `LF` (`wc -l` = 798, último byte `0a`, 35.980 B); `draft_artigo_fase1.tex` tem
   `bibitem{BaciasCompostasCRT}` na linha 207 e **0** `cite` com essa chave; o documento que
   se declara base de `C-013` tem **0** ocorrências de `0.894`. Nada disso caiu;
2. **372 acertos de busca** com `arquivo:linha` e ±3 linhas de contexto, congelados em
   `outbox/tabelas/saida_varredura.txt`;
3. **um julgamento de leitura, ator-dependente, aplicado 8 vezes** — K2 (usa a jusante) e as
   três exclusões (a) produzir/reportar, (b) repetir o rótulo, (c) documento cujo objeto é o
   registro. É **este terceiro** que produz o número 6, e só ele.

**A lacuna.** A entrega declara a fragilidade no lugar certo (§9: *"K2 e T2 dependem de
leitura … Dois executores podem partir 6/8 e 5/8"*) e isola **uma** linha como sensível
(`C-043`, §5.5). Mas as três exclusões não foram aplicadas com o mesmo rigor às seis linhas
que **sustentam** o veredito e à linha que o **ameaça**. Aplicando-as como a própria §5.5 as
aplicou, caem mais duas — e a contagem volta para dentro do intervalo de sucesso declarado
na §2 (`[1, 5]`), o que **inverte** o veredito da §0.

Postura declarada: tentei derrubar. O que segue é o que sobreviveu e o que não.

## Achados

### Achado 1 — `bloqueante` — `C-040` conta como consumidor uma exibição do próprio dado, que a exclusão (a) da entrega recusa

**O que a entrega afirma** (§5 tabela, linha 4; §5.4): o consumidor de `C-040` (`θ_Riemann ≈
0.503`) é `m2_ec_logdetrend.cpp:294`, que imprime `theta_Riemann 0.503` com o rótulo literal
`(referencia)`, marcado ✅/✅ — consumidor **e** trivial, sem ressalva.

**O que eu medi**, nos mesmos bytes congelados:

```
m2_ec_logdetrend.cpp:294   printf("  %-18s  %.4f    (referencia)\n\n","theta_Riemann",0.503);
m2_ec_fast.cpp:299         printf("║  θ_Riemann  (ψ-x, ζ(s)):       0.503 ± 0.019               ║\n");
m2_ec_fast.cpp:303         if(fabs(ad+0.5-0.5)<0.1)
```

O `0.503` é **literal dentro de um `printf`**. Não entra em nenhuma expressão, nenhum
condicional, nenhum ajuste. Onde o programa **de fato** compara, `m2_ec_fast.cpp:303`, o
valor comparado é `0.5` — o valor teórico de GRH —, **não** `0.503`. O terceiro localizador
oferecido, `resultados_m2_ec_logdetrend_2026-05-17.md:14`, é uma **linha de tabela de
resultados** (`| θ_Riemann (ref) | 0.503 | — | Referência ζ(s) |`), e a única frase do
documento que compara alguma coisa (linha 18) compara com `0.5`, não com `0.503`.

**Por que isso derruba a linha 4 da tabela.** A exclusão (a) da própria entrega diz, verbatim:
*"**(a) produzir/reportar** o dado — script que o calcula, **tabela de resultado que o
exibe**"*. Imprimir uma constante rotulada `(referencia)` e listá-la numa tabela de
comparação é exibir o dado. K2 exige derivar/predizer/calibrar/comparar-contra **algo
distinto do próprio dado**; nenhum dos três localizadores faz isso, e a comparação que existe
usa outro número.

**Há uma segunda rota, e ela é pior.** A §5.6 declara que `analise_claims_fronteiras.md:93` é
*"a passagem que dá consumidor a `C-043` **e a `C-040`**"* — e eu confirmei a linha: *"6
equivalências validadas: **θ_Riemann ≈ 0.503**, …, **R_crivo GUE**, …"*. Ou seja, `C-040` e
`C-043` têm **exatamente a mesma forma de consumo**: ser uma das seis parcelas do agregado
`C-045`. A entrega chamou essa forma, para `C-043`, de *"consumo raso"* — razão 2 da §5.5,
porque `C-045` é ela própria uma das linhas **sem** consumidor. O mesmo argumento, palavra
por palavra, vale para `C-040`, e não foi aplicado a ele.

**Efeito.** `6 → 5`. A §2 declara sucesso em **≤5**. O critério de morte **não** dispara, e a
§0 se inverte, sozinho, sem que nenhum outro achado seja necessário.

**Menor conserto:** rebaixar `C-040` a ⚠️ com o passo nomeado, como a §5.5 já faz com
`C-043`, e reescrever §0, §5, §6 e §10 para a contagem que sobreviver. Não peço experimento
novo: os bytes que decidem já estão congelados e citados.

### Achado 2 — `bloqueante` — o único consumidor de `C-078` é uma passagem de errata, e a exclusão (c) a recusa

**O que a entrega afirma** (§5 tabela, linha 8; §5.8): o consumidor de `C-078` é
`REGISTRY.md:130`, linha de `C-081`, citada verbatim como *"O 1.17 vem da tabela P7 de
`pattern_search.js` (evidência de C-078)"*, marcada ✅/✅ e descrita como *"escrito dentro do
próprio `REGISTRY`"*.

**O que eu medi.** Abri `REGISTRY.md:130` inteira. A frase citada não é o registro de
`C-081`: ela vive **dentro do bloco de errata** dessa linha, aberto por
*"⚠️ **NÚMERO NÃO REGENERA — retratação pendente de rito por `OP-105`.**"*, que segue
explicando que o script citado *"usa 8 primos e mede tempo de swap, não a razão"*, que o
rótulo é *"falso por citação"*, e que a fonte é `MED-C081-omega-exato-ate-1493.md`. A citação
da entrega **para** exatamente antes do contexto que a qualifica.

**Por que isso derruba a linha 8.** Duas razões independentes, ambas da própria entrega:

1. **exclusão (c)** — *"documentos cujo objeto é o registro em si — **errata**, auditoria,
   `OP-NNN`, parecer"*. A entrega aplica essa exclusão **no nível da passagem**, não do
   documento: foi assim que rejeitou `17_fatos.md:377` (*"R_crivo = -0.034: ERRATA"*) na
   razão 3 da §5.5. Aplicada com o mesmo critério, a passagem de `REGISTRY.md:130` é errata,
   e cita `OP-105` no próprio texto;
2. **o consumidor é um claim em retratação pendente cujo número não regenera.** Se `C-081`
   consumiu o dado de `C-078` e o resultado desse consumo está sendo retratado, chamar isso
   de "o dado é usado a jusante, logo o defeito é de redação" é ler ao contrário: a única
   utilização documentada de `C-078` é a que a errata está desfazendo.

**Efeito, somado ao Achado 1.** `6 → 4`. Bem dentro do intervalo de sucesso.

**Menor conserto:** citar `REGISTRY.md:130` com o marcador de errata visível, e recontar
`C-078` sob a exclusão (c) tal como a §5.5 a aplicou. Se a decisão for que errata **conta**
como consumidor, então `17_fatos.md:377` e `revisao_completa.md:203` voltam a contar para
`C-043` — a regra tem de valer nos dois sentidos, e a entrega tem de escolher **um**.

### Achado 3 — `maior` — `C-050`, declarado "o caso mais limpo dos seis", é consumo **planejado**, não consumo existente

`ROADMAP.md:28` é o item `OP-028`, e eu li a linha inteira: origem *"doc planejamento
13/jul"*, e o texto é um plano com critério de sucesso no futuro — *"Consolidação, não frente
nova. Integra … **Sucesso:** resíduo sem tendência (§35) → modelo fechado, publicável"*. Não
há registro de execução na linha; itens vizinhos que **foram** despachados carregam nota de
status datada (`OP-024` carrega três), e `OP-028` não carrega nenhuma.

O título da tarefa pede consumidor **existente** (*"tem consumidor existente porem nao
escrito"*). A entrega chama esse caso de *"o mais limpo dos seis"* (§5.7) e o descreve como
*"o consumidor **existe**, está datado"* — mas o que está datado é o registro do plano, não
o consumo. K1-K3 e T1-T2, como pré-registrados, **não decidem** se um passo planejado conta:
a lacuna é da pré-registração, não invenção minha. Registro como `maior` e não `bloqueante`
porque é ambiguidade genuína do critério, e porque os Achados 1 e 2 já bastam.

**Menor conserto:** uma coluna a mais na tabela da §5 separando consumo **realizado** de
consumo **planejado**, e a contagem reportada nas duas leituras.

### Achado 4 — `menor` — o consumidor de `C-013` mora dentro do documento que produz o número

`resultados_m2_ec_2026-05-16.md:61` de fato prediz (*"θ_raw = 0.918, θ_linear = 0.894 → θ_log
previsto ≈ 0.5-0.6"*) e a predição virou o experimento de 17/mai. K2 passa. Mas a linha 45 do
**mesmo arquivo** é a tabela que reporta `0.894` como resultado próprio: produtor e
consumidor são o mesmo documento, escrito no mesmo ato. Isso não anula o caso — enfraquece a
moldura *"consumidor que a linha não nomeia"*, porque nada foi transcrito de um lugar para
outro. Não altera a contagem.

**Menor conserto:** uma frase na §5.1 dizendo que o consumo é interno ao documento produtor.

### Achado 5 — `menor` — a §0 declara sensibilidade a **uma** linha, e a contagem é sensível a pelo menos três

A §0 diz: *"A contagem é sensível a uma única linha … Rejeitá-la faz a contagem cair para 5"*.
Medido: `C-040` (Achado 1), `C-078` (Achado 2) e `C-050` (Achado 3) são contestáveis pelos
critérios da própria entrega, além de `C-043`. Declarar sensibilidade a 1 quando são 4
apresenta o resultado como mais robusto do que a §9 do próprio documento admite.

**Menor conserto:** substituir "uma única linha" pela lista das linhas contestáveis, com o
passo de cada uma.

## Explicação rival

**A rival mais barata, e ela não foi excluída:** o `6/8` não é propriedade do corpus — é
propriedade de **como um leitor aplicou K2 e as três exclusões**, e a aplicação foi
assimétrica na direção que confirma a hipótese pré-registrada da §2.

O que a sustenta, e é medição e não impressão:

- as exclusões (a) e (c) foram invocadas **contra** a única linha que a entrega isolou como
  frágil (§5.5, razões 2 e 3) e **não** foram invocadas contra `C-040` e `C-078`, que caem
  pelas mesmas duas regras (Achados 1 e 2);
- `C-040` e `C-043` compartilham literalmente a mesma passagem de suporte
  (`analise_claims_fronteiras.md:93`, confirmado por leitura) e receberam marcações opostas —
  ✅/✅ contra ⚠️/⚠️;
- a única parte da pré-registração auditável quanto à ordem é a tabela `CONSULTAS` do script,
  que fixa **K1** (os termos de busca). **K2, K3, T1 e T2 — que são o que decide o número —
  não têm carimbo temporal**, e a §1.3 declara isso com todas as letras. Uma regra sem
  carimbo, aplicada por quem já conhece a hipótese, é exatamente onde a assimetria entra sem
  má-fé;
- a §9 antecipa a rival: *"Dois executores podem partir 6/8 e 5/8 sobre o mesmo corpus"*.
  Eu sou o segundo leitor, e parti **4/8** — fora do intervalo que a entrega previu para a
  discordância, e do lado que inverte o veredito.

Para excluir a rival seria preciso mostrar que `C-040` e `C-078` passam por K2 sob a **mesma**
leitura das exclusões que reprovou `C-043` e `17_fatos.md:377`. A entrega não mostra, e eu
não consegui construir a leitura em que passem.

Uma segunda rival, que **eu descartei**: "a divergência é de gosto, não de método". Descartada
porque as regras são escritas, numeradas e citáveis na própria entrega, e o que eu apliquei
foram elas — não um critério meu.

## O que não caiu

Bastante, e nomeado:

- **o ground truth.** Rodei `node outbox/codigo/varredura.js`: 93 fontes com `sha256`, 93
  conferem, 0 divergem, 0 ausentes, 93 arquivos varridos. O instrumento se confere antes de
  produzir, e o número de arquivos varridos iguala o de fontes provadas;
- **as quatro medições que a §9 declara independentes de leitura** — e as quatro eu
  reproduzi por fora do script: `Ressonador` e `C-020` = 0 em cada um dos 6 arquivos textuais
  de F-03; **798** linhas e último byte `0a` no artigo de `C-050`; **0** `cite` da chave
  `BaciasCompostasCRT` contra 8 chaves citadas; **0** ocorrências de `0.894` no documento que
  se declara base de `C-013`;
- **os dois negativos (`C-020`, `C-045`) são medidos, não "não encontrados".** O controle de
  negativo falso da §4 (197 e 59 acertos com termos deliberadamente largos, incluindo tema) é
  o controle certo para o risco certo, e o de `C-020` é mais forte que o pedido: cobre a
  pasta de pesquisa inteira da própria fronteira, rascunho de artigo incluído;
- **`C-021`.** O consumidor é uso a jusante em sentido estrito — `LOG_DE_PESQUISA.md:291`
  usa o isomorfismo como **dicionário de tradução** de 7 teoremas, com dois reforços
  independentes (`:285`, `ISOMORFISMO_PRIMO_CLIQUE.md:396`). Não consegui derrubar;
- **`C-013`** sobrevive como consumidor, com a ressalva do Achado 4;
- **a pergunta 9 do papel passa.** Todas as afirmações de ausência da entrega são sobre o
  corpus **congelado**, foram medidas por busca mecânica sobre bytes com `sha256` conferido,
  e a §9 declara explicitamente o que ficou fora (237 arquivos de `ramsey_paley_clique/`, 17
  de `teoria_rh/`, 31 de `ponte_mat_cs/`) e que os negativos valem **dentro** do corpus. É a
  forma que passa;
- **a §6 (partição por classe de `RC-T-055`) é o achado mais informativo da entrega**, e
  sobrevive em forma — mas os números mudam com a recontagem: sob os Achados 1 e 2 a metade
  "por inferência" cai de 4/4 para 2/4 (`C-013`, `C-021`), e o contraste que a §6 afirma
  **desaparece**. Isso é consequência dos achados, não achado novo;
- **o gate de tautologia (§3 do papel) não se aplica**: não há fórmula fechada aqui.
  Registrado para que a ausência não seja lida como omissão;
- **a honestidade do desenho.** A §1.3, a §5.5 e a §9 declaram limites que a entrega não era
  obrigada a declarar, e foram elas que tornaram este parecer possível em uma rodada. O
  defeito medido aqui é de **aplicação assimétrica**, não de ocultação.

**Isto invalida tudo, em parte, ou nada?** **Em parte, e a parte é a conclusão.** As medições
mecânicas ficam de pé, inteiras, e valem por si — são elas que sustentam `OP-303` a `OP-308`.
O que não se sustenta como escrito é o número `6`, o disparo do critério de morte, e a
sentença *"o defeito predominante é de redação, não dado inerte"* da §10.

**E o que eu NÃO afirmo:** não afirmo que a contagem verdadeira seja `4/8`. Afirmo que
**pelo menos duas** das seis não sobrevivem às regras que a própria entrega escreveu, o que
basta para levar o total abaixo de 6 e inverter o veredito pré-registrado. Qual é o número
certo é do executor recontar — propor a tese substituta não é do crítico (§10 do papel).

## Oportunidades

Encaminhadas nesta mesma rodada, das propostas do executor (§12 do papel): `OP-303`
(799 × 798 em `C-050`), `OP-304` (documento base de `C-013` sem `0.894`), `OP-305` (F-03 com
0 ocorrências de `Ressonador`), `OP-306` (`bibitem` órfã), `OP-307` (outbox sem superfície
para carimbar pré-registro), `OP-308` (`C-045` hospedada em F-05 e produzida em F-04). Todas
com corpo preenchido e critério de morte.

`OP-307` é a que este parecer torna mais urgente: sem superfície auditável para carimbar
K2/K3/T1/T2 **antes** da leitura, a assimetria dos Achados 1 e 2 é indetectável por
construção — o crítico só a acha relendo os artefatos um a um, que é o que foi preciso aqui.

Duas oportunidades **novas**, nascidas deste parecer e não das propostas, ficam registradas
aqui e não abertas como `OP-NNN` para não inflar a fila com achado que o conserto da entrega
pode absorver:

1. as três exclusões (a)/(b)/(c) precisam de uma regra escrita sobre **nível de aplicação**
   (documento ou passagem). A entrega aplicou no nível da passagem para reprovar e no nível
   do documento para aprovar, e as duas leituras são defensáveis isoladamente;
2. o vocabulário de `--classe` de `oportunidades.js`
   (`divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto |
   passivo-cientifico | nao-classificada`) não é o que a `propostas.md` de `T-066` pré-escreveu
   nos comandos prontos (`registro`, `pesquisa`, `plataforma`), e a ferramenta recusou os seis
   comandos. A classe acabou escolhida por mim, que admiti — exatamente o que a nota de
   `OP-291` na `propostas.md` queria evitar.

## Menor conserto

Para este parecer deixar de ser bloqueante, **sem experimento novo e sem tocar em nenhum
byte do corpus** — tudo que decide já está congelado e citado:

1. **decidir uma regra e aplicá-la nas oito.** Ou as exclusões (a) e (c) valem no nível da
   passagem — e então `C-040` e `C-078` caem, como `C-043` caiu —, ou não valem — e então
   `17_fatos.md:377` volta a contar e `C-043` sobe. Qualquer das duas serve; a mistura, não;
2. **recontar** e reescrever §0, §5 (tabela), §6 e §10 com o total que sobreviver, dizendo se
   o critério de morte dispara ou não sob a regra escolhida;
3. **substituir** "sensível a uma única linha" (§0) pela lista das linhas contestáveis, com o
   passo nomeado de cada uma — o que a §5.5 já faz bem para `C-043`, feito para as demais;
4. **separar** consumo realizado de consumo planejado na §5 (Achado 3), reportando as duas
   contagens.

O Achado 4 é `menor` e não entra na condição de levantamento.
