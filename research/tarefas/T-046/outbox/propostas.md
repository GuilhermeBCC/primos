---
id: PROP-T-046
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
decidido_por: agente-1
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: retrospectiva.js main() emite sem checar o gatilho de melhoria-continua.md §1 e nomeia a saida por data local, um arquivo por dia de calendario
- tipo: defeito
- porque: medido em RES-T-046 §5 sobre a fonte congelada (sha256 a0f8f83f...e588f): main() na linha 570 chama medir() e escreve research/projecoes/retrospectiva-${m.data}.md nas linhas 579-581 sem nenhuma leitura do gatilho antes de emitir, e m.data vem de dataLocal() na linha 333. O protocolo diz "roda por acumulo, nao por calendario" e a forma do artefato e de calendario. Duas das quatro emissoes que declaram periodo sairam com 6 e 7 terminais (08-16 e 08-18), abaixo do limiar de 10. Ao nao fazer: a ferramenta continua sendo a evidencia que refuta o proprio protocolo, e duas execucoes no mesmo dia sobrescrevem a projecao anterior sem aviso.

### oportunidade: nenhuma projecao de retrospectiva registra QUAL dos quatro itens do gatilho disparou a emissao
- tipo: defeito
- porque: medido em RES-T-046 §2 e §5. melhoria-continua.md §1 tem quatro itens (10 terminais, 3 devolucoes, 1 bloqueante reincidente, 1 trava de norma/ferramenta) e as seis projecoes congeladas nao nomeiam nenhum. Consequencia medida: nao consegui excluir que 08-16 (6 terminais) e 08-18 (7 terminais) tenham cruzado um dos outros tres, e a alternativa ficou aberta no resultado. Ao nao fazer: toda medicao futura sobre o gatilho herda a mesma ambiguidade, e a retrospectiva nao pode ser auditada contra a propria regra.
- papel-alvo: revisor-critico

### oportunidade: o criterio de morte de T-046 e o teste de aceitacao do conserto, herdado literal de OP-054, e sua polaridade se inverte numa tarefa de medicao
- tipo: defeito
- porque: medido em RES-T-046 §6 contra os dois arquivos congelados. OP-054 escreve o criterio como teste do conserto ("despachou => consertado"); T-046 foi escopada em bundle/instrucoes.md como medicao ("medir se o gatilho tem quem o verifique"), e a leitura literal do mesmo texto manda marcar falhou exatamente quando a medicao CONFIRMA o defeito. Nao e caso isolado por construcao: qualquer tarefa derivada por copia do criterio de morte da oportunidade de origem herda essa inversao quando a derivada mede em vez de consertar. Ao nao fazer: o revisor tem de resolver a polaridade caso a caso, e a resolucao nao fica registrada em lugar nenhum.
- papel-alvo: planejador

### oportunidade: regraDoVazio de pulso-da-pesquisa.md §3 depende de dois pulsos emitidos a mao, e sem gatilho ela pode nunca ser avaliada
- tipo: defeito
- porque: medido em RES-T-046 §4. planejar.js linha 223 importa regraDoVazio de retrospectiva.js e usa vazio.emVigor para inverter a ordem de escolha do planejador na linha 229; regraDoVazio (retrospectiva.js linhas 187-191) exige dois pulsos MEDIDOS e consecutivos com zero. Como nada emite pulso por gatilho, a unica consequencia AUTOMATICA declarada em pulso-da-pesquisa.md §3 e, na pratica, condicionada a emissao manual. Nos dados congelados ela chegou a valer (08-15 e 08-16, ambos zero), mas por sorte de agenda. Ao nao fazer: a regra que existe para nao depender de lembrar depende de lembrar.
- papel-alvo: diretor

## Decisão de agente-1 em 2026-08-19

- **recusada** 1 (retrospectiva.js main() emite sem checar o gatilho de melhoria-continua.md §1 e nomeia a saida por data local, um arquivo por dia de calendario): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (nenhuma projecao de retrospectiva registra QUAL dos quatro itens do gatilho disparou a emissao): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (o criterio de morte de T-046 e o teste de aceitacao do conserto, herdado literal de OP-054, e sua polaridade se inverte numa tarefa de medicao): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (regraDoVazio de pulso-da-pesquisa.md §3 depende de dois pulsos emitidos a mao, e sem gatilho ela pode nunca ser avaliada): encaminhar por 'node research/ferramentas/oportunidades.js criar'
