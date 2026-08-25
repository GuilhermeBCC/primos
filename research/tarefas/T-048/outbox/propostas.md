---
id: PROP-T-048
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-25
atualizado_em: 2026-08-25
decidido_por: agente-2
decididas: 7
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Ordem importa: a tarefa 1 e pre-requisito da tarefa 2, e RES-T-048 secao 4.1 mede por que.
Nao ha onde ler *corretamente* "o diretor do lab" hoje: `--ator` e gravado, mas na coluna
`papel` (`labs.js:186`), que e o defeito que M4 mede. Exigir `--ator` distinto do diretor
antes da tarefa 1 seria construir a separacao sobre essa coluna errada.

Nota para quem for encaminhar as oportunidades: `propostas.md` nao tem campo `classe` e
`oportunidades.js criar --tipo defeito` recusa sem `--classe` (OP-291). A classe medida por
quem mediu vai escrita dentro de `porque`, para nao ser escolhida por quem admite.

### tarefa: gravar em lab.md quem dirige o lab

- objetivo: `labs.js` passa a registrar a identidade do ator diretor num campo de `lab.md`, para que exista dado contra o qual conferir separacao no encerramento.
- morte: rodar `labs.js atualizar --lab X --ator agente-9` e reler `lab.md`: se nenhum campo do front matter nomear `agente-9`, a tarefa falhou.
- porque: RES-T-048 secao 4.1 mediu 18 `lab.md` com nove campos cada e zero ocorrencias de `diretor|ator|dirigido_por|responsavel`, e 51 entradas de `lab.log.md` com apenas `arquiteto` (36) e `diretor` (15) na coluna `papel` — nenhuma identidade de ator. `--ator` tem um unico consumidor em `labs.js:186`, e ele escreve no campo de papel, nao no de ator. Sem esta tarefa, o conserto que OP-056 estima como "Pequeno na ferramenta" nao tem contra o que comparar.

### tarefa: encerrar lab exige segundo ator, distinto do diretor

- objetivo: `labs.js encerrar` recusa quando `--ator` e ausente ou igual ao diretor registrado do lab, e segue aceitando quando o ator e distinto.
- morte: rodar `node --test research/tarefas/T-048/outbox/codigo/labs-separacao.test.js`: se qualquer um dos dois blocos "criterio de morte" seguir vermelho, ou se o bloco "segundo ator distinto encerra" virar vermelho, a tarefa falhou.
- porque: RES-T-048 secao 4.2 rodou o criterio pre-registrado e a transicao foi aceita — `agente-1` dirigiu (historico entrada 4) e o mesmo `agente-1` encerrou como `abandonada` (entrada 5), `exit=0`. A secao 4.3 mostra que quatro identidades diferentes, inclusive nenhuma e uma inexistente, produzem o mesmo encerramento, enquanto tres controles do mesmo comando recusam corretamente — a lacuna e especifica, nao e ausencia geral de validacao. A sonda ja existe e ja esta vermelha; esta tarefa e liga-la ao `npm test` junto com o conserto.

### oportunidade: labs.js atualizar grava o lab antes do historico e nao faz rollback, entao encerramento que reporta falha fica gravado sem rastro

- tipo: defeito
- porque: classe plataforma. Medido em RES-T-048 secao 4.4 (M1): num lab sem `lab.log.md`, `labs.js encerrar --desfecho abandonada` imprime `[LABS] historico ausente: ... — use 'criar'` e sai com `exit=1`, e em disco o lab esta `estado_lab: encerrada`, `desfecho: abandonada`, sem nenhum `lab.log.md`. `labs.js:176` grava antes de `labs.js:183` registrar, e o `catch` de `labs.js:225` reporta a falha do registro depois da escrita destrutiva ja ter landado. O ganho e que comando que diz "falhou" pare de ter encerrado um lab; o que se perde ao nao fazer e o proprio rastro — o historico, unico lugar onde uma identidade de ator apareceria, e exatamente o arquivo que nao foi escrito.

### oportunidade: labs.js criar nao pareia lab.log.md, entao todo lab nascido da ferramenta ja nasce no estado que produz o encerramento-fantasma

- tipo: defeito
- porque: classe plataforma. Medido em RES-T-048 secao 4.4 (M3): `labs.js criar` sai com `exit=0` e o `ls` do diretorio devolve so `lab.md`; `labs.js:104` grava apenas o alvo. `historico-de-arquivo.md` secao 1 exige `X.log.md` criado no mesmo ato que `X.md`. Os 18 labs do repositorio escapam so porque nasceram da migracao (`papel: arquiteto`, 36 entradas), nao da ferramenta. Somado ao defeito de atomicidade acima, o proximo lab criado por `labs.js criar` e encerravel com falha declarada e zero registro.

### oportunidade: labs.js encerrar nao e guardado por estado e reencerrar troca o desfecho de quem encerrou primeiro

- tipo: defeito
- porque: classe plataforma. Medido em RES-T-048 secao 4.4 (M2): `agente-2` encerra como `resolvida` (`exit=0`), e em seguida `agente-1` roda `encerrar --desfecho abandonada` no mesmo lab com `exit=0` e `desfecho: abandonada`. Um lab resolvido vira abandonado sem recusa. O proprio `labs.js:209` diz que os dois desfechos "contam a mesma coisa no indice e significam coisas opostas para quem for reabrir". Na secao 4.2 o lab tambem saiu de `suspensa` direto para `encerrada` sem guarda de transicao.

### oportunidade: o bundle de T-048 congelou labs.js sem os tres modulos que ele exige para carregar, e o criterio de morte da tarefa e de execucao

- tipo: defeito
- porque: classe plataforma. Medido em RES-T-048 secao 1: `bundle/prova-contexto.md` lista `research/ferramentas/labs.js` como unico arquivo de `ferramentas/`, e `labs.js:25-27` exige `historico.js`, `metadata.js` e `tarefas.js`. O criterio de morte manda RODAR `labs.js encerrar`; com o bundle sozinho ele nao carrega, e o criterio e inexecutavel. Nesta rodada a resolucao foi mecanica (copiar `research/ferramentas/*.js` para uma raiz descartavel), mas montagem que entrega ferramenta sem as dependencias dela transforma criterio de execucao em criterio de leitura, e o executor seguinte pode nao notar. O ganho e o montador fechar transitivamente os `require` do que congela.

### oportunidade: a coluna origem do historico de lab e o literal "labs.js atualizar" mesmo quando o comando foi encerrar

- tipo: defeito
- porque: classe plataforma, severidade menor. Medido em RES-T-048 secao 4.4 (M4): `labs.js:187` grava `origem: "labs.js atualizar"` para todos os caminhos, entao no log o encerramento de um lab — a transicao destrutiva — e indistinguivel de uma edicao de campo qualquer, salvo lendo a lista de campos dentro do `motivo`. Na mesma medicao, `research/labs/caminho-b/lab.log.md` entrada 2 traz `| 2 | undefined |` na coluna `data`. O que se perde ao nao fazer e a auditabilidade do encerramento pelo proprio registro que existe para audita-lo.

## Decisão de agente-2 em 2026-08-25

- **criada** `T-110` — gravar em lab.md quem dirige o lab
- **criada** `T-111` — encerrar lab exige segundo ator, distinto do diretor
- **recusada** 3 (labs.js atualizar grava o lab antes do historico e nao faz rollback, entao encerramento que reporta falha fica gravado sem rastro): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (labs.js criar nao pareia lab.log.md, entao todo lab nascido da ferramenta ja nasce no estado que produz o encerramento-fantasma): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 5 (labs.js encerrar nao e guardado por estado e reencerrar troca o desfecho de quem encerrou primeiro): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 6 (o bundle de T-048 congelou labs.js sem os tres modulos que ele exige para carregar, e o criterio de morte da tarefa e de execucao): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 7 (a coluna origem do historico de lab e o literal "labs.js atualizar" mesmo quando o comando foi encerrar): encaminhar por 'node research/ferramentas/oportunidades.js criar'
