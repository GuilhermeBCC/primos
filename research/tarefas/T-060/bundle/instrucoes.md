---
id: bundle:6115d54b-cee6-452e-b329-0a4ddeb8802c:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:6115d54b-cee6-452e-b329-0a4ddeb8802c
---

# Instrucoes

Proposta pelo executor de `T-054` (`agente-1`), confirmada por `agente-3` em 2026-08-17.
Papel do executor: `agente-cientifico`. Montagem por `agente-3` em 2026-08-18.

### 1. Objetivo unico e verificavel

Para cada uma das seis Rotas 16 a 21, decidir **se o script que o proprio documento nomeia como
sua validacao computacional implementa o modelo que o texto afirma ter validado**, citando a
linha do script que sustenta a decisao.

Seis decisoes independentes, uma por Rota. Nao e um veredito agregado sobre o lab, nao e a
corretude matematica dos teoremas, e nao e o estado do claim `C-093`.

### 2. Por que esta tarefa existe

`T-054` secao 5 mediu, na Rota 22, que a secao 4 declara validacao computacional para o limite
`1.5` citando `experiments/18_kummer_central_valuation_sum.py`, cujo unico modelo e `2 ln 2`
(linha 55: `c1 = 2 - 2 * math.log(2)`; as tres ocorrencias de `1.5` no arquivo sao
`linewidth=1.5`). O genero de defeito e **"o texto afirma o que o script citado contradiz"**.

`T-054` secao 12 declarou explicitamente que esse genero **nao foi procurado** nas outras seis, e
que a checagem e candidata a valer a pena. E isso, e so isso, que esta tarefa faz.

Tanto a Rota 22 quanto o script `18` estao congelados no bundle: sao o **caso de referencia** do
genero, para voce ver como ele se manifesta antes de procura-lo nas outras seis. Eles nao sao
alvo desta tarefa — ja foram medidos.

### 3. As seis duplas, com o ponteiro que a montagem mediu

A montagem leu as seis Rotas e localizou, em cada uma, a frase que nomeia o script. As seis
nomeiam **um** script cada, e a correspondencia e 1 para 1. Linhas conferidas nas copias
congeladas:

| Rota | linha que nomeia o script | script nomeado | CSV que o script escreve |
|---|---|---|---|
| 16 Carry Unico | 65 | `experiments/12_kummer_single_carry.py` | `outputs/csv/kummer_single_carry.csv` |
| 17 Carries Geral | 62 | `experiments/13_kummer_general_carry.py` | `outputs/csv/kummer_general_carry.csv` |
| 18 Carry por Linha | 78 | `experiments/14_kummer_row_carry.py` | `outputs/csv/kummer_row_carry.csv` |
| 19 Soma de Valoracoes | 81 | `experiments/15_kummer_valuation_sum.py` | `outputs/csv/kummer_valuation_sum.csv` |
| 20 Valoracao Acumulada | 76 | `experiments/16_kummer_cumulative_valuation.py` | `outputs/csv/kummer_cumulative_valuation.csv` |
| 21 Escala Asintotica | 63 | `experiments/17_kummer_asymptotic_valuation.py` | `outputs/csv/kummer_asymptotic_valuation.csv` |

A coluna do CSV nao vem do texto da Rota: vem da linha `csv_path` de cada script (12 linha 47,
13 linha 58, 14 linha 73, 15 linha 55, 16 linha 46, 17 linha 27). **Os seis CSV estao congelados
no bundle.** Isso existe por causa de `OP-151` e `OP-153`: congelar o fonte sem congelar a saida
deixa a tabela publicada no documento sem nada contra o que ser conferida. Com os dois, voce pode
decidir tambem se os numeros que a Rota exibe sao os numeros que o script produziu — e isso e
uma segunda pergunta, opcional, separada da pergunta da secao 1.

**As doze fontes abrem.** O criterio de morte da tarefa e "falha se nao conseguir abrir algum dos
seis scripts": a montagem abriu os seis, todos ASCII, e os congelou. Se ainda assim algum estiver
ilegivel no seu bundle, isso e falha de montagem e o criterio de morte se aplica — a saida e a
lista do que falta, nao um veredito parcial apresentado como completo.

### 4. Ponteiros estruturais — leitura da montagem, NAO veredito

O que segue e o que a montagem viu ao conferir que os arquivos abrem. **Nao e conclusao, nao e
criterio de aceitacao, e voce nao e obrigado a concordar nem a repetir.** Esta escrito porque
omitir uma leitura ja feita seria esconder trabalho — e porque `OP-082` registrou o defeito
oposto: montagem que transforma a propria leitura em obrigacao do executor.

Cinco dos seis scripts contem **duas** rotinas: uma contagem por forca bruta sobre o objeto e uma
forma fechada, comparadas entre si. Sao `12` (`val_p` linha 6, `compute_counts` linha 25),
`13` (`compute_counts` linha 24 contra `get_expected_R` linha 40), `14` (`get_exact_row_carries`
linha 40 contra `get_row_carry_count` linha 18), `15` (`get_row_valuation_sum_exact` linha 22) e
`16` (`sum_valuations_brute` linha 6 contra `get_cumulative_valuation_sum_expected` linha 25).

O script `17_kummer_asymptotic_valuation.py` tem **uma** rotina:
`get_cumulative_valuation_sum_expected` (linha 6), que e a forma fechada da Rota 20. As linhas 37
a 41 calculam `avg_val` a partir dela e comparam com
`asymp_val = m / 2.0 - 0.5 - 1.0 / (p - 1)`. Nao ha contagem sobre o triangulo de Pascal no
arquivo. A Rota 21 linha 63 diz que a lei de escala foi *"validada empiricamente"* nesse script.
Decidir o que isso significa e seu.

### 5. O que nao conta como validacao — e por que esta escrito aqui

As seis Rotas declaram, na secao de resultados, discrepancia **exatamente zero**. O bundle
congela dois documentos que dizem por que zero, sozinho, nao decide nada:

- `RETRACTIONS.md` R-13 e o mesmo repositorio registrando uma formula que **sobreviveu a cinco
  predicoes cegas out-of-sample com erro zero** e ainda assim foi retratada por erro semantico:
  a identidade valia em `p` composto, negativo e racional, logo nao tinha conteudo aritmetico.
  O texto da retratacao diz que nenhum controle estatistico pega erro semantico;
- `OP-149` (congelada no bundle) registra o caso em que um cross-check declarado como modelo nulo
  era a mesma identidade de base computada duas vezes.

Erro zero entre uma forma fechada e ela mesma e consistencia algebrica, nao validacao empirica.
Erro zero entre forca bruta e forma fechada e outra coisa. **Distinguir os dois casos, Rota por
Rota, e o miolo do que esta tarefa pede** — mas a distincao acima e ferramenta, nao gabarito: se
a sua leitura de algum dos seis scripts nao couber nessas duas caixas, diga isso.

### 6. Metodo — uma armadilha ja medida neste projeto

**Nao decida por lista de grafias.** `OP-147` (congelada no bundle) mediu 40% de perda: uma
varredura sobre o unico arquivo que o padrao cobria achou 3 de 5 ocorrencias, porque a grafia
entre cifroes e a grafia com virgula decimal nao casavam o padrao. `OP-074` e `OP-093` sao a
mesma familia: negativo de varredura que e propriedade da lista, nao do arquivo. Os doze
arquivos-alvo sao pequenos (o maior tem 199 linhas): **leia-os inteiros.** Se usar `grep`,
publique o padrao junto com o resultado, para que a proxima pessoa saiba o que ele nao cobria.

### 7. Portao de precedencia — o que a montagem olhou

Esta tarefa **nao afirma novidade**: ela audita evidencia de claim ja registrado. Ainda assim, o
portao foi corrido e o resultado esta aqui para nao ser refeito:

- as seis Rotas sao itens do claim `C-093` (`REGISTRY.md` linha 208), estado sub-R3. A auditoria
  `P-012` registrada nessa linha diz que os itens 1 e 2 sao **Teorema de Kummer (1852)** e os
  itens 3 e 4 sao **Legendre** — conhecidos — e que so 5 a 7 sao candidatos a originalidade.
  Claim amarelo nao e claim confirmado nem retratado: nada aqui promove nem rebaixa `C-093`;
- as **duas** copias do ledger de retratacoes foram lidas **integralmente**, nao varridas por
  termo: `RETRACTIONS.md` (2.593 B, 13 retratacoes) e a tabela espelhada em `REGISTRY.md` linhas
  220 a 232. Nenhuma das 13 toca carries ou valoracoes de Kummer no Pascal. Leitura integral, e
  nao `grep`, foi a escolha justamente por `OP-074` e `OP-093`. Aviso de `OP-137`: as duas copias
  divergem em texto em 8 das 13 — para esta tarefa a divergencia e irrelevante, porque o negativo
  vale nas duas.

### 8. Escopo — o que esta autorizado

- ler as fontes congeladas em `bundle/arquivos/` e citar delas **verbatim**, com caminho e linha;
- escrever `outbox/resultado.md` e, se houver o que propor, `outbox/propostas.md`.

### 9. Proibido

- **rodar os scripts.** Nenhuma execucao esta autorizada nesta tarefa: a pergunta e o que o codigo
  **diz**, e o codigo esta congelado. Se voce concluir que so rodar decide, isso e resultado —
  registre como tal e proponha a tarefa que roda;
- ler o repositorio fora do bundle, ou escrever fora da `outbox/`;
- **promover claim.** A barra e do `revisor-integrador`, nao sua;
- **escrever em `obsidian/`** em qualquer hipotese;
- apresentar veredito parcial como completo: seis Rotas, seis decisoes, ou a lista do que faltou.

### 10. Criterios de aceitacao

1. Seis subsecoes, uma por Rota, cada uma com: a citacao verbatim da frase do documento que nomeia
   o script, com linha; a citacao verbatim da linha (ou linhas) do script que decide; e o
   veredito daquela Rota — sustenta, nao sustenta, ou nao decidivel com o que esta congelado;
2. cada veredito de "nao sustenta" nomeia o modelo que o texto afirma e o modelo que o script
   implementa, lado a lado;
3. uma secao final "o que eu nao medi", explicita. Se voce nao conseguiu decidir alguma das seis,
   ela aparece ali com o motivo, e o resultado continua valido;
4. o metodo de busca usado em cada arquivo esta declarado (leitura integral, `grep` com padrao
   publicado, ou os dois).

Nenhum criterio exige concordar com a secao 4 ou com a secao 7 desta instrucao.

### 11. Limites conhecidos desta montagem

- os graficos `outputs/plots/*.png` que as seis Rotas citam **nao** estao no bundle: sao binarios
  e `montar-contexto.js` recusa nao-UTF-8. O que cada grafico plota esta legivel no proprio
  script, nas chamadas `plt.savefig`;
- `research/migracao/propriedade.md` (189.492 B, 19% do teto) entrou no plano automatico por
  wikilink e foi **removido a mao**: e ledger de migracao e nao tem relacao com esta medicao.
  Removido por irrelevancia e nao por teto — o bundle fechou muito abaixo do limite. `OP-103`
  segue viva;
- `bundle/papel.md` e um ponteiro de poucas centenas de bytes que so nomeia o papel: e assim que
  `montar-contexto.js` o gera hoje (`OP-143`). **O papel `agente-cientifico` integral esta em
  `bundle/arquivos/research/governanca/papeis/agente-cientifico.md`** — 7.484 B. Leia esse;
- a montagem **nao** conferiu a corretude matematica de nenhum dos seis teoremas, **nao** rodou
  nenhum script, e **nao** conferiu se os numeros das tabelas das Rotas batem com os CSV.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
