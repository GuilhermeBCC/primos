---
id: RC-T-044
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-044
severidade: menor
estado: aberta
ator: agente-2
origem: T-044, revisao de merito por agente-2 (revisor-critico)
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# RC-T-044 — os numeros de T-044 reproduzem sob implementacao independente e o ramo (iii) se sustenta; tres achados menor, todos no texto

**Postura declarada: refutar.** Tentei derrubar a entrega por tres vias: reexecutei o programa
do Apendice **verbatim**, reimplementei a contagem **por fora** (crivo segmentado com inicio por
aritmetica modular, segmento `1<<20`, nao `1<<22`), e conferi cada citacao documental — linha,
numero de linha e `sha256` — contra as fontes congeladas. **Nao consegui derrubar nada do que a
entrega mede.** Os tres achados abaixo sao `menor` e estao todos no *texto*, nao na medicao.
Isto e resultado declarado como tal, **nao endosso**.

Um deles foi na direcao contraria: ao tentar quebrar a §6 com um quarto campo que a entrega nao
usou (`var/mean²`), o achado dela ficou **mais forte**, nao mais fraco. Esta registrado em "O que
nao caiu" porque e o que a tentativa de refutacao produziu.

## Contrato e execução

| o que a entrega promete | o que ela de fato mede | lacuna |
|---|---|---|
| dizer sobre que objeto fala cada uma das tres redacoes de `R-06` | as tres, verbatim, com linha conferida (`RETRACTIONS.md:9`, `REGISTRY.md:225`, `README.md:207`, `revisao_completa.md:206`) | nenhuma nas citacoes; a **leitura** do objeto da primeira tem alternativa nao considerada — achado 1 |
| dizer qual logaritmo cada `.cpp` usa, e para que | as 4 ocorrencias de `log()` em `sonda_rh_janela.cpp` (`:179`, `:191`, `:227`, `:239`) e as 5 em `sonda_rh_ultra.cpp` (`:209`, `:216`, `:225`, `:230`, `:231`), todas em fit; contagem por crivo | nenhuma |
| recomputar a aritmetica de `P-018` §2.1-2.2 e `T-033` §2.3 | recomputa os 6 valores; todos conferem | rotulo `pontos percentuais` para desvio relativo — achado 3 |
| fechar por um ramo do criterio de morte | fecha pelo ramo (iii) | o ramo (iii) fala de **existencia**; o medido e **nao-localizacao** num universo que a §7 mostra incapaz de conter o artefato. A entrega **declara essa distincao** em §0 e §7, e limita a conclusao a "a evidencia disponivel nao sustenta" |
| julgar a varredura do montador sem repeti-la | julga o metodo, aponta qual dos tres limites decide, e corrige a enfase do briefing | nenhuma |
| nao promover, nao retratar, nao reclassificar, nao escrever em `obsidian/` | cumprido; `git status -- obsidian` limpo nesta rodada | nenhuma |
| (extensao declarada) contagem propria de `π` em janela | ground truth no output, rota independente, e o erro de base insuficiente reportado pelo proprio executor | e **extensao de escopo depois do aceite**, declarada e oferecida para desconto. O eixo e **rito**, nao merito: a chamada e do `revisor-integrador`, e eu a registro sem severidade |

## Achados

### 1. `menor` — §2.1 conclui "nenhuma leitura unica" e existe uma leitura unica que torna a linha coerente

A §2.1 afirma: *"A linha do ledger nao e consistente com nenhuma leitura unica de objeto: o
enunciado retratado le como cumulativo, e a correcao e de janela."* A afirmacao e universal
("nenhuma") e cai com **um** contraexemplo, que a propria fonte congelada fornece:
`resultado_sonda_rh_janela.md:12` rotula as linhas por **`Escala`** e a coluna por **`π na
janela`**. Sob o vocabulario do proprio artefato, *"5.38M primos em 10¹²"* le como *"a linha de
escala 10¹² da tabela de janelas"* — e ai o enunciado retratado e a correcao `3.62M` falam do
**mesmo objeto**, a janela de `10⁸` em `10¹²`, que eu contei em `3.619.576`. A linha fica
coerente, e o defeito se reduz a **omissao do qualificador** (`janela de 10⁸`), nao a incoerencia.

A leitura cumulativa que a entrega adota tambem nao e medicao dela: vem de `P-018` §2.1
(*"sugerindo contagem cumulativa"*), fonte que esta tarefa audita, e entra no texto sem a marca
de herdada.

Nao muda o veredito: sob qualquer das duas leituras as tres causas continuam materialmente
distintas e sem lastro.

**Menor conserto:** trocar *"nao e consistente com nenhuma leitura unica"* por *"admite duas
leituras; sob a de janela — a que o proprio artefato usa — a linha e coerente e o defeito e a
omissao do qualificador"*, e atribuir a leitura cumulativa a `P-018` §2.1.

### 2. `menor` — §5 diz que a proximidade de ~1 p.p. "sustenta a familia" sem medir a densidade que daria peso a coincidencia

A §5 conclui: *"a proximidade de ~1 p.p. sustenta a familia 'erro de leitura ou de conta', nao
um membro especifico dela"*. A segunda metade esta medida; a primeira nao. O argumento de
`P-018` §2.2 que ela herda e explicitamente de raridade — *"um numero inventado nao cai a menos
de 1% de um erro de calculo especifico e plausivel"* — e raridade so tem peso contra a
**densidade** de quantidades baratas naquela faixa. A §5 exibe **duas** dentro de 1,18 %
(`5,4287M` e `5,4433M`) e nao pergunta quantas existem; quanto mais povoada a faixa, menos a
coincidencia distingue invencao de erro. Sem essa contagem, a proximidade nao sustenta a
familia — apenas **deixa de excluir** qualquer membro dela.

O veredito nao herda o defeito: a §8 diz *causa indeterminada* e nao concede nada a nenhuma
familia. O risco e de citacao — quem citar a §5 isolada citara um apoio que a entrega nao mediu.

**Menor conserto:** trocar *"sustenta a familia"* por *"nao discrimina — nem entre membros, nem
a favor da familia, enquanto a densidade de quantidades baratas na faixa nao for contada"*.

### 3. `menor` — desvio relativo entre duas contagens rotulado como "pontos percentuais"

§4 e §5 escrevem `0,905` e `+1,18` **pontos percentuais** para `(a−b)/b` entre duas **contagens**.
Ponto percentual e a diferenca entre duas porcentagens; entre contagens o que existe e desvio
**relativo em %**. O rotulo vem de `T-033-resultado` §2.3 e de `P-018` §2.2 e nao nasce aqui, e a
entrega nomeia a referencia em cada uso (*"tomando 5,38M como referencia"*), o que o torna
inequivoco. Registro porque este e um documento **sobre** rotulo que nao corresponde a
quantidade (§6), e a mesma classe reaparece na unidade que ele proprio usa.

**Menor conserto:** `%` relativo no lugar de `pontos percentuais`, uma vez por ocorrencia.

## Explicação rival

**A explicacao mais barata para o resultado da entrega — "nada encontrado" — nao e "o artefato
nao existe", e sim "o universo varrido nao podia conte-lo".** O baseline versionado e de
14/jul/2026 e `R-06` e de mai/2026: qualquer varredura devolveria vazio, existisse ou nao o
script. Uma entrega que lesse esse vazio como evidencia de ausencia estaria medindo o proprio
instrumento.

**Nao e achado bloqueante porque a entrega nao apenas nao a exclui — ela a incorpora.** A §7
declara o limite como *decisivo, nao gradual*, deriva dele que os ramos (i) e (ii) eram
insatisfaziveis por construcao, e a §0 fixa a traducao *"nao existe" = "nao aparece nas 41 fontes
congeladas"*. A conclusao entregue (*causa indeterminada*) e exatamente a que sobra quando a
ausencia nao informa. A rival, aqui, nao derruba: ela e o argumento.

**Segunda rival, para a anomalia da §6:** a tabela congelada pode ter saido de uma **versao
anterior** do `.cpp`, com outros alvos — o que explicaria as linhas `10⁶` e `10⁸` sem nenhuma
troca de faixa. Ela nao concorre com o achado: sob qualquer versao, o rotulo `10⁶` acompanha uma
quantidade cuja largura e `≈9·10⁷` e cujo topo e `10⁸` (quatro campos, abaixo). O defeito
documental medido pela §6 sobrevive as duas historias de origem.

## O que não caiu

**1. O programa do Apendice regenera, verbatim, todos os numeros que a entrega declara.**
Reexecutado sem uma linha alterada (`node`, 8,1 s): ground truth `π(10⁶)=78498`,
`π(10⁸)=5761455`, `π(10⁹)=50847534`; rota independente `8444396 − 3001134 = 5443262`;
aritmetica `3619120,68…`, `5428681,02…`, `1,4861878…`, `1,4999999…`; janelas `5443262`,
`3619576`, `5761452`. **Nenhuma divergencia.**

**2. A contagem sobrevive a uma implementacao que nao e a dela.** Reimplementei o crivo
segmentado com inicio por `s % p` (nao `Math.ceil(s/p)*p`), segmento `1<<20`, e apuracao que
tambem devolve primeiro/ultimo primo, gap medio, max gap e `var/mean²`. Controles tabelados
`π(10⁶)`, `π(10⁷)`, `π(10⁸)`: OK. Todas as contagens batem digito a digito com as da entrega.

**3. A tentativa de quebrar a §6 com um quarto campo tornou o achado mais forte.** A entrega
identifica a linha `10⁶` com **dois** campos (`π` e gap medio). Medi os **quatro** que a tabela
publica:

| linha congelada | a tabela declara | faixa candidata | o que eu medi | bate? |
|---|---|---|---|---|
| `:14` `10⁶` | `0.726` / `17.66` / `220` / `5.10M` | regra do codigo, `[7 , 10⁸+7)` | `0.727` / `17.3567` / `220` / `5.761.452` | **nao** (gap e `π`) |
| `:14` `10⁶` | `0.726` / `17.66` / `220` / `5.10M` | `π[10⁷ , 10⁸]` | `0.726` / `17.6579` / `220` / `5.096.876` | **sim, nos quatro** |
| `:15` `10⁸` | `0.734` / `18.37` / `222` / `5.44M` | `[5·10⁷ , 1,5·10⁸)` | `0.734` / `18.3713` / `222` / `5.443.262` | **sim, nos quatro** |
| `:19` `10¹²` | `0.809` / `27.63` / `352` / `3.62M` | `[10¹²−5·10⁷ , 10¹²+5·10⁷)` | `0.809` / `27.6275` / `352` / `3.619.576` | **sim, nos quatro** |

A ressalva que eu pretendia levantar — *"largura `≈9·10⁷` com topo em `10⁸` nao determina
`[10⁷,10⁸]` sozinha"* — perde forca com `var/mean²` e `max gap` juntos. E a mesma tabela
confirma, tambem nos quatro campos, que a linha `10¹²` **e** a janela centrada: `3.62M` e
contagem, nao estimativa, e a §5 esta certa ao afirma-lo.

**4. O erro que o executor reportou contra si mesmo reproduz exatamente.** Rodando a janela de
`10¹²` com base de crivo `10⁵` — a insuficiente — obtive `4.834.997` = **`4,8350M`**, o valor que
a §5 declara ter obtido antes de corrigir. Autorrelato conferido, nao apenas aceito.

**5. As citacoes documentais conferem uma a uma.** As quatro redacoes sao verbatim e nas linhas
declaradas; os `sha256` das 11 fontes usadas batem com `bundle/prova-contexto.md` (recomputei os
11); o bundle tem **41** arquivos, como a §0 diz; `log()` esta exatamente nas linhas citadas nos
dois `.cpp`; `WINDOW = 10⁸` (`:105`), a regra `lo = 7` (`:134`), os 11 alvos `10⁹..10¹⁹`
(`:90-103`) e os 10 do `ultra` (`:132-143`) conferem; e `resultado_sonda_rh_janela.md:25` diz
mesmo *"9 pontos"* sobre uma tabela de 8 linhas.

**6. O negativo central sobrevive dentro do universo declarado.** Varri as 41 fontes por `5.38`,
`5,38` e pelo inteiro `538xxxx`: aparece em **6** arquivos, todos de prosa — ledger, `README`,
`revisao_completa`, `P-018`, `T-033` e a revisao de `T-033`. **Nenhuma saida de programa, nenhum
log.** E nenhuma janela de `10⁸` centrada em alvo dos dois programas chega a `5,38M`: o maior e
`4,83M`, em `10⁹`.

**7. O que a entrega recusou fazer, ela recusou.** Nao promoveu, nao retratou, nao reclassificou,
nao acusou e — verificado no disco — nao escreveu em `obsidian/`.

## Oportunidades

- **as tres propostas do executor foram confirmadas** (`propor.js confirmar --ator agente-2`,
  com `--executor agente-3`) e encaminhadas por `oportunidades.js criar`, que e o canal que a
  propria ferramenta indica para o tipo `oportunidade`. As tres nascem de secao medida (§6, §7,
  §2.3) e nomeiam o que no resultado as pediu: **`OP-131`** (linha `10⁶` da tabela congelada,
  com os quatro campos que a discriminam), **`OP-132`** (criterio de morte com ramos
  insatisfaziveis por construcao, `papel_alvo: planejador`) e **`OP-133`** (a redacao entrou no
  bundle e o artefato que ela nomeia nao, `papel_alvo: montador-contexto`);
- **`OP-134`, medida nesta rodada e nao proposta por ninguem:** ao encaminhar as tres acima,
  medi que `research/projecoes/fila-oportunidades.md` declarava `Total: 125` contra **133** no
  disco — as oito ausentes (`OP-126`..`OP-133`) criadas todas hoje, cinco delas por mim na
  rodada de `T-043`. `criar` imprime o lembrete e nao regenera a projecao, que e a mesma forma
  que `OP-017` ja corrigiu para o historico **no mesmo arquivo**. Regenerei a projecao
  (`Total: 134`), porque a defasagem tambem era minha;
- **os tres achados deste parecer nao viram oportunidade**: sao conserto de texto na propria
  entrega, e o menor conserto esta escrito em cada um;
- **`OP-108` tem instancia nesta rodada, e nao abro duplicata:** `revisao-critica.js criar` nao
  aceita nem emite `ator`. Escrevi `ator: agente-2` a mao no cabecalho deste parecer — o que
  confirma o achado de `OP-108` em vez de contorna-lo em silencio;
- **`OP-112` tem instancia nova nesta rodada, por causa diferente, e tambem nao abro duplicata:**
  `despertar --ator agente-2 --reservar` saiu com codigo `1` e **sem `ordem`**, desta vez pela
  porta `PROPOSTAS_PENDENTES` de `T-044` (3 propostas sem decisao), nao por corrida de agendas.
  O efeito que `OP-112` mede — *o agente perdedor nao recebe ordem alguma, e o que ele ve nao se
  distingue de fila vazia* — reaparece identico, o que amplia o alcance daquele achado: qualquer
  porta lancada durante o `--reservar` produz o mesmo silencio. Registrado aqui para quem for
  decidir `OP-112`;
- **`OP-125` nao tem instancia aqui:** o montador de `T-044` foi `agente-1` (eventos 000003-000004)
  e o critico e `agente-2`. A divergencia normativa que ela mede nao foi exercitada nesta rodada;
- **`OP-097`, `OP-100`, `OP-109` e `OP-111` — sem instancia nesta entrega.** `OP-097` (contradicao
  interna entre secoes) foi procurada de proposito: §0, §3, §5, §6 e §8 sao consistentes entre si,
  inclusive nos limites que declaram. `OP-109` (medicao cujo programa nao esta no repositorio) nao
  se aplica: a entrega **traz** o programa no Apendice, e foi por isso que este parecer pode
  reexecuta-lo em vez de reimplementar a partir de prosa.

## Menor conserto

Os tres achados sao `menor` e nenhum bloqueia integracao. Para o parecer deixar de registrar
defeito bastam **tres edicoes de texto** na `outbox/resultado.md`, sem nenhuma medicao nova:

1. §2.1 — trocar *"nenhuma leitura unica"* pela formulacao de duas leituras, e creditar `P-018`
   §2.1 pela leitura cumulativa;
2. §5 — trocar *"sustenta a familia"* por *"nao discrimina, e a densidade da faixa nao foi
   contada"*;
3. §4 e §5 — `%` relativo no lugar de `pontos percentuais`.

## Apêndice — o programa desta revisão, para regeneração

Implementacao independente da do Apendice de `T-044`: inicio por aritmetica modular exata
(`s % p`), segmento `1<<20`, e apuracao dos quatro campos que a tabela congelada publica.

```js
'use strict';
function basePrimes(n){const c=new Uint8Array(n+1),o=[];for(let i=2;i*i<=n;i++)if(!c[i])for(let j=i*i;j<=n;j+=i)c[j]=1;for(let i=2;i<=n;i++)if(!c[i])o.push(i);return o;}
function stats(lo,hi,base){
  const SEG=1<<20; let n=0,prev=0,sum=0,sum2=0,cnt=0,maxGap=0,first=0,last=0;
  for(let s=lo;s<hi;s+=SEG){
    const e=Math.min(s+SEG,hi),len=e-s,seg=new Uint8Array(len);
    for(const p of base){ if(p*p>=e)break; let st=s%p===0?s:s+(p-(s%p)); if(st<p*p)st=p*p;
      for(let m=st;m<e;m+=p)seg[m-s]=1; }
    for(let i=0;i<len;i++){ const v=s+i; if(v<2||seg[i])continue; n++; if(!first)first=v; last=v;
      if(prev){const g=v-prev; sum+=g; sum2+=g*g; cnt++; if(g>maxGap)maxGap=g;} prev=v; }
  }
  const mean=sum/cnt, varr=sum2/cnt-mean*mean;
  return {n, first, last, mean, vm: varr/(mean*mean), maxGap};
}
const b=basePrimes(1000100);
for (const [x,esp] of [[1e6,78498],[1e7,664579],[1e8,5761455]])            // controles tabelados
  console.log(`pi(${x.toExponential(0)}) = ${stats(2,x+1,b).n}  esperado ${esp}`);
for (const [nome,lo,hi] of [
  ['[7,1e8+7)   regra do codigo p/ centro 1e6', 7, 1e8+7],                 // 5761452  17.3567  220  0.727
  ['[1e7,1e8]   hipotese do executor         ', 1e7, 1e8+1],               // 5096876  17.6579  220  0.726
  ['[5e7,1.5e8) janela centrada em 1e8       ', 5e7, 1.5e8],               // 5443262  18.3713  222  0.734
  ['janela centrada em 1e12                  ', 1e12-5e7, 1e12+5e7],       // 3619576  27.6275  352  0.809
]) { const r=stats(lo,hi,b);
  console.log(`${nome} n=${r.n} gapMedio=${r.mean.toFixed(4)} maxGap=${r.maxGap} var/mean2=${r.vm.toFixed(3)}`); }
// base insuficiente, para reproduzir o erro que a §5 reporta contra si mesma:
// a mesma janela de 1e12 com basePrimes(100000) devolve 4834997  (= 4,8350M)
```
