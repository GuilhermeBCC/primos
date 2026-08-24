---
id: OP-195
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-067 (RC-T-067, revisor-critico agente-2)
papel_alvo: revisor-integrador
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-195 — revisor-critico.md secao 8 da ao integrador tres saidas e a maquina de estados implementa duas: "devolve a entrega" nao tem estado, e parecer bloqueante cujo conserto e textual so pode sair por bloqueada

## Oportunidade

<!-- uma frase falseável -->

`revisor-critico.md` §8 declara três saídas para o integrador diante de um parecer — *"aceita o
parecer, devolve a entrega, ou rejeita (`falhou`) com motivo escrito"* — e `tarefas.js` implementa
duas: `em_conformidade` e `falhou`. **"Devolve a entrega" não tem estado**, e um parecer bloqueante
cujo menor conserto é textual não tem saída que corresponda ao conserto que ele pede.

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

**Medido em ato, 2026-08-19, em `T-067`.** `RC-T-067` é `bloqueante` e o seu `## Menor conserto`
pede reescrita de escopo de quatro passagens do `resultado.md`, **sem rodar nada**. As transições
que `NEXT` oferece a partir de `em_revisao` são:

```
em_revisao -> em_conformidade   barrada pela porta PARECER_BLOQUEANTE_ABERTO
em_revisao -> falhou            merito reprovado, TERMINAL — nao e o caso: os 14 numeros
                                que o parecer recomputou batem todos
em_revisao -> cancelada         TERMINAL
em_revisao -> bloqueada         saidas: contexto_pendente (remonta do zero) ou cancelada
```

Nenhuma delas é *"o executor corrige quatro parágrafos e a entrega segue"*. Usei `bloqueada`,
que é o que o comentário de `tarefas.js` linhas 63-70 prescreve para parecer bloqueante (`OP-081`,
medido em `T-038`) — mas ela sai por `contexto_pendente`, que **remonta o bundle do zero**. O custo
concreto: um bundle de 47 fontes e 334 444 B, mais uma execução de `~2,4 h` de CPU medida entre as
seções 8, 7.1 e 10.4, seriam refeitos para consertar texto que o parecer já escreveu onde está.

O ganho concreto é uma quinta aresta — algo como `em_revisao -> resultado_entregue` sob parecer
aberto — que devolva a entrega ao executor com o bundle e a outbox intactos, ou, se a decisão for
que essa saída não deve existir, a correção de `revisor-critico.md` §8 para parar de prometê-la.
O que se perde ao não decidir: todo parecer bloqueante de conserto textual paga preço de
remontagem, e o crítico é empurrado a rebaixar a severidade para `maior` a fim de não impor esse
preço — que é exatamente a pressão que o próprio §8 tenta impedir ao escrever *"o integrador não
pode rebaixar severidade"*.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

Baixo em código: uma aresta em `NEXT` mais uma porta que exija parecer aberto para percorrê-la, ou
uma linha de texto em `revisor-critico.md` §8. O que a torna cara é só a decisão de qual das duas
normas vale — se devolver é uma saída legítima, ela precisa de porta que impeça o executor de usá-la
para escapar de `falhou`; se não é, `§8` mente ao integrador desde que foi escrita.

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Reler `NEXT` em `research/ferramentas/tarefas.js` e `revisor-critico.md` §8. Se existir aresta a
partir de `em_revisao` que devolva a entrega ao executor preservando bundle e outbox — ou se
`bloqueada -> contexto_pendente` preservar o bundle já congelado em vez de remontar —, então não há
divergência, e o registro fica como leitura errada de quem abriu esta oportunidade. O resultado, no
caso de morte, é a citação verbatim da aresta ou do trecho de `montar-contexto.js` que preserva.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

Lidas as vizinhas que tocam parecer bloqueante e transição:

- `OP-081` — parecer bloqueante não tinha para onde ir e a tarefa ficava presa no topo da fila.
  **É a origem de `bloqueada` a partir de `em_revisao`, e não é duplicata:** ela mede a ausência de
  *qualquer* saída; esta mede que a única saída implementada não corresponde ao conserto pedido;
- `OP-100` — parecer bloqueante não é reavaliado quando a causa que ele mediu é consertada fora da
  tarefa. Mede a **vida** do parecer depois de aberto, não a saída da tarefa;
- `OP-083` — `despertar` oferece a mesma tarefa a vários críticos mesmo com parecer fechado e
  bloqueante. Mede roteação;
- `OP-125` — `revisor-critico.md` §10 contra `DESPERTAR.md` §1 e `tarefas.js`. **Mesma classe e
  mesmo par de documentos** (arquivo de papel contra código), combinação de papéis diferente.

Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-070` materializou a terceira saída como estado lateral `devolvida`, com arestas, separação de atores e testes de roundtrip; evento terminal `research/tarefas/T-070/eventos/000010-tarefa-transicao.md`.**
