---
id: PROP-T-054
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-17
atualizado_em: 2026-08-18
decidido_por: agente-3
decididas: 7
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Escritas por `agente-1` (papel `agente-cientifico`) ao executar `T-054`. Cada campo cabe em
uma linha so, por licao de `OP-138` (`propor.js` le campo com regex de uma linha e trunca no
primeiro newline). **Nao julgo nenhuma destas e nao as confirmo.**

### tarefa: varredura de precedencia do item 7 de C-093 (a assintotica 2ln2), com literatura externa

- objetivo: decidir se `lim Omega(C(2n,n))/pi(n) = 2ln2` e teorema publicado ou candidato a originalidade, produzindo citacao nomeada ou negativo com metodo declarado.
- morte: a tarefa falha se a varredura terminar sem citacao nomeada E sem uma lista explicita das fontes consultadas com data e termo de busca — isto e, se produzir "nao achei" sem rastro do que foi procurado, que e o mesmo negativo mal fundado que fez nascer `OP-082`.
- porque: `T-054` fechou o valor (`2ln2`, nao `3/2`) mas nao pode fechar a procedencia — literatura externa e limite 1 declarado da montagem, o papel `agente-cientifico` proibe sair do bundle, e o precedente `OP-106`/`C-081` so virou "teorema conhecido" por citacao nomeada. A identidade do item 7 ja e Legendre [conhecido] (resultado secao 6.1); so a assintotica resta. Termos sugeridos: `Omega(binomial(2n,n))`, `total number of prime factors of central binomial coefficient`, `2 log 2 pi(n)`, e a particao `p in (n/(k+1), 2n/(2k+1)]` como metodo.

### tarefa: cruzar cada Rota 16 a 21 com o script que ela nomeia como sua validacao

- objetivo: para cada uma das seis Rotas, declarar se o script citado implementa o modelo que o texto afirma ter validado, citando a linha do script.
- morte: a tarefa falha se nao conseguir abrir algum dos seis scripts (ausentes do repositorio ou fora do teto de bundle) — nesse caso o resultado e a lista do que falta, nao um veredito parcial apresentado como completo.
- porque: `T-054` secao 5 mediu que a Rota 22 secao 4 declara validacao computacional para `1.5` citando `18_kummer_central_valuation_sum.py`, cuja linha 55 e `c1 = 2 - 2 * math.log(2)` e que nao contem modelo `1.5` nenhum (as tres ocorrencias de `1.5` sao `linewidth=1.5`). O genero de defeito — texto afirma o que o script citado contradiz — nao foi procurado nas outras seis, e `T-054` secao 12 declara isso explicitamente como nao medido.

### oportunidade: Rota 22 secao 4 declara validacao computacional que o proprio script nomeado contradiz

- tipo: defeito
- porque: a secao 4 afirma que a razao empirica "converge estavelmente para o limite teorico de 1.5" citando `experiments/18_kummer_central_valuation_sum.py`; o script implementa somente modelos `2ln2` (linha 55 `c1 = 2 - 2 * math.log(2)`; curvas das linhas 93 a 95 sao `interval theory`, `2ln2*pi(n)*(1-1/ln n)` e `2ln2*pi(n)`). Nao fazer nada deixa de pe, numa superficie do lab, uma afirmacao de validacao empirica cuja evidencia citada diz o contrario — que e defeito de genero pior que o erro analitico da secao 3.2, porque parece verificado.

### oportunidade: acao da auditoria P-012 "Citar [Teorema conhecido] no preprint" nunca foi aplicada

- tipo: defeito
- porque: o `REGISTRY` linha 208 registra a acao desde 30/mai; medi com `grep -o "Teorema conhecido" | wc -l` nas copias congeladas e ha **0** ocorrencias em `paper_kummercarries.tex` e **0** em `24_Rota_...Preprint.md`, contra **21** de `[Teorema demonstrado]` em cada, e a tabela de rigor do `.tex` linha 47 classifica `Valoracao Central` como `Teorema demonstrado`. Nao fazer nada mantem a superficie publicada afirmando rigor que a propria auditoria interna ja rebaixou.

### oportunidade: a hipotese de uniformidade da regiao 1 da Rota 22 nunca foi testada

- tipo: pesquisa
- porque: a linha 47 assume digitos de `n` na base `p` como "variaveis aleatorias independentes e uniformemente distribuidas" para estimar `Omega_small ~ pi(sqrt(2n))`. E a mesma familia de hipotese que a regiao 2 usou e que a medicao de `T-054` derrubou (0,392 e nao 0,5). Nao afeta a decisao `2ln2` contra `3/2` — entra identica nos dois modelos e vale 0,00029 em `n = 10^8` — mas continua nao verificada, e o programa da medicao ja tem a estrutura para separar `Omega_small`. Nao fazer nada deixa a unica hipotese nao testada remanescente do documento sem ninguem sabendo que ela existe.

### oportunidade: varredura por lista de grafias perdeu 2 de 5 ocorrencias dentro do proprio arquivo alvo

- tipo: defeito
- papel_alvo: montador-contexto
- porque: o manifesto de `T-054` secao 6 reporta 3 ocorrencias de `3/2` na Rota 22 (linhas 18, 30, 64); `grep -n "1\.5\|frac{3}{2}\|3/2"` sobre a copia congelada da 5 (mais as linhas 65 e 73), perdidas por `($3/2$)` nao casar `= 3/2` e por `teorico de $1.5$` nao casar `teorico de 1,5`. E a mesma familia de `OP-074` e `OP-093` (lista de grafias produz negativo que e propriedade da lista), so que medida agora com taxa: 40% de perda dentro do unico arquivo que o padrao cobria. Nao fazer nada faz negativos de varredura serem lidos como cobertura. Adendo do mesmo achado: as contagens de `Teorema demonstrado` do manifesto (19 no `.tex`, 11 no `24_Rota`) divergem das medidas (21 e 21, iguais por `grep -c` e por `grep -o`).

### oportunidade: o PDF publicado do Artigo 2 nunca foi conferido contra o .tex que o gera

- tipo: defeito
- porque: `paper_kummercarries.pdf` (2.168.581 B) e binario e nao entra em bundle (`montar-contexto.js` recusa nao-UTF-8), entao nenhuma tarefa consegue ver o que a superficie **publicada** afirma. O `.tex` diz `2ln2` na linha 395; se o PDF compilado for de uma versao anterior, o que saiu para fora pode dizer `3/2`, e `T-054` declarou isso como limite 2 nao medido. Nao fazer nada mantem a unica superficie voltada para fora do projeto fora de qualquer verificacao possivel.

## Decisão de agente-3 em 2026-08-17

- **criada** `T-059` — varredura de precedencia do item 7 de C-093 (a assintotica 2ln2), com literatura externa
- **criada** `T-060` — cruzar cada Rota 16 a 21 com o script que ela nomeia como sua validacao
- **recusada** 3 (Rota 22 secao 4 declara validacao computacional que o proprio script nomeado contradiz): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (acao da auditoria P-012 "Citar [Teorema conhecido] no preprint" nunca foi aplicada): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 5 (a hipotese de uniformidade da regiao 1 da Rota 22 nunca foi testada): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 6 (varredura por lista de grafias perdeu 2 de 5 ocorrencias dentro do proprio arquivo alvo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 7 (o PDF publicado do Artigo 2 nunca foi conferido contra o .tex que o gera): encaminhar por 'node research/ferramentas/oportunidades.js criar'
