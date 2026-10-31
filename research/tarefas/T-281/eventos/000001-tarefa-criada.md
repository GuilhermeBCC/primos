---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-31T22:28:48.086Z
atualizado_em: 2026-10-31T22:28:48.086Z
id: 0b741d93-d9d1-4232-872d-08acee7ba15f
evento_id: 0b741d93-d9d1-4232-872d-08acee7ba15f
tarefa_id: T-281
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-10-31T22:28:48.086Z
hash_anterior: null
hash: 0c3f831d60b77aa16a6c8666172171cddd038c07c513ba76555f879b3ef823f5
titulo: pareceresEm varre research/ inteira a cada chamada (T-279)
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: Falha se, medido isoladamente, o tempo por chamada de `pareceresEm` for menor que 100 ms ou o indice nao reduzir o tempo total de `medir_t279.js` em pelo menos metade; limiares propostos.  REFORMULADO pelo planejador em 2026-10-31 (texto original acima, verbatim; o limiar de 100 ms e o de "metade" foram mantidos). PRE-REGISTRO: os limiares abaixo sao congelados com sha256 antes de o executor tocar `research/ferramentas/revisao-critica.js`, e nao sao ajustados depois. Escopo: mudanca de ferramenta com saida identica; a tarefa NAO muda assinatura exportada, nem o valor devolvido por `pareceresEm`, `pareceresDe`, `bloqueios`, e fica confinada a `research/ferramentas/revisao-critica.js` e a um teste novo (se tocar `tarefas.js`, preserva as duas linhas ancoradas por `catraca-normativa.js`). Medida: tempo de parede em ms, em um snapshot declarado (copia por `git archive` de um commit, a mesma para antes e depois), versao antiga e versao nova executadas intercaladas, 5 repeticoes cada, mediana; a maquina nao e quiescente (ha agendas autonomas na mesma maquina), por isso so vale a razao antes/depois dentro da mesma sessao, e nunca um tempo absoluto de outra sessao. Carga: K = 20 chamadas consecutivas de `pareceresEm` com alvos distintos no mesmo processo. A tarefa FALHA (resultado valido) se qualquer uma ocorrer: (1) uma chamada isolada em processo novo (mediana de 5) levar menos de 100 ms na versao antiga, caso em que nao ha custo a reduzir; (2) a saida da versao nova nao for byte a byte igual a da antiga (`JSON.stringify` do retorno, para os 20 alvos e para os cenarios do teste novo) em QUALQUER caso; (3) a mediana do tempo total das K = 20 chamadas na versao nova nao for pelo menos 50% menor que na antiga (razao nova/antiga acima de 0,50); (4) a chamada isolada em processo novo (mediana de 5) ficar mais de 10% mais lenta que na antiga; (5) o teste novo de regressao nao falhar contra uma variante deliberadamente defeituosa com indice sem invalidacao (parecer criado, alterado ou removido depois da primeira varredura no mesmo processo), que o executor constroi e declara; (6) `npm test` ou `npm run research:preflight` ficarem piores que antes da mudanca, medidos no mesmo commit base. Medicao antes/depois com comando e saida no resultado.
objetivo_sha256: 03357cff63fec6044547e737d66d51617704eebbfa1ddddd6c66b7acf4823d6a
instrucoes_sha256: 6e48abb78af2b94b2e9c7812f8834f19f194c89e097d1331766d502faceafc02
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
