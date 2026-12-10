---
id: RC-T-327
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-327
ator: sub-orq1209-b
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-12-10T10:50:20-03:00
atualizado_em: 2026-12-10T10:50:20-03:00
---

# RC-T-327 — arquivada: mecanismo sustenta o contrato; censo de tarefa viva subconta (OP-576 prende T-104 e so aparece em eventos/) e arquivar nao avisa

## Contrato e execução

Contrato (`tarefa.md`): estado `arquivada`, aresta única `aceita -> arquivada` pelo `planejador`, terminal, tratada como terminal onde `recusada` já é, aceita pelo validador, com DEC-016, norma e testes que reprovem sem o conserto; nenhuma OP real arquivada. Revisão conduzida em cópia fora do repositório (`git archive HEAD` em `C:\Users\guilh\AppData\Local\Temp\t327-crit`, `HEAD` = 6fd211c0), com os nove diffs de `outbox/tabelas/patch-*.diff.txt` aplicados por `git apply`: os oito arquivos resultantes são idênticos (CRLF removido) aos de `outbox/codigo|schema|governanca` (`diff` sem saída nos oito), e as bases `sha256` dos quatro `.js` batem com as do bundle.

Medido por mim (comando entre parênteses):
- Teste novo com o conserto: 12 de 12 (`node --test research/testes/oportunidades-arquivada.test.js`). Com os quatro `.js` e o schema trocados de volta pelos originais do bundle: 0 de 12, sem `TypeError`/`ReferenceError`/`Cannot find` na saída (mesmo comando, `grep` desses três termos devolveu 0 linhas). O braço 1 do critério de morte tinha poder de falsear e não disparou.
- `npm test` na cópia: `tests 633, pass 622, fail 1, skipped 10`. A única falha é `T-242: a arvore real do repositorio passa nas tres guardas`, sobre `fontes-t310/.../paper.extraido.txt` (sha256 e `alvo_bytes` divergentes, 280007 contra 254807 bytes): a causa é a conversão de fim de linha do `git archive` na minha cópia, em arquivos que a entrega não toca; não atribuo ao conserto (não rodei o baseline desta falha na cópia, então é inferência pelo caminho do arquivo e pelas contagens de bytes). O executor mediu 633/623/0 com cópia do disco.
- `node research/ferramentas/catraca-normativa.js conferir` na cópia com o conserto: `PASSOU: 35 ancoras de nivel 3 intactas em 4 arquivos`.
- (b) CLI na cópia, em OPs reais: `arquivar` de `aberta` (OP-1003), `em_tarefa` (OP-692), `recusada` (OP-089) recusa com `X -> arquivada nao existe em FLUXO.md secao 7`; `aceita` (OP-566) sem `--papel` recusa; com motivo `curto` e sem motivo recusa; id inexistente e id `OP-5` recusam. Nenhum `.md` mudou depois das recusas.
- Estresse que a entrega não fez: arquivei, em raiz descartável, as **224** OPs `aceita` reais (cópia de cada `.md` e `.log.md`) com `arquivarOportunidade`: 224 de 224 sem erro; `validateResearch` na raiz: 230 issues antes e 230 depois, 0 novas; nenhuma linha não-vazia dos documentos originais se perdeu fora de `estado:`, `atualizado_em:` e do comentário-placeholder; 0 documentos com número de seções `## Decisão` diferente de 1. Isso sustenta a escolha do executor de preservar o texto da seção.
- (d) `aceitarOportunidade` do bundle (`awk '/^function aceitarOportunidade/,/^}/'`) não escreve `## Decisão` (só troca `estado`, `atualizado_em` e chama `appendHistory`): a divergência que `resultado.md` §7.1 declara é real. O contrato errou nesse ponto, e a escolha de gravar a seção em `arquivar` e preservar o texto existente é a correta, dado o guarda do validador.
- (e) `git status --short research/ferramentas research/schemas research/governanca research/testes test lib package.json AGENTS.md research/oportunidades research/projecoes research/tarefas/T-325` devolveu 0 linhas: nenhum arquivo vivo editado, T-325 intocada.

## Achados

1. **menor — o censo "tarefa viva que cita a OP" subconta, e o caso real que ele perdeu é o que o ato muda.** `resultado.md` §6 e §9 e `propostas.md` dizem que 1 das 224 `aceita` está em tarefa viva (`OP-566 <- T-189`). A contagem leu só `tarefa.md` (`codigo/medir-oportunidades.js` linha 50). Rodei `causaDoBloqueio` de `despertar.js` (exportada numa cópia descartável) sobre as 5 tarefas `bloqueada` da cópia: 4 têm última causa `aberta` (OP-845, OP-853, OP-832, OP-849) e **1 tem causa `aceita`: T-104 presa a OP-576**, referência que só aparece em `research/tarefas/T-104/eventos/000016-tarefa-transicao.md` (`grep -c OP-576 research/tarefas/T-104/tarefa.md` = 0). E OP-566 não é causa de bloqueio de T-189 (a última causa de T-189 é OP-853). Efeito: arquivar OP-576 faz `ESTADOS_DE_BLOQUEIO_CAIDO` dar `caiu: true` para T-104 sem ninguém ter conferido. Menor conserto: corrigir a nota (o censo deve ler `eventos/` e dizer 2 casos, não 1) e, na tarefa derivada de arquivamento (T-329 abaixo), trocar a exclusão "candidatas: OP-566" por "toda OP que é causa de bloqueio ou citada em tarefa viva, `eventos/` incluído". Não altera o código entregue.
2. **menor — afirmação sobre `propor.js` veio de leitura.** `resultado.md` §8 diz que `arquivada` libera a proposta recusada (linha 207) e declara "por leitura; não rodei fixture". Está declarada como leitura (§2.10 cumprida); não a reproduzi. A decisão de semântica é defensável (o gate deixou de existir).
3. **observação (já declarada pela entrega, sem ser defeito dela) — painel, `evidencia.js`, `para_lab` da retrospectiva, `AGENTS.md`/tabela de DECISOES ficam velhos.** Confirmei que a tabela de `DECISOES.md` no HEAD vai até `DEC-013`. Latente: 0 OPs `arquivada`.

**Pergunta específica: `arquivar` não conferir tarefa viva nem parecer bloqueante aberto na origem é defeito ou decisão defensável?** Decisão defensável dentro do contrato, não defeito. (i) O contrato lista as exigências do ato (só de `aceita`, `--papel planejador`, motivo >= 20) e não pede nenhuma das duas conferências; (ii) `arquivada` não afirma aceite nem resolução, que são as afirmações que `aceitar`/`encerrar` protegem com o parecer da origem; (iii) o parecer bloqueante aberto continua sendo parecer independente da OP e continua prendendo a tarefa em `PARECER_BLOQUEANTE_ABERTO`, então arquivar a OP não o apaga; (iv) a consequência sobre tarefa presa é o desenho: causa caída leva o diretor a "reabrir ... ou cancelar/decompor se a premissa mudou", que é o certo para premissa obsoleta; (v) o limite está escrito em `FLUXO.md` §7, `DEC-016` e no schema. O que faltou é só o achado 1: a medida que justificaria a decisão estava subcontada. O risco real mora na tarefa posterior do planejador, não nesta.

## Explicação rival

Mais barata: "não criar estado; o planejador `recusa` ou `encerra` com motivo". Excluída pelo próprio bundle e confirmada por mim: `recusada` não tem aresta desde `aceita` e `encerrada` exige artefato resolvedor; sobra edição à mão, que o validador aceitava sem rastro. Outra rival, "o teste novo passaria sem o conserto": excluída (0 de 12 sem ele, por asserção). Outra, "o conserto cobre só os pontos que ele escreveu": varredura minha com `grep -E` sobre os `.js` vivos que citam `encerrada|recusada|em_tarefa|aceita` (denominador: arquivos com contagem >0 listados por laço de `grep -c`, 36 arquivos em `research/ferramentas`, `research/testes`, `lib`, `test`; controle positivo: `oportunidades.js`, `despertar.js`, `retrospectiva.js`, `validar.js` reencontrados com 69, 116, 24 e 17 ocorrências) não achou ponto que a entrega deixou de enumerar. Falta ao meu denominador `painel/*.js` (os achei por grep separado, e a entrega os declara). Limite: `grep` literal não vê lista construída em execução.

## O que não caiu

- Os seis braços do critério de morte: nenhum disparou nas minhas mãos (teste 12/12 e 0/12; origens inválidas, papel e motivo recusam; `arquivada` não é causa viva, ver o teste 11 e `ESTADOS_DE_BLOQUEIO_CAIDO`; catraca passa; `npm test` só tem falha atribuível à cópia).
- Preservação do `## Decisão` e CRLF: 224 de 224 OPs reais arquivadas sem perda e sem issue nova do validador.
- Diffs reproduzem os arquivos da outbox; nenhum arquivo vivo editado; T-325 intocada; a linguagem do `resultado.md` não usa "provado" onde só há teste (`grep -Ei` sobre `resultado.md` e `DECISOES.md` só achou `REPROVADA` dentro de um nome de código).
- A conclusão do resultado ("passou o critério pré-registrado") cabe na evidência.

## Oportunidades

Propostas do executor, confirmadas por mim com `propor.js confirmar --aceitar 1,2,3,4,5`: a ferramenta criou `T-329` (item 1) e **encaminhou** os itens 2 a 5 (para `oportunidades.js criar`, não criei OP por aqui): painel sem `arquivada`; validador sem o rastro do ato; guarda de `recusada` que passa com o placeholder; texto velho (`AGENTS.md` §1, `evidencia.js` linha 30, tabela de `DECISOES.md`). Observação nova: T-104 (OP-576 `aceita`) é a única bloqueada cuja causa `aceita` viraria "bloqueio caiu" ao arquivar; o planejador deve olhar isso antes de arquivar OP-576.
