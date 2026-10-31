---
id: RES-T-281
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-281
ator: cientifico-T281-s1
bundle_id: bundle:de8be5ec-2018-4d1c-b716-07a69b0441fd
criado_em: 2026-10-31
atualizado_em: 2026-10-31
---

# RES-T-281 — índice por processo em `varrerPareceres`: razão 0,364 em K=20, saída idêntica, uma ressalva sobre o custo da chamada isolada

**Estado de execução: `passou`** (nenhum dos seis braços do critério de morte disparou **na versão final**; `passou` significa só isso). **Rigor: R1** (comparação antes/depois em um snapshot, uma máquina não quiescente, 5 repetições por versão). A tarefa muda uma ferramenta do fluxo: a barra de §2.5 (crítico e integrador) continua por fazer, e este texto não a antecipa.

**Três rodadas de medição, e a primeira reprovaria o braço 4.** O código foi alterado entre as rodadas depois de eu ver o resultado da anterior (§3). Os limiares estavam congelados; a implementação, não. Quem julga deve pesar isso: o braço 4 passou, na versão final, com razões na faixa 1,03–1,08 (minhas rodadas 2 e 3 e as quatro do crítico) contra o limite 1,10 (margem de 2 a 7 pontos percentuais), em 5 repetições, e a variação entre rodadas (1,198, 1,082, 1,029) é maior que essa margem: o número final é uma entre três amostras, não uma medida estável.

## 1. Pré-registro e base

- Pré-registro: `outbox/tabelas/pre_registro.txt`, sha256 (LF) `08ab32f5f6d0fda372f93c43a6c059ecd150a70afcff38d15e6656c10130c5ce` (`sha256sum`, rodado **antes** de qualquer edição em `revisao-critica.js`; reconferido com o mesmo valor depois de todas as edições). Os seis braços estão ali; nenhum limiar foi alterado.
- Commit base: `fcd2407045f2b4765787ae73b9fb09ff6cfaae48` (`git rev-parse HEAD` no início da etapa 1).
- Versão antiga: `git show fcd2407045f2b4765787ae73b9fb09ff6cfaae48:research/ferramentas/revisao-critica.js`, sha256 (LF) `37e8be1dd6eb89f63edaf84d9c9093d11444979220e8511776d022c6a44f28f5` (igual ao pino do manifesto de montagem).
- Versão nova final: `research/ferramentas/revisao-critica.js`, sha256 (LF) `979d88bc70a21915f6ff4e7403767469622851c72457e2dbb8c41a2562e43543`.
- Snapshot: `git archive fcd2407… research lib package.json`, extraído fora do repositório. `find <snapshot> -type f | wc -l` = **24861** arquivos; `find <snapshot>/research -name '*.md' | wc -l` = 21652; varridos por `pareceresEm` depois das exclusões (`projecoes`, `bundle`, `lease`, `outbox`, `linhagens`): **7763** `.md` em 793 diretórios (script de perfil no scratchpad, não versionado; o número não afeta nenhuma conclusão). O **mesmo** diretório de corpus serve às duas versões; cada versão carrega a sua cópia de `research/ferramentas/` (idênticas, `diff -rq`, exceto `revisao-critica.js`).
- Motor: `node v26.7.0`, Windows 11 Home 10.0.26200. Estado da máquina: **não registrado no instante das medições**; o único registro é de antes das rodadas (`Get-CimInstance Win32_Processor` `LoadPercentage` = 26, `FreePhysicalMemory` = 11 123 512 kB). A razão CPU/parede (§5 do papel) **não foi medida**: o que se publica é parede.

## 2. O que mudou (`research/ferramentas/revisao-critica.js`)

- `varrerPareceres(raiz, base)` agora usa um índice em memória por processo: `Map` por raiz absoluta → `Map(arquivo → {mtimeNs, ctimeNs, size, racy, achado})`. Cada chamada **lista a árvore inteira** (mesma travessia e mesma ordem) e faz **um `stat` por arquivo já indexado**; só relê e parseia o que é novo ou mudou. Parecer criado (arquivo novo), alterado (assinatura diferente) e removido (some da listagem; o `Map` novo não o herda) aparecem na chamada seguinte.
- Janela "racy" de 2500 ms (técnica do git): arquivo cujo `mtime` está a menos de 2,5 s do instante da leitura é relido na chamada seguinte, porque o relógio de arquivo do NTFS é grosso e duas reescritas do mesmo tamanho no mesmo tick dariam a mesma assinatura. **A janela é necessária, não redundante** (RC-T-281 achado 1; medido por mim em §5): sem ela, o índice devolve parecer velho em 152 de 2000 reescritas imediatas do mesmo tamanho; o teste novo da janela está em §5.
- O caminho antigo foi preservado como `varrerPareceresDireto` (referência do teste, E6) e a regra "o que é parecer" foi extraída para `achadoDe`, chamada pelos dois caminhos.
- **Adição de exportação, declarada:** `varrerPareceresDireto` entra em `module.exports`. As assinaturas e os valores devolvidos de `pareceresEm`, `pareceresDe`, `bloqueios` e dos demais exports não mudam. Nada fora de `revisao-critica.js` foi editado, salvo o registro do teste novo em `test/run.js` (uma linha). `tarefas.js`, `validar.js` e `despertar.js` não foram tocados; `node research/ferramentas/catraca-normativa.js` → `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`.
- O retorno é copiado a cada chamada (`structuredClone` por registro): quem muta o retorno não contamina o índice (coberto pelo teste).

Consumidores de `pareceresEm` (`grep -rn "pareceresEm\|varrerPareceres" --include=*.js research`, etapa 0): `despertar.js` linhas 25, 752 e 1391; `oportunidades.js` 357–359; `tarefas.js` 1463–1464; `operacao.test.js` 4951 e 5010. **Consequência que o índice não muda:** `tarefas.js transition` e as demais CLIs chamam uma vez por processo; para elas o índice não ajuda e a primeira chamada custa o que o §3 mede em "isolada". O ganho existe só em processo que chama mais de uma vez (o laço de `despertar.js` perto da linha 1391, uma medição como `medir_t279.js`).

## 3. Medição (E4): intercalada, 5 repetições, mediana, mesma sessão

Comandos (da raiz do repositório; `<S>` = scratchpad da sessão):
```
node research/tarefas/T-281/outbox/codigo/intercalar.js <S>/old/ferramentas <S>/new/ferramentas <S>/snap 5 research/tarefas/T-281/outbox/tabelas/medida_t281.json
```
`isolada.js` mede com `process.hrtime` **ao redor das chamadas**, depois do `require`: Q1 = uma chamada `pareceresEm(T-279)` em processo novo; Q2 = 20 chamadas consecutivas, alvos `T-260..T-279`, num processo. Os JSONs completos (tempos por repetição) estão em `outbox/tabelas/medida_t281_rodada1.json`, `…_rodada2.json` e `medida_t281.json` (rodada 3, final). Medianas em ms, parede:

| rodada | código medido (sha256 LF, 12 primeiros) | Q1 antiga | Q1 nova | Q1 nova/antiga | Q2 antiga | Q2 nova | Q2 nova/antiga |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | `2307273c4ed0` (um `stat` a mais por arquivo mesmo na 1ª chamada) | 665,0 | 796,8 | **1,198** | 11 966,7 | 4 221,0 | 0,353 |
| 2 | `36b882b1504d` (sem `stat` na 1ª chamada) | 597,7 | 646,5 | **1,082** | 10 484,6 | 3 498,9 | 0,334 |
| 3 (final) | `979d88bc70a2` (conjunto em vez de `includes`; assinatura como BigInt sem string) | 557,8 | 573,9 | **1,029** | 9 201,2 | 3 348,0 | **0,364** |

Tempos por repetição da rodada final (ms): Q1 antiga 544,3 / 557,8 / 505,5 / 575,0 / 570,0; Q1 nova 573,9 / 576,0 / 573,8 / 568,2 / 671,3; Q2 antiga 9145,7 / 9129,4 / 9297,2 / 9201,2 / 9356,8; Q2 nova 3331,0 / 3328,8 / 3348,0 / 3390,7 / 3363,2. As razões saem de `razao_lote` e `razao_isolada` no JSON (mediana nova ÷ mediana antiga). Os tempos absolutos da versão antiga mudam por fator de até 1,30 entre rodadas (Q2: 11966,7 e 9201,2 ms) (máquina disputada, §5 do papel) e **só a razão dentro da rodada vale**.

**Nota sobre os scripts:** as medições rodaram com versões de `isolada.js`, `intercalar.js`, `construir_variantes.js` e `comparar_antigo_direto.js` cujo corpo era de nível superior. O portão de entrega (`CODIGO_SEM_INTERFACE`) exige `module.exports` e `main` sob `require.main === module`; embrulhei o corpo em `main()` **sem mudar lógica**, e conferi depois que `T281_DUMP=… isolada.js … lote` sobre a versão nova ainda dá `cmp` igual ao dump da antiga (sha256 `4174814e…`) e que `construir_variantes.js` ainda constrói. sha256 (LF) finais: `isolada.js` `1b12bcc996e8…`, `intercalar.js` `943b60fe26a6…`, `construir_variantes.js` `1af040b82822…`, `comparar_antigo_direto.js` `8d261dba7d8c…`. `intercalar.js` embrulhado não foi reexecutado por inteiro.

**Fora do protocolo, por honestidade:** a primeira chamada isolada da versão antiga, logo depois de extrair o snapshot, levou **134 525 ms** (um único processo, arquivos recém-extraídos, cache frio de leitura/antivírus); a segunda, 649 ms. Não entra em nenhuma mediana. Significa que "custo da varredura" varia por duas ordens de grandeza com o estado do cache do SO, e que a tarefa mediu o regime quente.

## 4. Os seis braços (versão final, rodada 3)

| braço | quantidade | resultado | disparou? |
|--:|---|---|---|
| 1 | Q1 antiga < 100 ms | 557,8 ms (rodadas 1 e 2: 665,0 e 597,7) | não |
| 2 | saída diferente byte a byte | idêntica (ver abaixo) | não |
| 3 | Q2 nova/antiga > 0,50 | 0,364 (3348,0 ÷ 9201,2) | não |
| 4 | Q1 nova > 1,10 × Q1 antiga | faixa **1,03–1,08** nas rodadas 2 e 3 minhas (1,082; 1,029) e nas do crítico (1,047; 1,080; 1,081; 1,042 com 1 repetição); **a rodada 1 (código superado) teria disparado: 1,198** | não, na versão final |
| 5 | teste novo não falha contra a variante defeituosa | falha contra A, B e C (§5) | não |
| 6 | `npm test` ou preflight pioram | §6 (agora 488/480/0/8) | não |

**Saída idêntica — como foi provado.** (a) `T281_DUMP=… isolada.js <dir> <snap> lote` nas duas versões grava o `JSON.stringify` dos 20 retornos; `cmp` das duas saídas: iguais, **6490 bytes cada**, sha256 `4174814e389d8afa1a68a78f61a8ff0dc9deea09d693d5edfc39003fd41f1153` (`outbox/tabelas/saida_20_alvos_sha256.txt`; os 21 pareceres dos 20 alvos). A mesma soma de verificação saiu nas 15 execuções de cada versão em cada rodada (`sha` no JSON). (b) `comparar_antigo_direto.js` (saída em `outbox/tabelas/comparar_antigo_direto.txt`): sobre os **362** pareceres do snapshot, **262** alvos distintos + 7 extras = **269 alvos**, `pareceresEm` da versão ANTIGA, `varrerPareceresDireto` da nova e `pareceresEm` (índice) da nova dão a mesma string em todos (`alvos_que_diferem: 0`); `bloqueios` (4775 bytes) e `pareceresDe(…, "T-012")` iguais. (c) o teste novo compara índice × direto em cenários com mutação (§5).

## 5. Teste novo e variantes defeituosas (E3, braço 5)

`research/testes/revisao-critica-indice.test.js` (7 testes; os 6 primeiros mais o da janela racy abaixo; registrado em `test/run.js`): saída igual à varredura direta com vários pareceres e a faixa `T-008..T-015`, em chamadas repetidas e em ordem inversa; `bloqueios` e `pareceresDe`; parecer **criado**, **alterado** (inclusive reescrita do mesmo tamanho logo em seguida) e **removido** entre duas chamadas; arquivo que deixa de ser parecer e nota que vira parecer; pastas excluídas; raiz ausente; retorno mutado pelo chamador; `base` diferente. O teste recua o `mtime` dos arquivos em 1 h (`utimesSync`) antes da primeira consulta: sem isso a janela racy releria tudo e esconderia um defeito na comparação de assinatura (primeira versão do teste, variante B passava).

Variantes construídas **fora da árvore final** por `outbox/codigo/construir_variantes.js` (copia `research/ferramentas/` para o scratchpad e troca trechos de `revisao-critica.js`); o teste as carrega por `T281_REVISAO_MODULO=<caminho>`. Saída completa em `outbox/tabelas/teste_contra_variantes.txt`:

| variante | defeito | resultado do teste |
|---|---|---|
| A | cache fixo por raiz, sem invalidação (o defeito pré-registrado) | **reprova**: 5 de 6 falham, 1 passa |
| B | ignora a assinatura (não vê parecer alterado) | **reprova**: 2 de 6 falham (alterado, removido) |
| C | ignora arquivo novo depois da 1ª varredura (não vê parecer criado) | **reprova**: 2 de 6 falham (criado, bloqueios) |
| E | sem a janela racy | os 6 testes originais passavam (6 de 6); **o 7º teste (laço de 300 reescritas imediatas, ver abaixo) reprova**: 10 de 10 execuções falham, com 2 a 34 respostas velhas em 300 |

Contra o módulo vivo: 7/7. Contra a versão antiga (`git show`): reprova 6/6 por `varrerPareceresDireto is not a function`; isso só diz que ela não exporta a referência, não é evidência.

**Colisão de tick medida e teste da janela racy (devolução RC-T-281).** A frase anterior, "não consegui forçar colisão de tick", estava errada: no NTFS o `mtime` e o `ctime` usam o mesmo relógio grosso e colidem. Medi com `outbox/codigo/colisao_tick.js` (escreve, consulta o índice, reescreve com o mesmo tamanho e conteúdo diferente, consulta de novo, compara com `varrerPareceresDireto`; saída em `outbox/tabelas/colisao_tick.txt`), 2000 rodadas por módulo: código vivo, **0 respostas velhas** (215 pares com `mtimeNs` e `ctimeNs` idênticos); variante E, **152 respostas velhas de 2000** (152 pares idênticos), isto é, 7,6 % das reescritas imediatas devolvem parecer velho (numa execução anterior, 165 de 2000, 8,3 %). O crítico mediu 16889 de 20000 pares de escrita dupla seguida com `mtime`/`ctime` idênticos e 131 de 2000 respostas velhas na variante E, 0 de 2000 no vivo; as taxas diferem porque os protocolos diferem (a minha tem uma consulta entre as escritas) e todas dizem o mesmo: **a janela é necessária no NTFS desta máquina**.

Teste novo (7º): laço de 300 iterações, escreve o parecer, consulta, reescreve com o mesmo tamanho e `severidade` diferente, consulta e compara com `varrerPareceresDireto`; sem injeção de relógio e sem recuar o `mtime`. Com ~8 % de colisão, 300 iterações dão chance ~1e-11 de zero colisão (estimativa, não medida). **Medido** (`outbox/tabelas/colisao_tick.txt`): contra a variante E, `T281_REVISAO_MODULO=<varE>/ferramentas/revisao-critica.js node --test research/testes/revisao-critica-indice.test.js` → **10 de 10 execuções reprovam** (`fail 1`, `N de 300 reescritas imediatas devolveram parecer velho`, N entre 2 e 34); contra o código vivo, o mesmo comando sem a variável → **10 de 10 passam** (`pass 7, fail 0`). Contra A: pass 1/fail 6; B: pass 5/fail 2; C: pass 5/fail 2. Limite: a taxa depende da carga e do sistema de arquivos; em outra máquina a taxa de colisão pode ser menor e o teste menos sensível (ele nunca reprova o vivo).

## 6. `npm test` e preflight (braço 6)

Medidos no **mesmo commit base**, num `git clone` limpo em `C:\t281d` (caminho curto: o clone no scratchpad estourou o limite de nome de arquivo do Windows), `HEAD fcd2407…`, `git status --short | wc -l` = 0, `node_modules` por junção; "depois" = o mesmo clone com os três arquivos alterados copiados. Uma primeira tentativa de baseline numa cópia `git archive` sem `.git` deu 2 falhas (`git show 31a9b3fc:…` precisa de repositório) e foi descartada por não ser o mesmo regime.

| | testes | passou | falhou | pulados | parede |
|---|--:|--:|--:|--:|--:|
| `npm test` antes (clone, base) | 481 | 473 | 0 | 8 | 2 min 53,6 s |
| `npm test` depois (clone, base + 3 arquivos) | 487 | 479 | 0 | 8 | 54 s |

**Reentrega (com o 7º teste), repositório vivo:** `npm test` → `tests 488, pass 480, fail 0, skipped 8` (comando `npm test`; os 7 do arquivo novo explicam 488 − 481); catraca `PASSOU: 28 ancoras`. A diferença de testes é o arquivo novo. A parede difere por cache de SO, não por mérito de nenhuma versão; não é métrica. `npm run research:preflight` no clone: **a saída é idêntica** antes e depois (`diff` vazio; 233 linhas `[AVISO]`, 10 linhas de erro de cópia de fonte externa `fontes-t225/…layout.txt` com sha256 divergente do sidecar, exit 1 nos dois). A divergência vem do checkout no clone, e não é a do repositório vivo; o preflight do repositório vivo está em §7.

## 7. Preflight no repositório vivo

`npm run research:preflight` no repositório vivo (árvore com os arquivos desta entrega, mais o trabalho de outros atores), saída em `outbox/tabelas/preflight_vivo.txt`: `exit=0`, `[SUPERFICIES] PASSOU`. Não há "antes" do repositório vivo no mesmo estado (a árvore muda por autocommit e por outros atores); a comparação do braço 6 é a do clone (§6).

## 8. O que não foi medido, e o limite do que se afirma

- `medir_t279.js` inteiro: não foi executado nem medido; a razão 0,364 é sobre 20 chamadas de `pareceresEm` num processo. Ela não permite dizer que `medir_t279.js` cai pela mesma razão.
- Memória do índice: não medida (7763 entradas por raiz).
- Razão CPU/parede e estado da máquina no instante das medições: não registrados (§1).
- Um único corpus (snapshot `fcd2407`) e uma única máquina; sistema de arquivos NTFS. Em outro sistema de arquivos (relógio de 2 s do FAT, rede) a janela racy de 2,5 s é a única proteção e não foi exercitada.
- Escritor em **outro processo** durante a vida do índice: a invalidação por `stat` vale para isso, mas o teste muta o disco a partir do mesmo processo.
- A chamada isolada **não** ficou mais rápida: ficou de 3 % a 8 % mais lenta (faixa 1,03–1,08; rodada 1: 1,198 com código superado), dentro do limite de 10 % e com margem pequena frente à variação entre rodadas.
- Que a versão nova é correta em todo disco possível: não afirmo; afirmo igualdade de saída nos 269 alvos do snapshot e nos cenários do teste.
- A aprovação da mudança é do `revisor-critico` e do `revisor-integrador`.

## 9. Transferência

A estrutura abstrata (invalidar um cache de varredura por assinatura `mtime`+`ctime`+tamanho, com janela racy, relendo só o que mudou) **se aplica a outra frente?** `sim`, como hipótese: outras varreduras repetidas de `research/` que listam e parseiam tudo a cada consulta (candidatas: `validar.js`, `zeladoria.js`, a geração de projeções). Custo de testar: uma tarefa de plataforma por varredura, com o mesmo desenho de teste (referência direta, mutação criada/alterada/removida, variantes defeituosas). Risco de falsa analogia: aqui a consulta repete dentro de um processo; as CLIs de um tiro só (`validar.js`) não ganham nada com cache em memória, e um cache em disco é outro problema, com outro modo de falha.
