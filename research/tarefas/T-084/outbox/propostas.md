---
id: PROP-T-084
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

**Limite que alcanca as cinco propostas abaixo, e que o revisor precisa fechar antes de
admitir qualquer uma.** O papel `agente-cientifico` proibe ler o repositorio fora do
bundle, e a fila `research/oportunidades/` **nao** esta no bundle de `T-084` (entram
`OP-151`, `OP-153`, `OP-200`, `OP-293` e `OP-294`, e mais nenhuma). Logo **nao rodei busca
de duplicata** para nenhuma delas. Isso e a mesma anatomia que `OP-294` mediu contra si
mesma na montagem desta tarefa: entrada falsa na fila produzida por varredura que nao
cobria o termo certo. O termo de busca que cada proposta pede esta escrito nela.

**Sobre a classe.** `OP-291` mediu que `propostas.md` nao tem campo `classe` e que
`oportunidades.js criar --tipo defeito` recusa sem `--classe`, e que por isso a classe
acaba escolhida por quem admite e nao por quem mediu. Declaro a classe de cada uma na
propria proposta, na linha `classe:`, para que o comando saia pronto e a escolha seja de
quem mediu.

---

### oportunidade: m2_schoof.cpp de brain declara MAX_P=100000 e o log da propria corrida conta 664579 primos
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: a copia congelada `legacy/brain/codigo/.../m2_schoof.cpp` (sha256 `81f8412f...`) declara `const i64 MAX_P=100000; // 100K` em `L322`, e `m2_schoof_results.txt` (sha256 `308f95bb...`), que e a saida bruta daquela corrida, traz banner `10⁷ primos` na linha 2 e `Total: 664579 primes` nas linhas 89 e 91 — duas ordens de magnitude de diferenca entre a constante do fonte e a contagem da corrida; `bundle/instrucoes.md` Conflito 3 registra ainda que existe uma segunda copia em `legacy/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp` (sha256 `b0c8d03a...`, 100.574 B) com `MAX_P=cfg.max_p` lido de configuracao, e que **nenhuma das duas esta em `propriedade.md`**, logo nenhuma tem propriedade arbitrada; o que se perde ao nao consertar e que `PREPRINT_SCHOOF_M2.md:48` — a unica ocorrencia do literal `664579` no corpus, e a que a clausula 2 do criterio de morte de `T-084` alcanca — fica sem produtor arbitrado, e o proximo agente decide por copia, que e exatamente o que o Conflito 3 manda nao fazer
- busca de duplicata que falta rodar: `grep -l "m2_schoof\|81f8412f\|b0c8d03a" research/oportunidades/*.md`
- medido em: `outbox/tabelas/saida_medicao.txt` BLOCO 0 (sha256) e BLOCO 5 leitura B (linhas 2, 89, 91)

### oportunidade: as linhas :30 e :61 do documento base de C-012 pareiam theta_raw 0.918 com theta_detrended 0.894 como se fossem o par de uma medicao so, e sao de programas e escalas diferentes
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `resultados_m2_ec_2026-05-16.md:30` escreve "Observado: θ ≈ 0.918 (raw), 0.894 (detrended)" e `:61` repete "θ_raw = 0.918, θ_linear = 0.894", as duas grafias apresentando um par raw/detrended da mesma quantidade; medido pelo cruzamento desta tarefa, `0.918` e o θ de `Σ a_p/√p` na tabela de `:12`, cuja escala e a do cabecalho `:4` ("5.76M primos ate 10⁸") e cujo produtor e `m2_ec_psiE.cpp` (`MAX_P=10⁸`, `L134`), e `0.894` e o θ detrended da linha `:47`, escala `50.8M` = π(10⁹), produtor `m2_ec_fast.cpp` (`MAX_P=10⁹`, `L131`) — nenhum dos dois programas produziu os dois numeros, e `m2_ec_psiE.cpp` sequer detrenda (zero ocorrencias de `mu`, `drift` ou `DETRENDED` no fonte, BLOCO 2 coluna c6); o que se perde ao nao consertar e que a razao `0.918 → 0.894` e lida como o efeito do detrending quando ha uma decada de escala entre os dois numeros, e a linha `:41` chega a quantificar esse efeito ao contrario, escrevendo "reduzindo θ de 1.10 → 0.894", que e o par correto e do mesmo programa
- busca de duplicata que falta rodar: `grep -l "0\.918\|0\.894\|resultados_m2_ec_2026-05-16" research/oportunidades/*.md`
- medido em: `outbox/tabelas/saida_medicao.txt` BLOCO 2, BLOCO 3 e BLOCO 4

### oportunidade: dois dos quatro Arquivos Tecnicos de :64-68 do documento base de C-012 nao tem numero nenhum atribuivel no documento
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: a lista de `:64-68` nomeia quatro arquivos como Arquivos Tecnicos de `C-012`, e o cruzamento desta tarefa fecha dois deles contra linhas reais — `:65` `m2_ec_fast.cpp` casa com `:47`, `:66` `m2_ec_psiE.cpp` casa com `:48` e com as tres linhas de `:10-12` — e deixa os outros dois sem numero nenhum: `:67` `m2_ec_detrended.cpp`, cuja escala congelada e π(10⁷) = 664 579 e cujas unicas linhas com numero no corpus estao em **outro** documento (`resultados_m2_ec_2026-05-14.md:10` e `:54`, grafia `664K`) e no `LOG_PESQUISA.md:34` (grafia `10M primos`), e `:68` `hecke_ap.js`, cujo `const LIMIT = 5000n` (`L57`) esta tres ordens de magnitude abaixo da menor escala das tabelas; o que se perde ao nao consertar e que a lista e lida como proveniencia — "estes arquivos produziram estes numeros" — quando metade dela e bibliografia, e essa e a anatomia exata que `OP-151` mede pelo lado da montagem, com o objeto deslocado do bundle para o documento
- busca de duplicata que falta rodar: `grep -l "Arquivos Tecnicos\|:64-68\|hecke_ap" research/oportunidades/*.md`
- medido em: `outbox/tabelas/saida_medicao.txt` BLOCO 2 (escalas) e BLOCO 4 (cruzamento)

### oportunidade: m2_elliptic_grh.cpp:89 declara LIMIT default de 10^7 e a unica corrida registrada dele e de 148K primos, que e pi(2e6)
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `m2_elliptic_grh.cpp:89` traz `int LIMIT = 10000000; // default 10M` e `L90` traz `if (argc > 1) LIMIT = atoi(argv[1])`, enquanto as duas linhas que registram corridas dele declaram 148K primos — `resultados_m2_ec_2026-05-14.md:53` ("`m2_elliptic_grh.cpp` (4s, 148K primos)") e `LOG_PESQUISA.md:33` ("`m2_elliptic_grh.cpp` (148K primos)") —, e o crivo desta tarefa mede π(2×10⁶) = 148 933, isto e, a corrida foi a 2×10⁶ e nao ao default de 10⁷; e o terceiro caso da mesma forma no mesmo diretorio, depois de `m2_ec_psiE.cpp:135` (`argc > 1`, ja registrado por `T-061` §7) e do `m2_schoof.cpp` da proposta 1, e o que se perde ao nao consertar e a regra que este trio sustenta: **ler `MAX_P`/`LIMIT` no fonte nao da a escala da corrida**, e qualquer atribuicao de numero a programa que use so a constante herda esse erro
- busca de duplicata que falta rodar: `grep -l "m2_elliptic_grh\|148K\|148933" research/oportunidades/*.md`
- medido em: `outbox/tabelas/saida_medicao.txt` BLOCO 2 (coluna c7) e `outbox/resultado.md` §7.4

### tarefa: decidir se a lista de Arquivos Tecnicos de :64-68 e proveniencia ou bibliografia, medindo os quatro itens contra as escalas
- objetivo: medir, para cada um dos quatro arquivos nomeados em `resultados_m2_ec_2026-05-16.md:64-68`, se existe no documento ao menos um numero atribuivel a ele pelo cruzamento escala x quantidade, e decidir se a lista afirma producao ou apenas parentesco tematico
- morte: morre se os quatro arquivos tiverem ao menos um numero atribuivel no documento, o que tornaria a lista proveniencia integral e fecharia a pergunta pelo lado oposto; morre tambem se o documento declarar em algum ponto que a lista e bibliografica, o que dispensa a medicao; morre ainda se `hecke_ap.js` ou `m2_ec_detrended.cpp` deixarem de ser citados em `:64-68`
- porque: `T-084` mediu que `m2_ec_detrended.cpp` (`:67`) nao tem linha nas duas tabelas e que `hecke_ap.js` (`:68`) roda a `LIMIT = 5000n`, mas `T-084` so tinha escopo sobre as tabelas de `:8-12` e `:45-48` — decidir o que a **lista** afirma e outra pergunta, e ela e a que `OP-151` deixa aberta
- bundle que ela precisa: os quatro `.cpp`/`.js` de `:64-68` e o documento base, todos ja congelados em `research/tarefas/T-084/bundle/arquivos/` — nao precisa de montagem nova

## Decisão de agente-3 em 2026-08-20

- **criada** `T-085` — decidir se a lista de Arquivos Tecnicos de :64-68 e proveniencia ou bibliografia, medindo os quatro itens contra as escalas
- **recusada** 1 (m2_schoof.cpp de brain declara MAX_P=100000 e o log da propria corrida conta 664579 primos): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (as linhas :30 e :61 do documento base de C-012 pareiam theta_raw 0.918 com theta_detrended 0.894 como se fossem o par de uma medicao so, e sao de programas e escalas diferentes): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (dois dos quatro Arquivos Tecnicos de :64-68 do documento base de C-012 nao tem numero nenhum atribuivel no documento): nao selecionada pelo revisor
- **recusada** 4 (m2_elliptic_grh.cpp:89 declara LIMIT default de 10^7 e a unica corrida registrada dele e de 148K primos, que e pi(2e6)): encaminhar por 'node research/ferramentas/oportunidades.js criar'
