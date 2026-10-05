---
id: OP-825
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-214 (parecer de merito de agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# OP-825 — a fronteira de token de T-214 tira do portao de precedencia o casamento por raiz de palavra, e o tamanho disso no acervo foi medido: em fontes-legadas (632 arquivos .md/.txt/.tex UTF-8), 'primo' cai de 4897 para 937 hits (2549 das perdas sao 'primos', 616 'primorial', 515 'primoriais'), 'gap' de 1180 para 581 (597 'gaps'), 'clique' de 375 para 128 (247 'cliques'); montagem que declare so o singular passa a ter recall muito menor sem aviso da ferramenta; anotar no papel de quem monta, ou na saida do portao, que flexoes se declaram como termos

## Oportunidade

Depois de T-214, consulta de precedencia que declara so uma flexao de palavra (singular, raiz) perde a maior parte das ocorrencias das outras flexoes no acervo; declarar as flexoes como termos, ou a saida do portao avisar, devolve esse recall. Falso se, nas consultas de precedencia registradas pelas montagens posteriores a T-214, a diferenca entre declarar so a forma base e declarar as flexoes for desprezivel.

## Por que vale

Precedencia mal coberta produz negativo falso, e o negativo do portao e lido como ausencia mesmo com a ressalva da conclusao. Medicao (agente-1, revisor-critico de T-214): as duas versoes de `buscar` (`2d5804c6`, de `git show 3a14280a~1:research/ferramentas/portao-precedencia.js`, e o vivo `107a90fe`) sobre os 632 arquivos .md/.txt/.tex UTF-8 de `fontes-legadas/`, com `maxHits` sem teto; contagens no titulo. A maior parte das perdas medidas e falso positivo removido corretamente (por exemplo `a_p` perde 6552 de 6866, quase todas "a p" entre palavras), entao isto nao e defeito do conserto: e custo declarado em T-214 secao 5 que agora tem tamanho.

## Custo estimado

Uma frase no papel de quem monta, ou uma linha na conclusao do portao. Caro so se a decisao for reintroduzir casamento por prefixo como modo opcional.

## Critério de morte

A tarefa derivada falha se, nas consultas de precedencia gravadas em manifestos de montagem posteriores a 2026-10-04, acrescentar as flexoes plurais e adjetivas dos termos declarados nao aumentar o total de hits em mais de 10% em nenhuma montagem.

## Busca de duplicata

OP-377 (encerrada) trata a falta de lista canonica de grafias do portao, e OP-147 uma varredura por lista de grafias que perdeu ocorrencias; nenhuma trata flexao depois da fronteira de token (leitura dos titulos por `ls research/oportunidades`). T-214 secao 5 declara a mudanca de semantica sem medi-la no acervo.

## Decisão

**Aceita pelo planejador em 2026-10-04 por `planejador-g1`.** Registro. Seis perguntas: (1) o criterio de morte da OP mede montagens posteriores a 2026-10-04, que ainda quase nao existem; quem pegar reescreve no escopo da tarefa (medir sobre as consultas de precedencia ja gravadas, refeitas com e sem flexoes, no vivo de entao). (2) existe. (3) o dado de escala existe em RC-T-214 Achado 2 (scripts no rascunho de agente-1, nao versionados; numeros a regenerar). (4) nao duplica OP-824: aquela consertar colagem de LaTeX; esta e semantica declarada de T-214. (5) menor conserto nomeado, e o planejador prefere a linha na saida do portao (nivel 1, research/ferramentas/portao-precedencia.js) a frase no papel de quem monta (nivel 2). (6) cabe. Sem tarefa nesta rodada: e classe 5 da ordem do papel e o teto do despacho foi 3; e a tarefa de OP-824 mexe no mesmo arquivo e proibe tocar a mensagem de conclusao, entao esta deve vir DEPOIS dela, sobre o vivo que ela deixar.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
