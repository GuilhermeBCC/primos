---
id: T-330
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-330
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 2
criterio_de_morte: A tarefa falha se ocorrer qualquer uma destas, medida por comando reproduzivel: (1) o enunciado Lean (#check @teorema, gravado em verificacao.json) nao nomeia os objetos do claim (ZMod q e suas unidades, DirichletCharacter, vonMangoldt do Mathlib, soma sobre n <= x): fica vazio ou e identidade sobre numeros soltos; (2) npm run lean:verificar nao fecha com ok:true e axiomas so propext, Classical.choice, Quot.sound, ou a fonte contem sorry/admit/axiom/native_decide; (3) o enunciado Lean acrescenta premissa, restringe dominio ou troca definicao em relacao ao dossie e a prova SEM declarar isso na tabela dossie-vs-Lean; (4) a entrega afirma ou sugere que a equivalencia com RH/GRH ou a unitariedade primorial foi formalizada; (5) o campo verificacao_formal proposto para o dossie nao e aceito pela conferencia de validar.js em copia, ou um .lean alterado depois de verificacao.json nao e recusado (teste feito em copia); (6) a prova usa lema de Mathlib inexistente na versao fixada (build falha) e a tarefa entrega assim mesmo. Falha informativa (lema que o Mathlib nao tem) e resultado legitimo: registre o lema que faltou, em ate tres rodadas.
criado_em: 2026-12-10T20:03:51.868Z
atualizado_em: 2026-12-11T00:03:31.303Z
---

# T-330 — Primeiro claim formalizado em Lean: a identidade exata de Parseval de C-109 (variancia de modulo fixo), com o campo verificacao_formal no dossie

## Objetivo

Formalizar em Lean 4 sobre Mathlib a IDENTIDADE EXATA do claim C-109 (research/evidencias/brain/C-109/evidencia.md; prova em artigos/10_rh_primorial_obstructions/theorem1_proof.md, Teorema 1): para modulo fixo q >= 3, com psi(x;q,a) = soma de Lambda(n) sobre n <= x, n congruente a a mod q, psi(x,chi) = soma de chi(n) Lambda(n) sobre n <= x, e V_q(x) = soma sobre a em (Z/qZ)* de |psi(x;q,a) - x/phi(q)|^2, vale V_q = (Delta - delta_q)^2 / phi(q) + (1/phi(q)) * soma sobre chi != chi_0 de |psi(x,chi)|^2, onde Delta = psi(x) - x e delta_q(x) = soma sobre p | q de (log p) * floor(log_p x). E o primeiro claim C-NNN do acervo com prova verificada por maquina: ele exercita de ponta a ponta a ligacao feita por T-326 (campo verificacao_formal no dossie e conferencia de validar.js sobre lean/verificacao.json). E INSTRUMENTO, nao avanco: o proprio claim e marcado resultado CONHECIDO (Fiorilli-Martin, arXiv 2008.05837, e variancia de Hooley) e este projeto nao reivindica originalidade (AGENTS.md §2.13). Fica FORA do escopo, e a entrega tem de dizer isso por escrito: a equivalencia "V_q << x log^B x <=> RH e GRH(mod q)" (analitica, nao formalizavel com o Mathlib de hoje) e a leitura "unitariedade impede reorganizacao primorial/CRT". Formalizar a identidade nao prova o claim inteiro; o dossie recebe o campo com o escopo exato do que foi provado.

## Instrucoes

TAREFA DE PLATAFORMA (classe plataforma, motivo da isencao: verificacao formal de claim existente, instrumento, sem delta sobre o estado da arte). Leia lean/README.md (§4 "Como formalizar um claim", §5 "O que a verificacao prova e nao prova"), lean/modelos/Claim.lean.txt, lean/registro.json, o schema research/schemas/evidencia.schema.md (campo verificacao_formal de T-326) e o resultado de T-326 (research/tarefas/T-326/outbox/resultado.md).

PASSO 0, ANTES DE QUALQUER LEAN: fixar o enunciado exato lendo o dossie e theorem1_proof.md linha a linha. Pontos a decidir e declarar por escrito: (i) a definicao de Delta e de delta_q (o dossie escreve Delta - delta_q; a prova define psi(x,chi_0) = psi(x) - delta_q(x)); (ii) q >= 3 e x real >= 1 ou natural, a escolha tem de ser a da prova; (iii) os caracteres sao DirichletCharacter C q do Mathlib (ZMod q)^x -> C, e chi_0 e o trivial; (iv) psi(x;q,a) soma Lambda(n) sobre n com n = a em ZMod q, e a soma V_q e sobre unidades a de ZMod q; (v) Lambda e ArithmeticFunction.vonMangoldt do Mathlib e nao definicao propria. O TIPO do teorema tem de nomear esses objetos: identidade em Z[q] ou sobre numeros soltos fecha vazia e nao prova o claim (licao de OP-691, lean/README.md §4). Prefira definicoes do Mathlib as suas; toda definicao propria entra no arquivo com docstring e o critico a audita.

Rota provavel da prova, a confirmar contra o Mathlib da versao fixada em lean/lake-manifest.json: ortogonalidade dos caracteres de Dirichlet / Parseval em (ZMod q)^x (procure em Mathlib/NumberTheory/DirichletCharacter e Mathlib/NumberTheory/LSeries e a ortogonalidade de caracteres de grupo finito abeliano), decomposicao psi(x;q,a) = (1/phi q) soma chi conj(chi a) psi(x,chi), separacao do termo chi_0. Se algum lema de Mathlib faltar, REGISTRE qual faltou e pare: falha informativa e resultado legitimo, tres rodadas no maximo (como T-198).

ENTREGA (so a outbox; o integrador instala): outbox/codigo/C109.lean (modulo Primos.Claims.C109, sem sorry, sem axiom, sem native_decide, proveniencia no cabecalho no formato de lean/modelos/Claim.lean.txt), a entrada para lean/registro.json com claim "C-109" e a lista de teoremas, o texto exato do bloco verificacao_formal para o dossie C-109 no formato do schema (patch do dossie), e outbox/resultado.md com: o enunciado como o Lean o imprime (#check), uma tabela dossie-vs-Lean (o que cada simbolo virou, premissas acrescentadas, o que ficou de fora), a saida de `npm run lean:verificar` e `npm run lean:controle` feitos em COPIA do repositorio (o ambiente: `PRIMOS_LEAN_PACKAGES=C:/Users/guilh/lean/primos-lean-piloto/.lake/packages npm run lean:preparar`; build frio leva dezenas de minutos, build quente ~30 s; NAO deixe lean/verificacao.json alterado na arvore real) e as axiomas impressos. Todo .js na outbox precisa de module.exports e if (require.main === module).

LIMITES: nao reclame originalidade nem afirme RH/GRH; nao edite o dossie C-109 nem lean/registro.json na arvore real (o integrador instala, depois do parecer); nao toque em AGENTS.md, validar.js, catraca, tarefas.js, nem em tarefas em curso; nao reescreva bundles; nenhum arquivo fora de research/tarefas/T-329.
