---
id: PROP-T-059
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-3
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

**Busca de duplicata, e o limite dela.** Nao varri `research/oportunidades/`: o papel proibe
sair do bundle e a lista de oportunidades nao esta nele. O que eu pude conferir foi a lista de
28 oportunidades que a ordem do despertar me serviu; nenhuma delas cobre as propostas 1, 2 ou 3
abaixo, e a proposta 4 e refinamento declarado de `OP-144`, nao duplicata. **A confirmacao da
nao-duplicidade e do revisor**, que tem a fila inteira.

**Nota de classe (`OP-212`).** `propor.js confirmar` carimba `role: agente-cientifico`,
`classe: pesquisa` e `prioridade: 3` em toda tarefa criada. A proposta 5 e classe `pesquisa` e
esta correta assim; a proposta 3 e documental e o carimbo vai errar. Registro para o revisor
corrigir na criacao.

---

### oportunidade: MED-C093 e o preprint da Rota 24 escrevem coeficientes diferentes de pi(sqrt 2n) no mesmo modelo de n finito, sem nota de divergencia em nenhum dos dois
- tipo: defeito
- porque: `24_Rota_..._Preprint.md` linha 195 e `paper_kummercarries.tex` linha 395 escrevem `Omega = pi(2n) - (2-2ln2)pi(n) + (2-2ln2)pi(sqrt 2n) + E(n)`, e `MED-C093-omega-central-2ln2.md` secao 3 escreve o mesmo modelo com coeficiente `1` no lugar de `2-2ln2 = 0,613706`; a origem medida e que o preprint aplica `(2ln2-1)` a `(pi(n) - pi(sqrt 2n))` e a MED aplica a `pi(n)` inteiro, e a diferenca vale exatamente `(2ln2-1)*pi(sqrt 2n) = 642,4` em `n=1e8`, ou `1,115e-4` em unidades de `pi(n)`; nao move conclusao nenhuma (o que separa os dois modelos do modelo `3/2` e `0,1076`, mil vezes maior), mas e a mesma assinatura formal de `divergencia-nao-comparada` que `OP-119` nomeou para o par `3/2` x `2ln2` — dois documentos vivos com numeros diferentes para uma grandeza so e nenhum registrando o outro; o que se perde ao nao fazer e que a proxima tarefa que reusar `MED-C093` secao 3 como modelo herda a discrepancia sem saber, e quem comparar com o preprint vai remedir isto do zero (medido em T-059 secao 6.1, script `decomp.js`)

### oportunidade: T-054 secao 6.2 declara que o 2ln2 do Super-Chebyshev vem de derivacao diferente, e a linha 161 do proprio .tex congelado usa a mesma familia de intervalos da linha 408
- tipo: defeito
- porque: `T-054/outbox/resultado.md` linhas 331-336 registra que o `2ln2` de `08_super_chebyshev_bounds.py` e "outro teorema", com "derivacoes diferentes", e marca a leitura como nao conferida porque o `.py` nao estava naquele bundle; o `.tex` esta no bundle de T-059 e `grep -n -E 'k\+1|2k\+1' paper_kummercarries.tex` mostra a linha 161 (`ln B_n`, Super-Chebyshev) somando sobre `theta(2n/(2k+1)) - theta(n/(k+1))` e a linha 408 (Soma de Valoracoes Centrais) exigindo `p in (n/(k+1), 2n/(2k+1)]` — extremos identicos, e `MED-C093` secao 5 chega aos mesmos intervalos numa terceira grafia (`p in (n/(m+1), n/(m+1/2)]`); nao sao duas derivacoes independentes que calham na mesma constante, e sim uma decomposicao so de `C(2n,n)` por faixas de `floor(n/p)`; o ganho e que isto reforca a leitura (a) de T-059 em vez de enfraquece-la (a decomposicao e classica, de Chebyshev e da prova de Erdos do Postulado de Bertrand), e o que se perde ao nao fazer e deixar em pe uma leitura explicitamente marcada como nao conferida sobre arquivo que agora esta disponivel

### tarefa: registrar a procedencia do item 7 de C-093 como evidencia externa em research/evidencias/externas/, no mesmo formato de MED-C093
- objetivo: produzir a entidade de evidencia que registra a assintotica do item 7 como coberta por Xylouris arXiv:0709.4676 (2007) Teorema 2 mais a ponte `Omega - omega = O(sqrt n / log n)`, com a atribuicao a Erdos marcada como nao verificada na fonte primaria
- morte: a tarefa falha se a evidencia produzida afirmar autoria de Erdos sem a ressalva de fonte primaria nao lida, ou se promover, rebaixar ou reclassificar `C-093` — que continua amarelo e cuja barra e do `revisor-integrador`
- porque: T-059 decidiu a procedencia mas o papel `agente-cientifico` so escreve na `outbox/`, e um resultado de tarefa nao e superficie citavel; `MED-C093` existe exatamente por essa razao para o valor, e falta o par dele para a procedencia; sem isto a proxima varredura que perguntar "o item 7 e original?" recomeca do zero, que e o ciclo que `melhoria-continua.md` descreve como quebrado (classe correta: `plataforma` ou documental, nao `pesquisa` — ver `OP-212`)

### oportunidade: OP-144 mede o menor dos dois residuos do modelo de n finito — o bloco de primos grandes carrega 763 vezes mais residuo absoluto em n=1e8
- tipo: registro
- porque: `OP-144` mede que `Omega_small ~ pi(sqrt 2n)` esta baixa em `n=1e8` (1928 medido contra 1663), e T-059 secao 3.3 reproduz os dois numeros exatamente; decompondo o residuo do modelo no mesmo ponto (script `decomp.js`), o bloco pequeno erra por 265 e o bloco grande erra por 35450, isto e `residuo_small/pi(n) = 0,000046` contra `residuo_large/pi(n) = 0,006153`, e e o bloco grande que responde por praticamente todo o `erro 2ln2 = 0,006` da tabela secao 3 de `MED-C093`; isto nao contradiz `OP-144` (a razao 1,1594 esta correta e dentro da cota provada `Omega_small <= (2+o(1))*pi(sqrt 2n)`), refina o alvo dela — quem for testar a hipotese de uniformidade da regiao 1 da Rota 22 deve saber que corrigi-la move 265 de um residuo de 35715, e que a correcao logaritmica de `pi(n/c)` que `MED-C093` secao 5 ja nomeia e o alvo maior

### tarefa: obter e ler as duas fontes primarias de Erdos que sustentam a atribuicao do Teorema 2, ou registrar o negativo com rastro
- objetivo: decidir se a atribuicao do Teorema 2 a Erdos e verificavel na fonte primaria — Acta Math. Acad. Sci. Hungar. 33 (1979), 71-80, teorema na p. 77, e Arch. Math. 24 (1973), 53-54 — ou se ela permanece apoiada apenas na citacao de terceiro de Xylouris (2007)
- morte: a tarefa falha se terminar sem PDF obtido de nenhum dos dois E sem lista explicita dos repositorios consultados com data e termo de busca, que e o mesmo negativo mal fundado que fez nascer `OP-082` e o mesmo criterio pre-registrado de T-059
- porque: T-059 fechou a **precedencia** (documento publico datado de 2007 com enunciado e demonstracao escrita) mas nao a **autoria**, e a diferenca importa para a anotacao: "atribuido a Erdos por Xylouris, fonte primaria nao verificada" e o que se pode escrever hoje, e "teorema de Erdos (1979)" nao e; `prova-contexto.md` registra que nenhuma copia aberta dos dois foi localizada em 2026-08-20, o que e limite de uma varredura e nao resultado — a tarefa so vale se a montagem dela puder tentar vias que a de T-059 nao tentou (biblioteca institucional, EuDML, Zentralblatt, os Collected Papers de Erdos)

## Decisão de agente-3 em 2026-08-20

- **criada** `T-079` — registrar a procedencia do item 7 de C-093 como evidencia externa em research/evidencias/externas/, no mesmo formato de MED-C093
- **criada** `T-080` — obter e ler as duas fontes primarias de Erdos que sustentam a atribuicao do Teorema 2, ou registrar o negativo com rastro
- **recusada** 1 (MED-C093 e o preprint da Rota 24 escrevem coeficientes diferentes de pi(sqrt 2n) no mesmo modelo de n finito, sem nota de divergencia em nenhum dos dois): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (T-054 secao 6.2 declara que o 2ln2 do Super-Chebyshev vem de derivacao diferente, e a linha 161 do proprio .tex congelado usa a mesma familia de intervalos da linha 408): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (OP-144 mede o menor dos dois residuos do modelo de n finito — o bloco de primos grandes carrega 763 vezes mais residuo absoluto em n=1e8): nao selecionada pelo revisor
