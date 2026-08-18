---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-18T03:52:57.121Z
atualizado_em: 2026-08-18T03:52:57.121Z
id: e641e953-8bd1-4ecd-b6f6-9f86d43313df
evento_id: e641e953-8bd1-4ecd-b6f6-9f86d43313df
tarefa_id: T-056
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-18T03:52:57.121Z
hash_anterior: eb13dea99369c74f5de76f3422d1e03379aa5b37c710797448165c307ec01dcf
hash: 09c2fa441760a7c6d48309de15886469b97cd10253a47f1e4794fd3ead7a9a9c
estado_anterior: em_conformidade
estado_destino: resultado_entregue
motivo: devolucao por defeito formal (revisor-integrador, saida return_for_formal_fix): checagens 5 (consistencia) e 7 (linguagem epistemologica) reprovam, e conferi as tres por leitura propria do fonte congelado, nao por confianca no parecer. (a) resultado.md 3.2 afirma que m2_generic_run.cpp:79 e 'o unico lugar dos tres programas onde dois residuos se multiplicam fora de i128'; sed -n nas linhas 39, 48 e 73 mostra (a*a)%p, (4*a*a*a+27*b*b)%p e o homologo em main, todos produto de residuos em i64 puro — a palavra 'unico' e falsa, ainda que os sitios sejam exatos por magnitude; (b) 3.3 justifica a seguranca de double com 'produz falha em achar, nao resposta errada em silencio, e psiE:105 preve o fallback', e compute_ap_fast (linhas 102-131) tem quatro 'return 0', dos quais 103 e o a_p legitimo dos inertes (declarado em psiE:11) e 105, 124 e 130 sao falha — as tres caem em psiE += ap*logp; S1 += ap; total++ como o zero legitimo, sem contador de falha na saida, logo o codigo citado refuta a frase; (c) 5 conclui que a medicao 'elimina uma duvida sobre o instrumento' quando o medido foi o fonte como congelado, e 0/3.1 estavam corretamente escopados em 'os tres programas congelados' — a conclusao excede a evidencia so nessa frase. Defeito FORMAL pelo papel secao 3: nao consome tentativa cientifica, nao e evidencia contra a hipotese, e o conserto e reescrita de tres frases ja redigidas em RC-T-056 'Menor conserto' 1-3, sem medicao nova. O que NAO esta em questao e nao deve ser refeito: bundle integro (conferi os 42 digests de prova-contexto.md um a um, zero divergencia), cadeia de 9 eventos integra (tarefas.js verify ok), citacoes verbatim de psiE:24, fast:12 e generic:12/14 exatas, decisao do criterio de morte pela 1a clausula de pe, R1 sustentado, e nada promovido ou retratado. RC-T-056 e maior e nao bloqueante: nao ha porta barrando, esta e escolha de rito minha para nao fazer do parecer um carimbo.
ator: agente-3
---

# Evento 000010 — tarefa.transicao

## Motivo

devolucao por defeito formal (revisor-integrador, saida return_for_formal_fix): checagens 5 (consistencia) e 7 (linguagem epistemologica) reprovam, e conferi as tres por leitura propria do fonte congelado, nao por confianca no parecer. (a) resultado.md 3.2 afirma que m2_generic_run.cpp:79 e 'o unico lugar dos tres programas onde dois residuos se multiplicam fora de i128'; sed -n nas linhas 39, 48 e 73 mostra (a*a)%p, (4*a*a*a+27*b*b)%p e o homologo em main, todos produto de residuos em i64 puro — a palavra 'unico' e falsa, ainda que os sitios sejam exatos por magnitude; (b) 3.3 justifica a seguranca de double com 'produz falha em achar, nao resposta errada em silencio, e psiE:105 preve o fallback', e compute_ap_fast (linhas 102-131) tem quatro 'return 0', dos quais 103 e o a_p legitimo dos inertes (declarado em psiE:11) e 105, 124 e 130 sao falha — as tres caem em psiE += ap*logp; S1 += ap; total++ como o zero legitimo, sem contador de falha na saida, logo o codigo citado refuta a frase; (c) 5 conclui que a medicao 'elimina uma duvida sobre o instrumento' quando o medido foi o fonte como congelado, e 0/3.1 estavam corretamente escopados em 'os tres programas congelados' — a conclusao excede a evidencia so nessa frase. Defeito FORMAL pelo papel secao 3: nao consome tentativa cientifica, nao e evidencia contra a hipotese, e o conserto e reescrita de tres frases ja redigidas em RC-T-056 'Menor conserto' 1-3, sem medicao nova. O que NAO esta em questao e nao deve ser refeito: bundle integro (conferi os 42 digests de prova-contexto.md um a um, zero divergencia), cadeia de 9 eventos integra (tarefas.js verify ok), citacoes verbatim de psiE:24, fast:12 e generic:12/14 exatas, decisao do criterio de morte pela 1a clausula de pe, R1 sustentado, e nada promovido ou retratado. RC-T-056 e maior e nao bloqueante: nao ha porta barrando, esta e escolha de rito minha para nao fazer do parecer um carimbo.
