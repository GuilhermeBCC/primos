---
id: PROP-T-231
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-11
atualizado_em: 2026-10-11
decidido_por: critico-T231-s1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: licenca de redistribuicao dos textos de openai/math em fontes-t225/ nao conferida
- decidido_por: critico-T231-s1
- tipo: defeito
- classe: passivo-cientifico
- porque: `fontes-t225/openai-math/integral/` guarda 10 textos integrais de PDFs (2477564 B, inventario do bundle de T-231) rastreados no Git (`git ls-files fontes-t225 | wc -l` = 50 na montagem), e o README congelado de openai/math nao declara licenca (`grep -c -i -E "licen|copyright|all rights|creative commons|cc[- ]by"` = 0, controle `lean` = 2). T-226 deixou integrais fora do repositorio por esse motivo; T-231 nao apaga nada (tarefa.md proibe apagar sem copia conforme) e so registra `licenca: nao_verificada` nos sidecars. Falta baixar o LICENSE do commit fd4aeeb2 e decidir — decisao do dono — se os integrais ficam, saem do historico ou viram so sha256 + comando de regeneracao. Nao fazer: o repositorio pode estar redistribuindo texto sem permissao.

### oportunidade: porta "nascido no repositorio" de montar-contexto.js aceita fonte sem cabecalho
- decidido_por: critico-T231-s1
- tipo: defeito
- classe: nao-classificada
- porque: OP-881 nasceu porque a etapa 0 de T-225 criou `fontes-t225/` pela porta "nascido no repositorio" sem nenhuma exigencia de cabecalho. O candidato de `validar.js` de T-231 faz o portao reprovar qualquer `fontes-tNNN/` sem cabecalho, mas so DEPOIS de o bundle congelado ja citar os arquivos; a porta continua aceitando qualquer caminho fora das raizes proibidas (e qualquer nome de diretorio, nao so `fontes-tNNN`). Exigir sidecar/front matter na porta, ou restringir a porta a `research/tarefas/T-NNN/fontes-externas/`, fecha o defeito na origem. Mudanca de ferramenta do fluxo: precisa de tarefa propria.

### oportunidade: FONTES-E-ESCRITA.md 2 nao tem classe para copia de fonte externa
- decidido_por: critico-T231-s1
- tipo: registro
- porque: ha tres convencoes vivas para fonte externa (`research/evidencias/externas/` para registro canonico, `research/tarefas/T-NNN/fontes-externas/` em T-079/T-080/T-226/T-229, e `fontes-t225/` na raiz, mantido por T-231 porque mover quebraria sete consumidores de outbox concluida e os bytes citados por linha). A norma nao nomeia nenhuma, nem diz qual usar daqui para frente; o proximo executor escolhe de novo. Norma e do dono/arquiteto: registrar, nao decidir.

## Decisão de critico-T231-s1 em 2026-10-11

- **encaminhada** 1 (licenca de redistribuicao dos textos de openai/math em fontes-t225/ nao conferida): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 2 (porta "nascido no repositorio" de montar-contexto.js aceita fonte sem cabecalho): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 3 (FONTES-E-ESCRITA.md 2 nao tem classe para copia de fonte externa): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
