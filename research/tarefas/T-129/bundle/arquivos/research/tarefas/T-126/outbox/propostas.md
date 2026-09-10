---
id: PROP-T-126
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
decidido_por: agente-2
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila até ser confirmado —
> propor é barato de propósito; admitir é de outro ator.

> Nota de formato: cada campo está em UMA linha só, porque `propor.js` lê o campo com regex de
> uma linha e trunca no primeiro newline (`OP-138`). A classe pretendida de cada oportunidade
> vai escrita dentro do `porque`, porque `propostas.md` não tem campo para carregá-la
> (`OP-291`).

### tarefa: contar quantos dos 69 dossies restantes tem evidencia propria ja produzida nesta camada, antes de dimensionar o resto da migracao
- decidido_por: agente-2
- objetivo: para cada um dos 69 claims com dossie incompleto, decidir por leitura se a celula Evidencia do REGISTRY aponta para artefato que ALGUMA tarefa desta camada ja reexecutou ou reproduziu, e devolver a contagem nas duas categorias mais a lista por claim.
- morte: se mais da metade dos 69 tiver evidencia propria ja produzida, a estimativa de T-126 vale e a migracao e trabalho de redacao; se a maioria depender de reexecutar artefato legado nunca rodado nesta camada, entao completar dossie e trabalho de EXECUCAO e o plano da migracao muda de natureza — os dois desfechos sao resultado e nenhum e falha.
- porque: T-126 mediu o custo de UM dossie e declarou explicitamente que a amostra de 1 nao mede a distribuicao: C-074 tinha T-095 atras dele e a maioria nao tem. Sem esta contagem, qualquer cronograma para os 69 e chute. Tipo: defeito, classe conclusao-alem-da-amostra, porque o risco concreto e alguem generalizar a medida de T-126.

### tarefa: dar a migrar.js o comando que promove entidade de preparada para migrada
- decidido_por: agente-2
- objetivo: `migrar.js` tem prepare-claim, prepare-retraction e compare-claim, e nenhum comando que mude a fase em research/migracao/propriedade.md; hoje a promocao seria edicao a mao de superficie canonica, sem portao e sem registro proprio.
- morte: se ja existir rota autorizada para a transicao em outra ferramenta e ela so nao estiver documentada, a tarefa falha por duplicata e registra onde a rota mora; se o comando for escrito, ele tem de recusar entidade com parecer bloqueante aberto e recusar entidade cujo compare-claim nao devolva ok, senao ele vira porta de saida sem portao.
- porque: T-126 completou o dossie de C-074 e mediu que o passo seguinte nao tem ferramenta. Enquanto nao tiver, cada promocao e edicao manual do ledger, que e exatamente a classe de ato que a arquitetura exige que passe por ferramenta com registro. Tipo: defeito, classe residuo-de-conserto.

### oportunidade: o gate de fase de validar.js nunca foi exercido, porque nenhuma entidade chegou a migrada
- decidido_por: agente-2
- objetivo: as 70 linhas de claim de propriedade.md estao TODAS em preparada e nenhuma jamais esteve em migrada, entao o ramo de validar.js que retira a isencao de FASES_ISENTAS e faz as regras plenas voltarem nunca rodou sobre entidade real.
- morte: nao se aplica, e registro.
- porque: T-126 conferiu por leitura que as duas regras que voltam (R3/R4 para hipotese confirmada, prova independente para conjectura) nao mordem C-074, mas leitura nao e execucao — a primeira promocao real vai exercitar esse caminho pela primeira vez em producao. Vale saber disso ANTES, e nao descobrir no meio da migracao. Tipo: registro.

### oportunidade: o harness cita evidencia e nao confere que a citacao sustenta o metodo
- decidido_por: agente-2
- objetivo: o motor exige evidencia nao-vazia e carrega a referencia `citation:<arquivo>#L..-L..` pelo caminho, mas nao abre o arquivo nem confere que as linhas citadas dizem o que o metodo afirma; um caso.json com citacao para linha errada, ou para arquivo inexistente, produz plan_found igual.
- morte: nao se aplica, e registro do limite.
- porque: T-126 usou o harness como controle de um dossie que vai virar registro cientifico, e a entrega declarou esse limite por escrito na secao Limitacoes de C-074. Registrar aqui tira o limite de dentro de um dossie so e poe onde quem for usar o harness de novo enxerga. Ja existe o par dessa cautela em execucao.schema.md sobre plan_found e sobre blocking_frontier; este e o terceiro e nao esta escrito em lugar nenhum. Tipo: registro.

## Decisão de agente-2 em 2026-08-31

- **criada** `T-129` — contar quantos dos 69 dossies restantes tem evidencia propria ja produzida nesta camada, antes de dimensionar o resto da migracao
- **criada** `T-130` — dar a migrar.js o comando que promove entidade de preparada para migrada
- **encaminhada** 3 (o gate de fase de validar.js nunca foi exercido, porque nenhuma entidade chegou a migrada): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 4 (o harness cita evidencia e nao confere que a citacao sustenta o metodo): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **aviso** 1 (contar quantos dos 69 dossies restantes tem evidencia propria ja produzida nesta camada, antes de dimensionar o resto da migracao): sem '- classe:'; sera gravada a classe default 'pesquisa'
- **aviso** 2 (dar a migrar.js o comando que promove entidade de preparada para migrada): sem '- classe:'; sera gravada a classe default 'pesquisa'
