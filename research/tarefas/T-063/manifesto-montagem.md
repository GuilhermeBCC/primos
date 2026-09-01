---
id: montagem:T-063:d95de4df-85c2-4a7d-8b55-ce83b1d595fd
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-18
atualizado_em: 2026-08-18
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-063
papel: agente-cientifico
tarefa_sha256: b8616d86ce9d0f5051ba5e32a69e098da590def7d75ed2605cef6075c104eae3
outbox: [resultado.md, contagem-carries.py, contagem-carries.csv]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-063

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 4f9f9dfd6a6da2c085c98371cd6ff4dcaabbe09b7d75030c6ec4df9cc62eaf49 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-ROTA-21-ESCALA-ASINTOTICA | legacy/labs_archive/relacao_primo_quadrado_avancado/21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md | a47dc92d2317ce8ce3ea3a5d1ea09b1465d7f5740afc3d3007ab8e9965fea749 | ALVO: o documento. Linha 26 e o termo linear, linha 28 e a lei de erro que esta tarefa tem de medir, linha 63 e a afirmacao de validacao empirica |
| LEG-EXP-17-KUMMER-ASYMPTOTIC-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py | 3ffa442a03b92358495ed06f04ade87d2f4ee7e6e2da03e7c26901aad1831a4f | ALVO: o script que a Rota 21 nomeia. Uma rotina alem de main (linhas 6 e 13); a lei de erro da linha 28 nao aparece nele. Linha 32 declara max_m |
| LEG-OUT-CSV-KUMMER-ASYMPTOTIC-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_asymptotic_valuation.csv | 85d48b90e5f53b0b18c542afe6e9e95aa750264944f068fe013108c593e41fa5 | proveniencia (OP-151, OP-153): a saida do script 17, contra a qual as linhas 69 a 73 da Rota 21 podem ser conferidas. Cabecalho sem coluna de discrepancia |
| LEG-ROTA-20-VALORACAO-ACUMULADA | legacy/labs_archive/relacao_primo_quadrado_avancado/20_Rota_Teorema_Valoracao_Acumulada_Kummer.md | d5fa7cc47d12a1a02f4168fb5a8458ff6ffdf05a06b67a6e33938ea1891da0ed | a forma fechada T_p(p^m) que a Rota 21 divide para obter mu, e a que esta tarefa NAO pode usar do lado medido. Secao 4 publica os limites da contagem ja feita |
| LEG-EXP-16-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py | 65574255062677798446531f2b30747fa6a0bfc7eafe2ce340feb041866e6481 | a referencia de contagem: sum_valuations_brute na linha 6 enumera (n,k) e conta carries em base p. Linha 51 declara a faixa que a contagem alcancou |
| LEG-OUT-CSV-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_cumulative_valuation.csv | 256c17cac9be1bc59b910b6c4f976382e19e63d809537daafeee458b2dc0c3a8 | proveniencia (OP-151, OP-153): a coluna Observed_Cumulative e a soma CONTADA, com Discrepancy zero em p=2 ate m=9, p=3 ate m=6, p=5 ate m=5. Corroboracao independente, nao substituto da contagem |
| RES-T-060 | research/tarefas/T-060/outbox/resultado.md | 317922a18b47a9d8e15f8967fead412b1a624a33e95d569a643b515c07175217 | a origem desta tarefa: a secao 8 e a medicao de que o script 17 nao conta e nao contem a lei de erro |
| RC-T-060 | research/tarefas/T-060/outbox/revisao-critica.md | e917eb751d2544f5e1c159fe8731b4f0aa391628c055222e88b8b6db04c558b8 | o parecer integral sobre T-060: a barra que este resultado vai enfrentar, com a tabela de verificacoes e os comandos |
| OP-160 | research/oportunidades/OP-160-rota-21-declara-validacao-empirica-num-script-que-nao-mede-n.md | b7070b101e9f05a6e0dfdcfb73c8195fab98aefeca787af7adc6957c8498d33f | o achado que esta tarefa responde, com os padroes de grep publicados e o que ele explicitamente NAO afirma |
| OP-149 | research/oportunidades/OP-149-manifesto-de-t-054-secao-8-nomeia-o-cross-check-legendre-x-c.md | dbef340552a5615f32ac7614d0981ce9dae3b17a2b9d112c5faa75edafd43f3f | citada na secao 5: cross-check declarado como modelo nulo que era a mesma identidade computada duas vezes |
| OP-147 | research/oportunidades/OP-147-varredura-por-lista-de-grafias-perdeu-2-de-5-ocorrencias-de-.md | addd2a7e0c730943c3984bc67597d9eec507d4e4952ed2a735b8a48b6dc3ac89 | citada na secao 6: 40% de perda medida numa varredura por lista de grafias |
| OP-082 | research/oportunidades/OP-082-montagem-declara-verdade-conferida-o-zero-de-declaracoes-de-.md | f955f7e5258e338d9f22ea1c6af6a76ba58486490af50d9e232b6c9de388f9a1 | citada na secao 3: montagem que transforma a propria leitura em obrigacao do executor |

## Exclusoes

| caminho | motivo |
|---|---|
| legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/plots/ | graficos PNG que as Rotas 20 e 21 citam: binarios, montar-contexto.js recusa nao-UTF-8 (INVALID_TEXT). O que cada um plota esta legivel nas chamadas plt.savefig dos scripts congelados |
| legacy/labs_archive/relacao_primo_quadrado_avancado/images/ | copias dos mesmos PNG que os scripts 16 e 17 escrevem em images/; mesmo motivo dos plots |
| legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py a 15_kummer_valuation_sum.py | scripts das Rotas 16 a 19: fora do alvo. Esta tarefa mede a Rota 21 e usa a Rota 20 como forma fechada e como referencia de contagem. Ja medidos em T-060 |
| legacy/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex | o Artigo 2 cobre a Rota 22 e a valoracao central, nao a lei de escala da Rota 21 |
| legacy/labs_archive/relacao_primo_quadrado_avancado/00_Hub_Pesquisa.md | indice do lab; nao acrescenta nada sobre a lei de erro da Rota 21 |
| research/migracao/propriedade.md | ledger de migracao, sem relacao com esta medicao. Mantido fora por irrelevancia, NAO por teto - o bundle fechou muito abaixo do limite. OP-103 segue viva. **Nota de clarificacao anexada em 2026-08-31 (`OP-175`, AGENTS.md 2.4 — registro historico datado, nao reescrito):** esta linha estava ERRADA. O arquivo tambem aparece na tabela `## Arquivos` (chegou por fechamento automatico de Wikilink de `research/migracao/MAPEAMENTO-LEGADO.md`, como o `montar-contexto.js` sempre fez) e por isso **entrou no bundle** — `bundle/arquivos/research/migracao/propriedade.md`, 188.923 B, 44,5% de `bundle/arquivos/`. "Mantido fora" nunca foi verdade; a intencao provavel era so registrar que a *escolha deliberada* de arquivos nao incluiu este, sem perceber que o fechamento de Wikilinks ja o trouxe por outro caminho. `montar-contexto.js` agora recusa (`INVALID_MANIFEST`) qualquer manifesto novo em que o mesmo caminho apareca em `Arquivos` e em `Exclusoes` ao mesmo tempo — este manifesto, ja congelado e concluido, nao se remonta. |
| research/revisoes/RC-T-060-os-seis-vereditos-se-sustentam-e-o-de-rota-21-e-solido-mas-a.md | o registro na fila do mesmo parecer; ele proprio diz que o integral esta em research/tarefas/T-060/outbox/revisao-critica.md, que esta congelado. Incluir os dois seria a mesma entrega duas vezes |
| research/tarefas/T-054/outbox/resultado.md | a origem de T-060, nao desta tarefa: o cruzamento documento x script ja esta na secao 8 do resultado de T-060, que esta congelado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
