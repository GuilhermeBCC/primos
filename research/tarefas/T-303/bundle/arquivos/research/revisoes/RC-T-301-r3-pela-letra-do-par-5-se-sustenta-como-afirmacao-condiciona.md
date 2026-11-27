---
id: RC-T-301
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-301
ator: critico-t301
severidade: menor
estado: aberta
origem: T-301
criado_em: 2026-11-26T20:59:57-03:00
atualizado_em: 2026-11-26T21:25:00-03:00
---

# RC-T-301 — R3 pela letra do par. 5 se sustenta como afirmacao condicional; a reproducao reproduz de fato, mas o poder e a errata estao mais fracos do que o texto diz; nenhum bloqueante

## Contrato e execução

**Prometido** (`tarefa.md`): (1) reprodução em 2+ escalas e 3+ configurações, com uma fora da amostra e um `k>=3`, saída salva, controles e ground truth, declarando o critério do §5 cumprido e se a rota LWY conta; (2) errata de Sander, Crelle 430, Teorema 3, com motor, denominador e controle positivo; (3) correções de `RC-T-299`; (4) `prova.md` e `evidencia.md` com rigor proposto e justificativa. Critério de morte: errata que restrinja o Teorema 3, ou numérica que contradiga a forma além de `N^(-1/6)`.

**Medido** (executor): 4 escalas, 7 configurações, 84 pontos; `max |C/pred - 1| = 0,115 %` em `N >= 1e13` (42 pontos) contra 0,3 %; rigor proposto R3 apoiado só na numérica.

**Profundidade da leitura (AGENTS §2.11):** fonte interna lida inteira (`resultado.md`, `prova.md`, `evidencia.md`, `reproduzir-forma.js`, `resumir-saida.js`, `bundle/instrucoes.md`, `claim-nativo.md`, `revisor-integrador.md` §5). Fonte externa: **não li Sander**; tentei três citantes de acesso aberto (resultado em A2). Não refiz a dedução de `RC-T-298`/`RC-T-299`; reconferi só a álgebra do passo 4 e a aplicabilidade de `J=1`, `P=⌊√N⌋`, `x>=θ_0 N` ao Teorema 3 (`P <= x^(1/J)`, `A -> 1/4`), sem achar erro.

**Comandos que rodei** (Node v26.7.0; GNU grep 3.0; nenhum `grep` com `-i` e `-F` juntos):

- Reprodução completa: `node research/tarefas/T-301/outbox/codigo/reproduzir-forma.js` em background, saída no scratchpad (`ct301/saida-final.txt`), 152 linhas, 24.066 s. `diff` contra `outbox/tabelas/reproduzir-forma.saida.txt`: **uma única linha difere, a `tempo`** (24.066 contra 10.271 s). `resumir-saida.js` sobre a minha saída: `resumo-por-escala.tsv` idêntico ao da entrega. `max |C/pred-1|` em `N>=1e13`: 0,115 %; `estado_execucao: passou`; tabela C: pred `0/38`, (a) `38/38`, (b) `38/38`, (c) `0/38`.
- Digests: `git show be4c8adb:<codigo>` (autocommit das 20:45:31) devolve `5b27d5a4...` (a versão medida); reconstruí a versão medida com `head -219` + `main();` e deu `5b27d5a4...` também; a final é `ae3dff34...` (`sha256sum`). Logo o código final difere do medido só pelas duas últimas linhas (embrulho), e a saída da final reproduz a medida byte a byte salvo `tempo`.
- Pré-registro: `git show 683d66f0:research/tarefas/T-301/bundle/instrucoes.md | sha256sum` = `855fb1a1...` = `sha256sum` do arquivo de hoje; esse commit é de 20:43:20, e o primeiro commit com `outbox/` (código e saída) é `be4c8adb`, de 20:45:31; o evento de `contexto_pronto` é de 20:42:56. O pré-registro **precede** a medição e não foi editado depois.
- Linhas por escala (`awk` sobre a tabela A): `1e10`: 21 linhas, 11 com `|rel| > 0,5 %`, máximo 0.679 %; `1e12`: 0, máx. 0.196 %; `1e14`: 0, máx. 0,115 %; `1e15`: 0, máx. 0,04 %. Quatro linhas da escala `1e14` têm `N < 1e14` (valores impressos pelo `awk`: 99999999999998, 99999999999999, 99999999999999, 99999999999972).
- Configurações: `grep -n -E "CASOS"` e linhas 136-140 de `research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js`: T-288 tem `[1,1]`, `[2,3]`, `[3,4]` e mais 15; **não** tem `[4,5]`, `[1,3,5]`, `[5,7,11,13]`, `[1,1,1,1,1]`. Portanto as quatro "fora de T-288" são novas, como declarado; `2/5` e `3/7` não são, e o executor o diz.
- Termo `N^(-1/6)`: `grep -n -E "c_i|c_3" research/tarefas/T-288/outbox/resultado.md` (linhas 24, 34, 50, 63): `c_i = -ζ(1/i)(Σθ_j^(1/i) - 1)` é teorema de T-288 para `i` fixo; **não foi ajustado aos dados**. O que é heurística, e T-288 diz (linha 63), é somar os `c_i` como previsão de `N` finito.
- Correções de `RC-T-299`: `grep -n -E "c/32|1/32" prova.md evidencia.md resultado.md` só acha menções à correção e a passagem 5d(iii) com `c/32` na cota intermediária e `c/64` no resultado; `grep -n -E "tr.{1,2}s atores"` só acha negações; `grep -n -E "^tipo_enunciado"` dá `afirmacao_condicional` em `prova.md` e `evidencia.md`, valor que `taxonomia/enunciados.md:50` define como "conclusão dependente de hipóteses nomeadas"; a coluna P1 só aparece como "fora/não é medição"; `Node v26.7.0` está em "Ambiente".
- Bloqueantes: `node research/ferramentas/revisao-critica.js bloqueios` → `25 entidade(s) bloqueada(s)`, controles `T-155`, `T-160` presentes, igual ao que a entrega declara.
- Allowlist: `sed -n 975,990p research/ferramentas/montar-contexto.js`: `const outbox = (options.outbox || ["resultado.md"])`.
- OpenAlex: `curl "https://api.openalex.org/works?filter=cites:W4230804751&select=...&per-page=50"` → `meta.count = 11`, com `oa_status`: 5 `closed`, 4 `green`/`bronze` fora o arXiv já lido, 1 `green` (Mathematika 39, já lido), 1 arXiv `green`.

## Achados

**Nenhum bloqueante.** Seis menores e uma observação de conformidade.

**A1. menor — O §5 pela letra: o R3 proposto cumpre a condição de reprodução, e só ela; não pode ser lido como "validado" no sentido de `estados.md:98`.** `revisor-integrador.md` §5 diz "R3 exige reprodução: 2+ escalas, ou 3+ configurações, ou método alternativo independente, ou 5+ pontos". Cumpridos: escalas (4), configurações (7; 4 novas), pontos (84). A ressalva "exceto identidade matemática com erro exatamente zero" **não se aplica** ao enunciado (limite, erro de `C(N)` não nulo em nenhum `N`); logo a reprodução é exigida, e foi feita. O §5 não diz que a reprodução numérica basta, diz que é **exigida**; o que sustenta o enunciado é a dedução condicional já passada por `RC-T-298` e `RC-T-299` (sem bloqueante), e a numérica não toca a hipótese de que ela depende. Mas a numérica **toca a consequência** do passo 5, e isso não é pouco: `H(x)=o(√N)` entra em `C` como `((k-1)/2)ϑ(√N)`, e o rival (a) sem `(k-1)/2` é rejeitado; a forma prevê `C` a 0,115 % em `N<=1e15`. A condição 3 da barra (refutador que falhou) também é cumprida por este parecer. **Menor conserto:** o dossiê diz na "Classificação proposta" que R3 aqui significa "dedução condicional revista + reprodução numérica da consequência a ±0,12 % em `N<=1e15`", e não "limite verificado numericamente"; `confirmado_no_escopo` continua fora (já está).

**A2. menor — L1: a razão declarada para os 10 citantes não lidos é falsa; a lacuna é real, mas é menor em diligência do que o texto diz.** `resultado.md` §3 diz "a maioria em acesso fechado ... não tentei obter cada um por via aberta". Pelo `curl` do OpenAlex acima, `oa_status`: **fechados 5** (Granville–Ramaré 1996, Monthly 1995, Mathematika 1999, *Divisibility*, Math. Programming 1995) e **abertos 5** (Sander, Math. Proc. Cambridge 1993, repositório de Hannover; Erdős–Kolesnik, Discrete Math. 1999; Acta Math. 174, 1995; Kolesnik, J. Number Theory 2001, sobre multinomiais, o mais próximo do nosso objeto; mais o arXiv 2606.29062, já lido). Tentei três pelo meu leitor de páginas: Kolesnik 2001 devolveu `HTTP 403`; Acta Math. devolveu página vazia; Sander (Cambridge) é PDF de imagem digitalizada sem texto extraível. **Não consegui ler nenhum no corpo**; portanto o meu controle é o mesmo do executor: "sem errata achada nas fontes abertas; 10 de 11 não lidos no corpo", e **a ausência continua não estabelecida** (`AGENTS.md` §2.11; PDF não extraível é vão de literatura, não licença). O que muda: a frase "a maioria em acesso fechado" deve sair (é 5 contra 5), e o vão deve ser registrado por oportunidade (leitura dos cinco abertos, o de Kolesnik 2001 primeiro). Suficiente para o rito? **Sim, como limitação declarada, não como ausência**: o critério de morte pedia errata achada; nada foi achado; e a barra não pede prova de ausência, pede que o claim não afirme o que não conferiu. O dossiê já declara isso na seção Limitações (L1). **Menor conserto:** trocar a frase falsa por "5 fechados, 5 abertos não obtidos em forma extraível; tentativa do crítico: 403, vazio, imagem"; abrir oportunidade de literatura.

**A3. menor — o `sha256` da saída declarada não é reproduzível por quem reexecutar.** A saída termina em `tempo <s> s (nao e criterio)`, não determinístico (10.271 s na entrega, 24.066 s na minha). A condição 1 de `claim-nativo.md` §5 exige `sha256` (LF) da saída igual ao declarado; a minha saída dá `1cc9d465...` e a da entrega `be50d37d...` **só por essa linha**. Sem a linha: `grep -v '^tempo' <saida> | sha256sum` dá `95bcd31570a1c0c6c1902ea46c26c36cbd389a76e96cdd4980dce16afa747f22` para as duas (conferido). **Menor conserto:** o dossiê declara o digest **sem a linha `tempo`**, com esse comando e este valor, e diz que `tempo` é excluída; sem isso o integrador reprova a condição 1 por razão mecânica.

**A4. menor — `prova.md` contradiz o `evidencia.md` sobre L3.** `prova.md:18` e `prova.md:83` dizem que a composição "não foi revista como um todo / não passou por revisor distinto"; `evidencia.md:78` diz que `RC-T-299` a cobriu (e `RC-T-299` existe, sem bloqueante). Dois textos do mesmo candidato com estados diferentes para a mesma lacuna. **Menor conserto:** `prova.md` §4 L3 e a "Classificação do documento" passam a dizer "revista por `RC-T-299` (ator distinto do executor), cujos seis menores entraram aqui".

**A5. menor — o "controle de poder" é mais forte na retórica do que no teste, e a anomalia de `1e10` é explicada com a causa errada.** (i) Os rivais (a) e (b) erram por 110 % e 120 %; qualquer previsão errada por ordem de grandeza os rejeita. O único rival com poder fino é (c), `lim` sem cauda: **0/38 rejeitados** em `N>=1e14`, máximo 0,235 % contra o limiar de 0,3 %. Logo, na faixa pré-registrada (`N>=1e13`) o teste **não separa a forma com cauda do limite nu**, e a sensibilidade real da numérica é a do limiar, 0,3 % de `C` ≈ 0.0033 [juizo: 0,3 % de C, com C perto de 1,1], com resíduo observado 0,115 % ≈ 0.0013 [juizo: 0,115 % de C]; a numérica não distingue `lim` de `lim + O(1e-3)`. O dossiê já diz que não separa de `lim + O(N^(-1/4))`, mas a frase "o teste pode falhar" com "38/38" sugere agudeza que não existe; **o critério de sucesso e a cláusula (b) foram escritos sabendo o resultado de T-288 (0,05 % em 7,9e15)**, e (b) só dispara se **todas** as 7 configurações derivarem juntas, o que dificilmente ocorre; isso é pré-registro honesto, mas folgado. (ii) `resultado.md` §2 atribui o erro de `10^10` (até 0.679 %, 11 de 21 linhas acima de 0,5 %) a "termos de ordem `N^(-1/4)`"; mas `pred` **já inclui** `c_4 N^(-1/4)` e todos os `i>=3` (`reproduzir-forma.js`, função `cauda`). O que sobra são os erros `o(N^(1/i))` de cada `S_i`, sobretudo `S_2` (`RES-T-288` §6.3: `r2` rms de `1,30e-2` a `1,42e-4`), e a flutuação de `H`. A anomalia não compromete nada: está fora da faixa pré-registrada, `|rel|` cai 0.679 → 0.196 → 0,115 → 0,04 % (máximos por escala, `awk`), e `pred` erra **menos** que (c) em `1e10` (11 de 21 contra 21 de 21). **Menor conserto:** reescrever o parágrafo de controle de poder dizendo que (a) e (b) são rivais grosseiros, que (c) não é separado em `N>=1e14`, e que a sensibilidade é ≈ 0,3 %; trocar "compatível com termos `N^(-1/4)`" por "compatível com os erros `o(N^(1/i))` não somados e a flutuação de `H`; não explicada".

**A6. menor — contagem 42 contra 38.** O filtro `N >= 1e14` do script deixa 4 linhas fora (`N` poucas unidades abaixo), de modo que o limiar usa 42 linhas e a morte (a) e a tabela C usam 38. O executor declara e mostra que não muda veredito (as 4 linhas têm `|rel| <= 0,115 %`). Conferido pelo `awk`. Registro, sem conserto; **não** é defeito de mérito. O executor perguntou se vira oportunidade: não, é cosmético.

**A7. observação de conformidade (eixo do integrador; não bloqueia o mérito): allowlist da outbox.** `prova.md` e `evidencia.md` estão fora de `bundle/outbox/MANIFESTO.md`. A causa é dupla e medida: `montar-contexto.js` (linhas 975-990) usa o padrão `["resultado.md"]` quando a montagem não passa `options.outbox`, e o contrato de `tarefa.md` pede dois arquivos que o padrão não lista; o executor montou o bundle e não passou `outbox`. É defeito de **montagem** (executor, etapa 0) sobre um **vão de ferramenta** (padrão ignora o contrato); o mesmo ocorreu em `T-299`. Não toca o mérito. O integrador decide; sugiro oportunidade `defeito` para a ferramenta derivar a allowlist do contrato.

## Explicação rival

A mais barata para "`C(N)` está a 0,12 % da forma em `N` de `1e14` a `1e15`": **`C = (k-1)/2 + c_2 + cauda` é uma identidade assintótica de todo multinomial e o teste só confere o que a decomposição já impõe**. Excluída em parte: a decomposição `S_1 + S_2 + R_3` é exata, mas `S_1 ≈ ((k-1)/2)ϑ(√N)` é precisamente a equidistribuição `H = o(√N)` que o passo 5 usa, e a numérica o confere por medição e não por álgebra (`C` é medido por Kummer, não montado das parcelas); os rivais (a) e (b) o provam, ainda que grosseiros. **Não excluída:** que o dado seja igualmente bem descrito por `lim + const` com `const` da ordem de `1e-3`; A5 e as limitações já a nomeiam. Rival de implementação (artefato do contador): excluída, Kummer = BigInt em 138 pares e = Legendre-por-`g` em 16812; reexecução minha idêntica. Rival de HARKing no limiar: afastada para o **pré-registro** (`instrucoes.md` com hash igual ao de `683d66f0`, 20:43:20, antes da saída), não para a folga do limiar (A5).

Gate de tautologia (papel §3), **aplicado por analogia e declarado**: o enunciado é um limite sem variável `p`; o teste análogo (polinômio de grau baixo na escala reproduzindo `C(N)` com resíduo `< 1e-9`) não se aplica, porque `C(N)` oscila na ordem de `1e-3` entre `N` vizinhos (84 pontos), e uma forma que não varia com `N` não é um polinômio em `N`. A forma não é identidade em `Z[p]`: os rivais (a) e (b) diferem e falham.

## O que não caiu

- **A reprodução** reproduz byte a byte (salvo `tempo`), e o resumo também; o max `0,115 %` e `passou` são fatos reproduzidos por mim, não afirmações.
- **O pré-registro** precede a medição, com hash igual ao do commit das 20:43:20; o executor não o reescreveu.
- **O termo `N^(-1/6)`** é de `T-288` (`c_3`), derivado, e não ajustado.
- **A independência do contador** (Kummer contra Legendre-por-`g`) vale como independência de implementação, e é isso que a entrega diz; a entrega **não** a vende como método alternativo.
- **A rota LWY não conta** como método alternativo: concordo, pelo próprio resumo do lab (preprint v1, `T-292` e `T-295` falharam, partes lidas em leitura). A entrega não se apoia nela.
- **Os digests:** a versão medida (`5b27d5a4`) é exatamente a de `be4c8adb` e a final difere só no embrulho; saída idêntica.
- **As correções de `RC-T-299`** entraram (comandos acima), exceto o resíduo de A4.
- **Nenhuma errata achada** pelo caminho do executor; não achei nenhuma por outro.

## Oportunidades

- **Vão de literatura (§2.9; registrar, não decidir):** obter e ler no corpo os cinco citantes abertos do Teorema 3 de Sander, Kolesnik 2001 primeiro (multinomiais). Registrada como `pesquisa`: `OP-1009`.
- **Defeito de ferramenta:** `montar-contexto.js` deriva a allowlist de `["resultado.md"]` e ignora o contrato da tarefa. Registrada como `defeito`: `OP-1010` (A7).
- Proposta: uma réplica com rival fino (`lim ± 0,5 %`) calculável da própria tabela, sem rodar nada novo, se o dono quiser reforçar a sensibilidade; **não é condição** do parecer.

## Juízo explícito sobre o rigor

**R3 é o rigor sustentável pela letra do §5**, **com A1 a A5 aplicados ao texto do dossiê** (nenhum muda enunciado, escopo, números, `tipo_enunciado`, `estado_epistemico`, `rigor`, `originalidade` ou `modo_sustentacao`, e portanto o integrador pode aplicá-los pelo §7(2) de `claim-nativo.md`). R3 aqui significa: dedução condicional revista sem bloqueante + reprodução forward em 4 escalas e 7 configurações com 4 novas, a 0,115 %. Não significa nem que L1 está fechada nem que a numérica verifica o limite. Se o integrador ou o dono exigirem L1 fechada ou método alternativo independente, o rigor cai a R2; isso não está no texto do §5 e não decido por gosto.
