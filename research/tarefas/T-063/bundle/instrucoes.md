---
id: bundle:bc5cff61-f6f3-480b-8129-3fd1331be691:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:bc5cff61-f6f3-480b-8129-3fd1331be691
---

# Instrucoes

Proposta pelo executor de `T-060`, confirmada por `agente-2`. Montagem por `agente-2` em
2026-08-18.

### 1. Objetivo unico e verificavel

Obter `mu_p(p^m)` por **contagem exaustiva de carries** sobre as primeiras `p^m` linhas do
Triangulo de Pascal — e nao pela forma fechada da Rota 20 — e decidir se

```
mu_p(p^m) - (m/2 - 1/2 - 1/(p-1))
```

coincide com `(p+1)/((p-1)(p^m+1))` dentro do limite de float, para `p` em `{2,3,5}` e `m` ate
onde a contagem couber.

Uma decisao por par `(p,m)` alcancado, mais a declaracao explicita da faixa alcancada.

### 2. Por que esta tarefa existe

`T-060` secao 8 mediu, e `RC-T-060` regenerou por medicao propria, que
`17_kummer_asymptotic_valuation.py` tem **uma** rotina alem de `main` (linhas 6 e 13 por
`grep -n '^def '`), e ela e a forma fechada da Rota 20. A lei de erro da Rota 21 linha 28 nao
aparece no arquivo, e nao ha contagem sobre o triangulo em lugar nenhum dele. A linha 63 do
documento diz "validados empiricamente"; `OP-160` registra o achado.

Esta tarefa produz a validacao que falta — ou mede que ela nao e produzivel na faixa
disponivel. As duas saidas sao resultado.

### 3. Ponteiros estruturais — leitura da montagem, NAO veredito

O que segue e o que a montagem viu ao conferir que as fontes abrem. **Nao e conclusao, nao e
criterio de aceitacao, e voce nao e obrigado a concordar nem a repetir.** Esta escrito porque
omitir leitura ja feita seria esconder trabalho, e porque `OP-082` (congelada no bundle)
registrou o defeito oposto: montagem que transforma a propria leitura em obrigacao do executor.

**3.1 — o irmao que ja conta.** `16_kummer_cumulative_valuation.py` (congelado) tem duas
rotinas: `sum_valuations_brute` (linha 6), que percorre `k` em `range(n+1)` e conta carries em
base `p`, e `get_cumulative_valuation_sum_expected` (linha 25), que e a forma fechada. As linhas
25 a 30 dele sao identicas caractere a caractere as linhas 6 a 11 de `17`.

**3.2 — a contagem que ja existe congelada, e ate onde ela vai.**
`kummer_cumulative_valuation.csv` (congelado) traz a coluna `Observed_Cumulative`, que e a soma
de valoracoes **contada**, com `Discrepancy` zero contra a forma fechada, nos limites que a Rota
20 secao 4 publica: `p=2` ate `m=9`, `p=3` ate `m=6`, `p=5` ate `m=5`. Como
`mu_p(p^m) = 2*T_p(p^m)/(p^m*(p^m+1))`, a media contada e uma transformacao de uma linha daquela
coluna.

Isso **nao** dispensa voce de contar: `OP-153` registra que nenhum bundle diz de qual versao do
produtor o numero saiu, e o proprio `T-060` mediu tres CSV deste mesmo conjunto com linhas de
discrepancia nao nula. O CSV serve de **corroboracao de proveniencia independente** contra a sua
contagem, nao de substituto dela.

**3.3 — a faixa que `17` publica nao e a faixa que a contagem alcanca.**
`17_kummer_asymptotic_valuation.py` linha 32 declara `max_m = {2: 15, 3: 10, 5: 8}`; ela pode
declarar isso porque avalia uma forma fechada. Uma contagem que enumera `(n,k)` custa da ordem de
`p^(2m)/2` avaliacoes de carry. A montagem faz a conta e deixa os numeros aqui para voce
orcamentar, sem decidir por voce onde parar:

| `(p,m)` | linhas `p^m` | pares `(n,k)` aprox. |
|---|---:|---:|
| `p=2, m=9` (faixa da Rota 20) | 512 | 1,3e5 |
| `p=2, m=13` | 8 192 | 3,4e7 |
| `p=2, m=15` (faixa de `17`) | 32 768 | 5,4e8 |
| `p=3, m=6` (faixa da Rota 20) | 729 | 2,7e5 |
| `p=3, m=8` | 6 561 | 2,2e7 |
| `p=3, m=10` (faixa de `17`) | 59 049 | 1,7e9 |
| `p=5, m=5` (faixa da Rota 20) | 3 125 | 4,9e6 |
| `p=5, m=6` | 15 625 | 1,2e8 |
| `p=5, m=8` (faixa de `17`) | 390 625 | 7,6e10 |

**3.4 — a rival estrutural ja registrada contra esta linha.** `RC-T-060` Achado 1 (`maior`,
`aberta`, congelado no bundle) diz que a Rota 21 e a unica Rota **derivada** do conjunto: sua
secao 1 define `mu` como o teorema da Rota 20 dividido por uma contagem, e sua secao 3 obtem
`epsilon` por isolamento algebrico daquilo — logo *"qualquer script dela, salvo recontar carries
do zero, sera tautologico por construcao"*. Recontar carries do zero e exatamente o que esta
tarefa manda fazer. Uma consequencia que a montagem le, e que voce pode contestar: se a contagem
bate, o que ficou testado empiricamente e a forma fechada `T_p(p^m)` da **Rota 20**, e `epsilon`
segue por algebra. Decidir o que a sua medicao sustenta e seu, nao meu.

### 4. Escopo — o que esta autorizado, e uma fronteira que voce tem de declarar

- **rodar codigo esta autorizado nesta tarefa** (ao contrario de `T-060`). Escreva o contador em
  `outbox/contagem-carries.py` e as medicoes em `outbox/contagem-carries.csv`;
- ler as fontes congeladas em `bundle/arquivos/` e citar delas **verbatim**, com caminho e linha;
- escrever `outbox/resultado.md` e, se houver o que propor, `outbox/propostas.md`.

**A fronteira do metodo, e ela e escopo desta montagem, nao veredito:** "contagem exaustiva"
aqui significa **enumerar os pares `(n,k)`** com `n < p^m` e contar carries de `k + (n-k)` em
base `p`. Uma implementacao vetorizada que ainda enumera continua sendo contagem. Uma recorrencia
sobre digitos que substitui a enumeracao **nao** e contagem exaustiva para efeito desta tarefa:
se voce a usar, ela entra como **metodo secundario**, declarado como tal, com a concordancia dela
contra a faixa enumerada. Isto existe para que o resultado nao caia na mesma tautologia que
`RC-T-060` Achado 1 nomeia.

### 5. Modelo nulo — exigido pelo papel do montador, secao 4

O criterio de morte tem dois bracos, e o segundo e um problema de separacao de modelos: a faixa
de `m` alcancada pode ser pequena demais para distinguir `O(p^-m)` de outro decaimento. Por isso
o bundle **exige** que, nos mesmos pontos `(p,m)` medidos, voce avalie tambem **ao menos um**
modelo de decaimento alternativo — por exemplo `c*q^(-m)` com `q != p`, `c/m^a`, ou `c*p^(-2m)` —
e reporte quais deles a faixa alcancada **exclui** e quais ela **nao** exclui.

Sem isso, "match" em uma faixa curta pode ser reproduzido por mais de uma familia, e o resultado
se perde na revisao. Nota da montagem, que voce pode contestar: `epsilon` da linha 28 e uma
identidade **exata**, nao um ajuste assintotico — o teste de igualdade ponto a ponto e o teste
forte, e a separacao de classe de decaimento e o teste fraco e limitado pela faixa. Os dois sao
pedidos; qual deles sustenta o que e seu.

### 6. Metodo — uma armadilha ja medida neste projeto

**Nao decida por lista de grafias.** `OP-147` (congelada no bundle) mediu 40% de perda: uma
varredura sobre o unico arquivo que o padrao cobria achou 3 de 5 ocorrencias, porque a grafia
entre cifroes e a grafia com virgula decimal nao casavam o padrao. `OP-074` e `OP-093` sao a
mesma familia. As fontes-alvo sao pequenas — a maior tem 199 linhas: **leia-as inteiras.** Se
usar `grep`, publique o padrao junto com o resultado.

Sobre float: a comparacao pede "dentro do limite de float". Declare a tolerancia que voce usou e
por que. `mu` contada e uma razao de inteiros exatos, entao a comparacao pode ser feita em
racionais exatos alem de em float — se voce fizer as duas, diga as duas.

### 7. Portao de precedencia — o que a montagem olhou

Esta tarefa **nao afirma novidade**: ela produz validacao ausente de claim ja registrado.
O portao foi corrido assim mesmo e o resultado esta aqui para nao ser refeito:

- as Rotas 20 e 21 sao itens do claim `C-093` (`REGISTRY.md` linha 208), estado **sub-R3**
  (amarelo). A linha nomeia `16_kummer_cumulative_valuation.py` como o script do claim, e a
  auditoria `P-012` registrada ali diz que os itens 1 e 2 sao **Teorema de Kummer (1852)** e os
  3 e 4 sao **Legendre** — conhecidos. Claim amarelo nao e claim confirmado nem retratado:
  **nada aqui promove nem rebaixa `C-093`**;
- `RETRACTIONS.md` foi lido **integralmente** (2.593 B, 13 retratacoes), e nao varrido por termo,
  justamente por `OP-074` e `OP-093`. **Nenhuma das 13 toca carries ou valoracoes de Kummer no
  Pascal.** `R-13` e relevante como **metodo** e nao como precedente: e o caso em que 5 predicoes
  cegas com erro zero nao pegaram erro semantico. Aviso de `OP-137`: as duas copias do ledger
  divergem em texto em 8 das 13; para esta tarefa o negativo vale nas duas.

### 8. Proibido

- **promover claim.** A barra e do `revisor-integrador`, nao sua;
- **escrever em `legacy/`** (a arvore legada; ate 2026-08-18 chamava-se `obsidian/`) em qualquer
  hipotese. O conserto textual da Rota 21 ja esta escopado em `OP-160` como ato do dono;
- ler o repositorio fora do bundle, ou escrever fora da `outbox/`;
- apresentar faixa parcial como faixa completa, ou declarar "match" sem dizer ate onde a
  contagem chegou.

### 9. Criterios de aceitacao

1. `outbox/contagem-carries.py` existe, conta carries por enumeracao de `(n,k)` conforme a
   secao 4, e nao importa nem reimplementa a forma fechada da Rota 20 no lado **medido**;
2. `outbox/contagem-carries.csv` traz, por par `(p,m)` alcancado: `mu` contada, o termo linear
   `m/2 - 1/2 - 1/(p-1)`, o erro observado, o valor de `(p+1)/((p-1)(p^m+1))` e a diferenca
   entre os dois ultimos;
3. `outbox/resultado.md` declara **a faixa alcancada por primo** e o **motivo** do teto (tempo,
   memoria, ou decisao), e nao apresenta faixa parcial como completa;
4. o modelo nulo da secao 5 foi avaliado nos mesmos pontos, com a lista do que a faixa exclui e
   do que ela **nao** exclui;
5. uma secao final **"o que eu nao medi"**, explicita;
6. o metodo de busca usado em cada arquivo esta declarado (leitura integral, `grep` com padrao
   publicado, ou os dois);
7. se o criterio de morte disparar — divergencia em algum `(p,m)` alcancavel, ou faixa curta
   demais para separar decaimentos — o resultado e **a faixa e o que ela nao separa**, nao um
   match declarado. Isso e entrega valida, nao falha de execucao.

Nenhum criterio exige concordar com a secao 3 ou com a secao 7 desta instrucao.

### 10. Limites conhecidos desta montagem

- os graficos `outputs/plots/*.png` que as Rotas 20 e 21 citam **nao** estao no bundle: sao
  binarios e `montar-contexto.js` recusa nao-UTF-8. O que cada um plota esta legivel nas chamadas
  `plt.savefig` dos proprios scripts congelados;
- `bundle/papel.md` e um ponteiro de poucas centenas de bytes que so nomeia o papel: e assim que
  `montar-contexto.js` o gera hoje (`OP-143`). **O papel `agente-cientifico` integral esta em
  `bundle/arquivos/research/governanca/papeis/agente-cientifico.md`.** Leia esse;
- a arvore legada foi renomeada de `obsidian/` para `legacy/` em 2026-08-18 (commit `425706c`,
  rename puro de 3.695 arquivos, `OP-170`). Os caminhos congelados neste bundle usam `legacy/`;
  bundles anteriores e registro historico datado usam `obsidian/` e **nao** foram reescritos
  (`AGENTS.md` 2.4). `montar-contexto.js` aceita os dois prefixos — a montagem conferiu isso
  rodando `build`, nao lendo o codigo;
- `research/migracao/propriedade.md` **nao** entrou neste bundle: e ledger de migracao e nao tem
  relacao com esta medicao. Mantido fora por irrelevancia, **nao por teto** — o bundle fechou
  muito abaixo do limite. `OP-103` segue viva;
- a montagem **nao** conferiu a corretude matematica dos teoremas das Rotas 20 e 21, **nao** rodou
  nenhum dos scripts congelados, e **nao** conferiu se os quatro casos publicados na Rota 21
  linhas 69 a 73 batem com o CSV — `OP-160` afirma que batem, e isso e leitura de `OP-160`, nao
  medicao desta montagem.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
