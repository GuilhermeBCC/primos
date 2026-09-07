---
id: RES-T-170
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-170
papel: agente-cientifico
ator: agente-2
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# T-170 — instalacao do estado `sem_desfecho` na maquina de oportunidades

## 0. Pre-registro, congelado dentro de `montando_contexto`, antes de tocar em codigo

Escrito em **2026-09-07T20:23Z**, com a tarefa em `montando_contexto` e o bundle ja congelado
(`manifesto-montagem.md`, `bundle_id` de `montar-contexto.js build`). Nenhum arquivo fora de
`research/tarefas/T-170/` tinha sido tocado quando esta secao foi escrita.

### Hipotese

Se a lista canonica de estados de oportunidade ganhar um sexto valor para "a tarefa derivada
terminou e nada resolveu a oportunidade", **e** cada superficie que hoje divide estado em
vivo/caido for classificada explicitamente em vez de herdar por omissao, entao uma oportunidade
nesse estado deixa de ser descrita por afirmacao falsa (`em_tarefa` = "tem tarefa a caminho")
sem passar a ser candidata da triagem — porque a triagem ja recusa tudo que nao e `aberta` nem
`aceita` (`planejar.js:224`), e o laco de recriacao que `DEC-006` §2 teme depende exatamente
dessa porta.

### Predicoes, uma por peca

1. **P1 (inventario).** A varredura por tres ou mais grafias devolve **mais de 5** superficies
   que enumeram ou classificam estado de oportunidade — os 4 pontos de `DEC-006` §4, mais
   `research/testes/painel.test.js`, mais pelo menos as duas pistas ja levantadas
   (`oportunidades.js:280` e `:533`);
2. **P2 (validador).** Antes do conserto, um documento de oportunidade com `estado:
   sem_desfecho` e **recusado** por `validar.js` (`estado de oportunidade invalido`); depois,
   aceito;
3. **P3 (despertar).** Antes do conserto, uma tarefa bloqueada por OP em `sem_desfecho` recebe
   de `porqueDaBloqueada` a frase **"nao foi localizada em research/oportunidades"** — falsa,
   porque o arquivo esta la e foi lido. Depois, recebe frase que (a) nao afirma tarefa a
   caminho e (b) nao afirma que a OP nao foi localizada, mantendo `caiu === false`;
4. **P4 (triagem).** Em ambos os lados, `triar()` recusa a OP em `sem_desfecho` com
   `estado '...' nao e candidato` — a porta que mantem o laco fechado nao depende do conserto e
   nao pode ser afrouxada por ele;
5. **P5 (ato com rastro).** Depois do conserto existe um comando que move a OP e escreve
   historico, no molde de `encerrarOportunidade`; antes do conserto ele nao existe.

### Criterio de sucesso

Apoiada se: P1 devolver >= 5 superficies com grafias declaradas; P2 e P3 mostrarem **as duas
saidas** (reprova antes, passa depois) no mesmo teste; P4 der o mesmo resultado nos dois lados;
e `npm test` fechar com `fail 0` e saida 0.

### Criterio de morte, herdado verbatim do contrato

Os seis gatilhos de `criterio_de_morte` de `research/tarefas/T-170/tarefa.md`. Em particular:
teste que passa dos dois lados reprova; inventario de 4 ou menos reprova; selar o nome reprova;
mudar o `estado` de qualquer oportunidade existente reprova.

### Rigor pretendido

R2 — medicao propria, reprodutivel por comando, sobre a arvore de hoje; sem faixa de dados
externa e sem controle historico independente.

### O que ja esta declarado ANTES de medir, para nao virar racionalizacao depois

- **O nome `sem_desfecho` e o que a implementacao usa, e nao o que ela sela.** A secao 3 entrega
  o criterio e as alternativas; quem sela e o dono;
- **nao instalo gancho automatico.** A razao esta na secao 6 e foi escrita antes de comecar:
  gancho exige o conserto zero de vinculo (B2) primeiro e faz `tarefas.js` escrever em
  `research/oportunidades/`, que e acoplamento novo. As duas coisas sao decisao aberta em
  `DEC-006` §6d/§6e;
- **nao movo o estado de nenhuma oportunidade**, `OP-651` inclusive.

## 1. Linha de base, medida antes de editar

Preenchido na secao 2 em diante, com hora carimbada por comando.
