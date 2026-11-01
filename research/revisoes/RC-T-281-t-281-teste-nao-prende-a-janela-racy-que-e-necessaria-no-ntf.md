---
id: RC-T-281
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-281
ator: critico-T281-s1
severidade: maior
estado: resolvida
origem: tarefa T-281 resultado_entregue
criado_em: 2026-10-31T20:48:17-03:00
atualizado_em: 2026-10-31T21:00:06-03:00
---

# RC-T-281 — T-281: teste nao prende a janela racy, que e necessaria no NTFS

Veredito: a mudanca em `revisao-critica.js` sobrevive (nenhum braco do criterio de morte pre-registrado dispara, a saida e identica, o cache nao devolveu parecer velho em nenhuma tentativa); severidade `maior` porque o resultado declara uma premissa falsa sobre a janela racy e o teste nao a prende. Nao bloqueante. Todas as medicoes abaixo: motor `node v26.7.0`, Windows 11, NTFS, snapshot `git archive fcd2407045f2b4765787ae73b9fb09ff6cfaae48 research lib package.json` extraido por mim no scratchpad (`find -type f | wc -l` = 24861), versao antiga sha256 `37e8be1d...` e nova `979d88bc...` (`sha256sum`, iguais as do resultado).

## Contrato e execução

**Braco 4 (chamada isolada mais de 10% mais lenta).** O pre-registro (`outbox/tabelas/pre_registro.txt`, sha256 `08ab32f5...` conferido no resultado) congela quantidades e limiares, e NAO diz qual rodada conta nem proibe alterar a implementacao entre rodadas (conferido lendo o arquivo inteiro com `cat`; leitura, nao grep). Pelo texto, o braco 4 e uma propriedade da versao final medida pelo protocolo; a rodada 1 mediu uma implementacao superada. Isso e engenharia sob limiar fixo, nao troca de limiar, mas o resultado acerta em declarar o caminho. Medi eu mesmo, `outbox/codigo/intercalar.js ... 5` (script versionado, copia da saida em scratchpad `T-281/outbox/crit_r{1,2,3}.json`), 3 rodadas independentes mais 1 de teste com 1 repeticao, razao isolada nova/antiga (mediana de 5): **1.047; 1.080; 1.081** (e 1.042 com 1 repeticao). Todas abaixo de 1,10, margem 2 a 5 pontos, **o braco 4 NAO dispara nas minhas medicoes**. Mas a margem e menor que a dispersao entre rodadas do proprio executor (1.198; 1.082; 1.029 mais as minhas), e a primeira chamada do processo nao ficou mais rapida: a afirmacao correta e "isolada ~ 3 a 8% mais lenta, dentro do limite". O resultado ja diz isso.

**Braco 3.** Razao K=20 nas minhas 3 rodadas: **0.353; 0.357; 0.348** (Q2 mediana antiga 9272, 9574, 9811 ms, nova 3271, 3423, 3411 ms (campo `versoes.*.lote.mediana` dos JSONs)). Reproduz o 0.364 do executor; nao dispara.

**Braco 2 / saida identica.** `comparar_antigo_direto.js old new snap`: `alvos_comparados: 269, alvos_que_diferem: 0, bloqueios_iguais: true, pareceresDe_iguais: true` (saida identica byte a byte a `outbox/tabelas/comparar_antigo_direto.txt`, `diff` vazio). `T281_DUMP=... isolada.js ... lote` nas duas versoes: `cmp` igual, 6490 bytes, sha256 `4174814e389d8afa...`. Tentativas de quebrar (`quebra.js`, scratchpad): reescrita no mesmo tick, mtime restaurado por `utimes` com mesmo tamanho, remocao, arquivo novo, arquivo novo em subpasta anterior na listagem: indice e `varrerPareceresDireto` iguais em todos. Ordem de saida igual (`listarComAssinatura` e copia de `listMarkdownFiles`; li o `metadata.js`).

**Braco 6.** `npm test` meu, no repositorio vivo: `tests 487, pass 479, fail 0, skipped 8`. Antes (481/473/0/8) eu NAO remedi; consta so no resultado, em clone limpo. A diferenca 487-481=6 confere com `grep -c "^test(" research/testes/revisao-critica-indice.test.js` = 6. Preflight: ver fim.

## Achados

**1. [maior] O resultado afirma que a colisao de tick nao se forca no NTFS; forca-se facilmente, e a janela racy e necessaria, nao redundante.** O resultado (§2, §5 variante E) diz "nao consegui forcar colisao de tick" e trata a janela como defesa sem demonstracao. Medi o contrario:
- `tick.js`: `writeFileSync` duas vezes seguidas e `statSync(bigint)` entre/depois, 20000 pares: **16889 pares com mtimeNs e ctimeNs identicos** (ctime nao salva: tem o mesmo relogio grosso).
- `tick2.js` (escreve, consulta o indice, reescreve conteudo diferente de mesmo tamanho, consulta de novo, compara com `varrerPareceresDireto`), 2000 rodadas: versao do executor, **174 colisoes de assinatura, 0 respostas velhas**; variante E (so troquei `RACY_MS = 2500` por `-1e12` em copia no scratchpad), **131 colisoes e 131 respostas velhas de 2000 (6,5%)**. A variante E devolve `severidade`/`estado` desatualizados.
- `T281_REVISAO_MODULO=<variante E> node --test research/testes/revisao-critica-indice.test.js`: **pass 6, fail 0**. O teste nao pega.
Efeito: o codigo vivo esta correto (0 de 2000), mas quem remover a janela "por redundante" (o proprio texto do executor convida a isso: "a assinatura inclui ctime") passa em todos os testes e passa a devolver parecer bloqueante `aberta` onde ja ha `resolvida`, ou o contrario, num processo longo, em ~6% das reescritas imediatas. Esse e o risco real para a barra de evidencia (condicao 2 de AGENTS.md §2.5 le pareceres). A proposta #1 do executor (`propostas.md`) pede "sistema de arquivos com relogio de 2 s ou injecao de relogio" porque parte da premissa errada; o teste certo e barato: escrever, consultar, reescrever o mesmo tamanho imediatamente, consultar, em laco de ~300 iteracoes (com 174 colisoes em 2000 rodadas, 300 iteracoes tornam a chance de nao colidir desprezivel; estimativa minha, nao medida).
Menor conserto: (a) corrigir no resultado a frase da colisao (mede 16889/20000 e 131/2000) e o status da variante E; (b) escopo: dizer que a janela racy e necessaria no NTFS desta maquina e que o teste atual nao a prende. O teste novo e do executor/integrador; eu nao o escrevo.

**2. [menor] Margem do braco 4.** Ver acima: passa em 4 de 4 medicoes minhas e na final do executor, com margem 2-7 pontos, abaixo da dispersao. O texto ja e honesto; o rotulo "medido ate passar" nao se sustenta (limiar fixo, implementacao e que mudou), mas o numero publicado (1,029) e o melhor de quatro amostras (1.029; 1.042; 1.047; 1.080; 1.081), e a faixa a citar e 1,03-1,08.

**3. [menor] `intercalar.js` embrulhado em `main()` nao foi reexecutado pelo executor (admitido no resultado). Eu o reexecutei 4 vezes inteiro e roda e produz o JSON.** Fecha a lacuna.

## Explicação rival

Para o ganho: o custo dominante da varredura antiga e parsear; qualquer cache por mtime+size daria o mesmo K=20, e a janela racy so custa se houver arquivos recentes. Para a saida igual: nao ha rival, o `achadoDe` e compartilhado. Para o "cache nunca velho": a rival e que a protecao nao e a assinatura mas a janela racy, e foi confirmada removendo-a (variante E acima). Excluida.

## O que não caiu

Saida byte a byte (269 alvos, 20 alvos, cenarios de mutacao incluindo mtime restaurado); razao K=20 0,35-0,36; braco 4 nao dispara; `npm test` 479/0/8; variantes A, B, C reprovadas segundo o resultado (nao reexecutei A/B/C, so E); o cache se invalida em remocao/criacao/alteracao, inclusive escritor imediato, no NTFS. O resultado nao afirma que `medir_t279.js` cai pela mesma razao, e delimita o que nao mediu.
Limite desta critica: nao medi FAT/rede, nem escritor em outro processo, nem memoria; nao reexecutei `npm test` de base (481/473).

## Oportunidades

Corrigir a proposta #1 do executor: o teste de colisao de tick e factivel por escrita-consulta-escrita imediata (ver achado 1); confirmo-a com esse escopo. As propostas #2 e #3 sao do executor, uma de pesquisa de latencia de `transition` e um registro de cache frio.
