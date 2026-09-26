---
id: bundle:4bc8bc80-256e-4376-a48b-b873e40463d7:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:4bc8bc80-256e-4376-a48b-b873e40463d7
---

# Instrucoes

Nova volta de T-076 (conserto de OP-257). Escopo vinculante: reescopo do diretor no evento 000016 (agente-1, 2026-09-26T00:44:01Z). Motivo integral do evento, citado verbatim:

> Reescopo do diretor. Causas medidas agora: OP-420 encerrada (grep '^estado:' = encerrada; conserto de OP-157 tirou a parede de tarefa_sha256 na reentrada); RC-T-076 resolvida (grep '^estado:' = resolvida) e pareceres_bloqueantes da ordem = []; resta OP-257 (aceita), cujo conserto e o deadlock que a propria triagem de 2026-08-31 nomeou: outbox de tarefa bloqueada so muda numa nova volta, e bloqueada so sai por reescopo. Nao cancelo: a medicao (ramo 1 do criterio de morte disparou, 9 e 16 assinaturas > 8; ramo 2 nao, 0 violacoes) foi reproduzida por RC-T-076 e morreria sem chegar ao rito por uma linha. Escopo da nova volta, e so ele: (1) OP-257 — recuar outbox/resultado.md:358 ('O vizinho nunca testou o quociente', grep -n confirma linha 358, sha256 do arquivo 4db970cf0e77 inalterado desde 2026-08-20) para afirmacao sobre os tres arquivos congelados no bundle, e declarar ao lado a profundidade de leitura; grep -c '[LIDO' na entrega = 0 hoje. O LOG.md de 900.264 B que a frase cobria nao existe mais (find fontes-legadas/labs/sato_tate_vertical_cliques -iname 'LOG*' = 0 de 293 arquivos), entao ler o corpo nao e rota: so o recuo e. Morte do conserto = criterio de OP-257 (zero afirmacoes de ausencia sobre o lab vizinho sem marcador ou alem dos tres arquivos). (2) opcional, sem bloquear: achados 2 (maior) e 3 (menor) de RC-T-076, que seguem sem conserto. NAO remedir nem reinterpretar os numeros da secao de resultado; NAO promover claim. Precedente de forma: T-080 evento 000018.

Entrada a editar: `outbox/resultado.md` vivo da tarefa; a copia congelada em `arquivos/research/tarefas/T-076/outbox/resultado.md` (sha256 4db970cf0e77..., o mesmo que o evento 000016 cita) e o estado anterior, contra o qual a edicao se compara. O parecer que delimita o conserto e `RC-T-076` (estado: resolvida; achado 1 bloqueante e o objeto; achados 2 maior e 3 menor sao opcionais). `OP-257` traz o criterio de morte do conserto.

Os tres arquivos a que a afirmacao deve ser recuada sao os tres congelados no bundle da volta de 2026-08-20 (`validacao_perfil_valores_orbitas_A.py`, `validacao_orbitas_par_misto_MA.py`, `pesquisa/estado.md` do lab `sato_tate_vertical_cliques`). Nesta montagem so `pesquisa/estado.md` entra congelado (via `fontes-legadas/`); as duas validacoes .py nao sao origem declarada em `fontes-legadas/` e ficam em Exclusoes com o motivo — a medicao sobre elas que sustenta o recuo e a de RC-T-076 achado 1 (grep em tres arquivos, 4 linhas, nenhuma sobre o quociente), congelado aqui. O conserto recua redacao; nao pede reler as .py.

Criterios de aceitacao — medir no arquivo final, nao concordar com esta instrucao:

1. OP-257: reler o `outbox/resultado.md` final e varrer as grafias do criterio de morte de OP-257 ("nunca testou", "nao trata", "nao cita", "nao cobre", "o vizinho nao", com e sem acento) com `research/ferramentas/busca-literal.js` e controle positivo (por exemplo a frase original na copia congelada); publicar o comando e a contagem. Toda afirmacao de ausencia sobre `sato_tate_vertical_cliques` que sobrar tem de ter escopo ate os tres arquivos e marcador de profundidade de leitura ao lado.
2. Nenhuma medicao, tabela, sha256, comando ou conclusao das secoes de resultado muda (evento 000016: NAO remedir nem reinterpretar). Se a edicao tocar algo alem da linha 358 e dos marcadores, declarar e justificar. Achados 2 e 3 de RC-T-076 sao opcionais: se o executor os tocar, declara que o fez e por que.
3. O executor nao julga nem resolve parecer; nao promove claim; nao escreve em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md` -> `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md` (sha256 `640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
