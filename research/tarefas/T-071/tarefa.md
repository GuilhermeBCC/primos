---
id: T-071
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-071
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: Rodar `node --test research/testes/operacao.test.js` antes de editar: se a contagem nao for 54 passando / 3 falhando com exatamente esses tres nomes, a medicao que gerou esta tarefa nao se reproduz e ela morre como formulada. Segunda clausula: se `legacy/brain/REGISTRY.md` nao existir, a causa nao e o rename obsidian/ -> legacy/ e o conserto e outro.
criado_em: 2026-08-19T22:55:14.036Z
atualizado_em: 2026-08-24T20:55:32.913Z
---

# T-071 — trocar em operacao.test.js os 3 caminhos obsidian/ que nao existem mais pelos equivalentes em legacy/

## Objetivo

O escopo original desta tarefa — reescrever os 3 testes que codificavam a aresta legada da devolucao (`em_conformidade -> resultado_entregue`) — JA FOI EXECUTADO pelo arquiteto em 2026-08-19, junto com o resto do conserto da maquina, e nao deve ser refeito: os tres passam. Medido: `node --test research/testes/operacao.test.js` saiu de 49 passando / 6 falhando para 54 passando / 3 falhando, e os 3 que sobram nao tem nada a ver com a devolucao. Eles falham porque apontam para caminhos `obsidian/` que o repositorio renomeou para `legacy/`. O objetivo desta tarefa passa a ser fechar esses 3, que e o que falta para o criterio de morte original (a contagem de falhas nao voltar) ficar em zero.

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19. O escopo antigo (os 3 testes da aresta legada) foi executado nesta mesma data e esta verificado; refaze-lo seria trabalho duplicado sobre codigo que ja passa.

OS TRES QUE FALHAM, com a causa medida:

1. `planejador monta automaticamente nucleo, papel, normas e fonte pedida` — a asercao espera `SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md` e o build produz `legacy/brain/REGISTRY.md`;
2. `vizinhanca externa marca o claim sem tocar em status, e denuncia entidade inexistente` — `ENOENT` em `obsidian/brain/REGISTRY.md`;
3. `OP-079: quando o rotulo casa sem valor na mesma linha, a transcricao busca o valor no bloco cercado logo abaixo` — `ENOENT` em `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md` (linha 1458 do arquivo de teste).

CONFERIDO ANTES DE ESCREVER ESTA TAREFA: os dois arquivos existem sob `legacy/` — `legacy/brain/REGISTRY.md` e `legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md`. Confira voce mesmo antes de editar; se um deles nao estiver la, a causa nao e o rename e esta tarefa esta mal formulada.

PRIMEIRO reproduza: rode `node --test research/testes/operacao.test.js` e confirme 54/3 com esses tres nomes. Depois decida, e diga qual escolheu: trocar o literal em cada asercao, ou derivar o caminho de uma constante unica no topo do arquivo — a segunda evita a terceira rodada deste mesmo conserto, e o repositorio ja tem `PROJECT_ROOT` no arquivo.

O QUE NAO FAZER: nao tocar nos testes da devolucao (`OP-077`, `devolucao por defeito formal ...`, `o integrador que devolveu ...`, `quem FECHA o degrau de merito ...`), nao mexer em `tarefas.js` nem em `despertar.js`, nao criar arquivo sob `obsidian/` para fazer o teste passar (seria fabricar a fixture em vez de consertar a referencia), nao promover claim e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra a contagem antes e depois, nomeia a rota escolhida e o motivo, e declara que nenhum teste alem dos tres foi tocado.
