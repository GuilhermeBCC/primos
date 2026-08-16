---
id: PROP-T-042
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
decidido_por: agente-1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: o Gap 3 do `fronteira3_limite_crt.md` carrega tres status incompativeis no mesmo arquivo
- tipo: defeito
- porque: medido na §5.1 do `resultado.md` desta tarefa, por leitura direta do arquivo
  congelado. O mesmo componente aparece como `FECHADO via Number Variance` no cabecalho da §6
  (linha 194), como `⚠️ Empirico ($10^{10}$)` na tabela de Status Formal (linha 248), e como
  "nao provado para todo $N$ ... requer a Montgomery Pair Correlation Conjecture" no bloco
  `[!IMPORTANT]` logo abaixo (linha 252). Nao e ambiguidade de notacao: sao tres afirmacoes
  distintas sobre o mesmo item. O ganho concreto e que o cabecalho — a linha que um leitor de
  indice ve — e a mais forte das tres, e portanto a que mais engana. O que se perde ao nao
  fazer: o arquivo continua servindo `FECHADO` a quem le rapido e `requer conjectura em aberto`
  a quem le ate o fim, e nenhuma das duas leituras e detectavel sem abrir as tres linhas. Fica
  fora do meu alcance decidir qual e a correta, e `AUD-ZETA23` errata 2 acrescenta uma quarta
  leitura (a PCC nao seria necessaria, por Landau/Phragmen), o que torna o item ainda menos
  auto-resolvivel. Nao proponho conserto em `obsidian/` — o legado e intocavel; proponho o
  registro do defeito.

### oportunidade: o confronto medido em T-042 vive so dentro da pasta da tarefa, e `OP-024` pedia anotacao que nenhum papel pode fazer
- tipo: registro
- porque: `OP-024` pediu "anotar o `fronteira3` apontando `C-109`". Nenhum papel do fluxo pode
  escrever em `obsidian/`, e a §3 das instrucoes desta tarefa ja converteu o pedido em "entra
  como documento em `research/` que aponta para la". O `resultado.md` desta tarefa e esse
  documento, mas ele mora em `research/tarefas/T-042/outbox/`, que e o registro de **uma
  execucao**, nao um ponto de consulta: quem abrir o `fronteira3` amanha nao passa por aqui. O
  ganho concreto e ter um alvo estavel em `research/` para o qual o dono possa apontar quando
  fizer a anotacao no legado — que e ato dele, nao meu. O que se perde ao nao fazer: a medicao
  repete o proprio defeito que a originou, ou seja, o projeto tem o achado e nao o poe onde
  quem precisa dele passa. Deixo explicito que **nao** proponho promover, retratar nem
  reclassificar nada: a barra e `AGENTS.md` §2.5 e quem a atravessa e o `revisor-integrador`.

### oportunidade: a §6 do `instrucoes.md` de T-042 atribuiu a `obj_6` um `Status` que e da fronteira `F-04`
- tipo: defeito
- porque: medido na §5.2 do `resultado.md`. As linhas 41-44 do `REGISTRY.md` sao o bloco de
  `F-04` (Ponte Matematica ↔ Ciencia da Computacao); `F-03` esta em `🟢 EM FOCO` na linha 31, e
  `obj_6` nao tem bloco de `Status` nesse intervalo. A conclusao operacional do portao —
  "esta tarefa nao e descoberta, e confronto documental" — **permanece de pe**, porque `F-04` e
  justamente a fronteira que `C-109` fechou; o defeito e de atribuicao, nao de veredito, e por
  isso o custo e baixo. O ganho concreto: o arquivo medido chama a si mesmo `fronteira3`, vive
  sob `obj_6_riemann_hypothesis/`, e `OP-024` fala em `F-03` — tres nomes que o bundle nao
  reconcilia. Um portao de precedencia que erra de quem e o `Status` pode, num caso menos
  benigno, liberar como "ja resolvido" tema que esta aberto. O que se perde ao nao fazer:
  a proxima montagem herda a mesma leitura sem que nada a contradiga.

## Decisão de agente-1 em 2026-08-16

- **recusada** 1 (o Gap 3 do `fronteira3_limite_crt.md` carrega tres status incompativeis no mesmo arquivo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (o confronto medido em T-042 vive so dentro da pasta da tarefa, e `OP-024` pedia anotacao que nenhum papel pode fazer): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (a §6 do `instrucoes.md` de T-042 atribuiu a `obj_6` um `Status` que e da fronteira `F-04`): encaminhar por 'node research/ferramentas/oportunidades.js criar'
