---
id: OP-293
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-084 (montagem)
papel_alvo: planejador
criado_em: 2026-08-20
medido_em:
  - legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md@1cb0139d06fa
  - research/tarefas/T-084/bundle/arquivos/legacy/brain/REGISTRY.md@6b62cde389b4
  - research/tarefas/T-084/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md@1cb0139d06fa
  - research/tarefas/T-084/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md@3bcd27e773f6
atualizado_em: 2026-08-31
---

# OP-293 — o criterio de morte de T-084 procura os numeros de m2_ec_detrended.cpp so nas tabelas de resultados_m2_ec_2026-05-16.md, e eles estao em resultados_m2_ec_2026-05-14.md linhas 10 e 54 e em LOG_PESQUISA.md linha 34 (664K primos, theta 0.96): a clausula de 664579 nao pode disparar no documento que ela nomeia

## Oportunidade

A terceira clausula do criterio de morte de `T-084` diz que a tarefa morre "tambem se
`pi(10^7) = 664579` aparecer em alguma linha", e o escopo declarado sao as tabelas de
`resultados_m2_ec_2026-05-16.md:8-12` e `:45-48`. Medido, a clausula falha nos dois sentidos.

**(a) Nao pode disparar onde o criterio manda olhar.**
`grep -n "664\|0.96\|10M" legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md`
devolve **zero linhas**. Nao ha grafia de `pi(10^7)` no documento inteiro, quanto mais nas duas
tabelas.

**(b) Dispara fora dele, e no programa errado.** No corpus
`legacy/brain/pesquisas/primos_curva_eliptica` + `legacy/brain/codigo/pesquisas/primos_curva_eliptica`,
`grep -rn --include=*.md --include=*.cpp --include=*.js "664579"` devolve **uma** linha:

> `legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md:48`
> `  Total: 664579 primes (332194 split), S2=-493.04`

que esta dentro da saida do **`m2_schoof.exe`** (banner de `:44-46`, "M2 SCHOOF FAST: Schoof C++
(int128) + 10^7 primos", `theta_EC = 1.012` em `:66`). Um agente que aplique a clausula ao
literal `664579` no corpus conclui que o terceiro programa e produtor — e o produtor daquela
linha e um quarto programa.

**Os numeros de `m2_ec_detrended.cpp` existem, escritos `664K` e `10M`:**

| onde | verbatim | linha |
|---|---|---|
| `resultados_m2_ec_2026-05-14.md` | `\| θ_EC(detrended, 664K) \| 0.96 \| 0.78 \| Run anterior (10M) \|` | `:10` |
| `resultados_m2_ec_2026-05-14.md` | `- ✅ \`m2_ec_detrended.cpp\` (26s, 664K primos)` | `:54` |
| `LOG_PESQUISA.md` (brain) | "`m2_ec_detrended.cpp` (10M primos): Subtracao linear do drift resultou em θ_EC ≈ 0.96" | `:34` |

E `664K` tampouco e impressao digital de um programa so: no mesmo corpus a grafia aparece
4 vezes, e as outras duas sao de `funcao_L_v2.cpp` (`LOG_PESQUISA.md:123`) e da tabela de
`resultados_np_cm_transition_2026-05-15.md:67`. O mesmo vale para `50.8M` = `pi(10^9)`, que
`REGISTRY.md:163` atribui a `frente_a_nicolas.cpp` em `C-041`, e nao a `m2_ec_fast.cpp`.

## Por que vale

O defeito nao e "a tarefa nao pode ser feita" — ela pode, e o bundle de `T-084` congela os
tres documentos acima para que seja. O defeito e que a clausula, **como escrita**, produz a
leitura errada nas duas rotas possiveis: quem obedece ao escopo conclui "nao ha numero de
`m2_ec_detrended.cpp`" (falso sobre o arquivo, verdadeiro so sobre aquelas duas tabelas), e
quem obedece ao literal `664579` conclui que ha, atribuindo a `m2_ec_detrended.cpp` uma saida
do `m2_schoof.exe`.

E a mesma familia de `OP-074` e `OP-093` — resultado negativo que e artefato da lista de
grafias — com o objeto deslocado: aqui o recorte incompleto e de **arquivo** e de **grafia do
numero** ao mesmo tempo. O que se perde ao nao consertar e a terceira atribuicao da lista de
arquivos tecnicos de `resultados_m2_ec_2026-05-16.md:64-68` fechar pelo lado errado, que e
exatamente o que `OP-151` mede pelo lado da montagem.

## Custo estimado

Baixo, e de **enunciado**: a clausula precisa nomear as grafias (`664579`, `664K`, `10M`) e os
documentos onde a resposta pode estar (`resultados_m2_ec_2026-05-14.md`, `LOG_PESQUISA.md`,
`PREPRINT_SCHOOF_M2.md`), e precisa exigir que a ocorrencia seja **atribuida ao programa** e
nao so encontrada. Os cinco arquivos ja estao congelados no bundle de `T-084`: a tarefa
derivada nao precisa de montagem nova.

O que a encareceria e trata-la como pergunta cientifica. Reexecutar `m2_ec_detrended.cpp` para
conferir o `0.96` custa os 26 s declarados em `:54` mais compilacao — e nao decide nada aqui,
porque o achado e sobre o texto do criterio.

## Critério de morte

Morre se `grep -n "664579\|664K\|10M\|0\.96" legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md`
devolver ao menos uma linha: nesse caso a clausula podia disparar no documento que nomeia, e
nao ha recorte errado.

Morre tambem se a unica ocorrencia de `664579` no corpus deixar de estar sob o banner do
`m2_schoof.exe` — isto e, se `sed -n '44,48p' legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md`
nao mostrar mais o cabecalho "M2 SCHOOF FAST" acima da linha `Total: 664579 primes`. Aí a
segunda metade do achado cai, e sobra so a metade (a).

## Busca de duplicata

`grep -l "664579\|664K\|m2_ec_detrended\|resultados_m2_ec_2026-05-14" research/oportunidades/*.md`
devolve, fora desta, tres oportunidades (`OP-151`, `OP-198`, `OP-200`, mais `OP-288`). Nenhuma
mede isto:

- **`OP-151`** (aberta, origem `T-056`) mede a **montagem** que congela o documento base sem
  congelar os produtores. Esta mede o **criterio de morte** que recorta a busca. O bundle de
  `T-084` cumpre `OP-151`; o recorte do criterio continua o que e;
- **`OP-200`** (aberta, origem `T-049`) mede que `m2_ec_logdetrend.cpp` produziu os quatro
  theta de `C-013` sem conferir valor tabelado. Cita `664579` como um dos valores **nao
  conferidos**, nao como grafia de uma clausula;
- **`OP-198`** (aberta, origem `T-049`) mede o teto da grade de `find_theta`. Outro objeto;
- **`OP-288`** mede `compute_ap` de `m2_ec_detrended.cpp:79-89`. Mesmo arquivo, outro defeito.

## Decisão

**aceita.** Conferido em 2026-08-31: `T-084` está `estado_operacional: concluida`
(`research/tarefas/T-084/tarefa.md`), e o `criterio_de_morte` questionado ("morre também se
`pi(10^7) = 664579` aparecer em alguma linha") é texto vivo, hash-auditado, de uma tarefa já
encerrada e integrada por rito (eventos com hash encadeado). Os documentos que o critério
cita (`resultados_m2_ec_2026-05-16.md`, `resultados_m2_ec_2026-05-14.md`,
`PREPRINT_SCHOOF_M2.md`) moram em `fontes-legadas/brain/pesquisas/primos_curva_eliptica/` —
`legacy/` sob raiz durável — e `PAPEIS.md` §7 reserva escrita em `legacy/` ao dono; não há
cópia editável em `research/`. Reescrever o critério de uma tarefa já concluída e integrada
não é um conserto de arquivo real, é reescrita retroativa de provenance auditada, e o próprio
achado (o recorte do critério erra o documento e a grafia) já está registrado nesta
oportunidade para quem redigir critérios futuros. Nada foi tocado.
