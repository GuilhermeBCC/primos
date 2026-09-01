---
id: OP-494
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-118
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-494 — a primeira versao do programa de T-118 falhou o ground truth em 61 de 82 celulas por reescrever vazaoAsOf em vez de copia-la, e nada alem do proprio ground truth teria pego

## Oportunidade

Registrar, com a anatomia exata, um modo de falha especifico e repetivel: **reescrever o que o
bundle mandava copiar**, num codigo cujo erro nao levanta excecao e cuja saida tem aparencia
perfeitamente normal.

## Por que vale

**Registrado em `RES-T-118` secao 2.1, pelo proprio executor, antes de qualquer numero.** A
primeira versao do programa reimplementou `vazaoAsOf` e `carregarCadeiaCongelada` em vez de
copia-las do instrumento congelado. Ela rodou sem erro, sem aviso, e produziu 25 tabelas de
aparencia normal — e **falhou o ground truth: 21 celulas iguais de 82**, isto e, 61 divergentes.
Os estados de gargalo sairam `bloqueada` nos cinco instantes onde o publicado e
`criada / criada / criada / contexto_pendente / contexto_pendente`.

**A causa exata, e e nomeavel:** a cadeia congelada guarda por linha `id, timestamp, destino` —
o estado em que a tarefa **entrou** naquele instante —, e a duracao de um estado vai do evento
que entra nele ate o proximo. O executor leu `destino` como "o estado vigente no intervalo", e
alem disso ordenou o gargalo por `janela[10].media_recente_horas` em vez de pelo tempo total
acumulado. **Duas trocas, ambas silenciosas, ambas dentro de uma funcao que as Instrucoes
mandavam copiar e nao reescrever.**

O ganho concreto: e a **segunda vez** que a regra do papel secao 3 (*"todo programa novo comeca
conferindo tabela conhecida, e a verificacao aparece no output"*) paga o proprio custo nesta
linhagem. Vale registrar o caso com a anatomia porque o modo de falha e especifico, repetivel, e
invisivel a qualquer controle que nao seja o ground truth: nenhum teste de tipo, nenhuma
excecao, nenhuma inspecao da saida o pegaria.

O que se perde ao nao fazer: o proximo executor desta linhagem reescreve `vazaoAsOf` de novo, e
se por acaso a tarefa dele nao tiver ground truth obrigatorio no output, publica.

Nota de conferencia desta revisao: o programa final (`sha256` `4218c32d...`) foi reexecutado e
reproduz `medicao.txt` **byte a byte**, e as linhas 32 a 214 dele sao identicas as linhas 16 a
198 do instrumento congelado de T-116 — a correcao declarada foi de fato aplicada.

## Custo estimado

**Muito baixo.** E registro: o texto ja existe em `RES-T-118` secao 2.1 e a conferencia ja foi
feita. O que resta e o encaminhamento para onde a licao alcance quem monta o proximo bundle
desta linhagem.

## Critério de morte

Nao se aplica na forma usual — oportunidade de `tipo: registro` nao gera medicao. Se uma tarefa
derivada for criada, ela **falha** se, varrendo as entregas da linhagem, nenhuma outra alem de
`T-118` tiver reimplementado funcao que o bundle mandava copiar: nesse caso o modo de falha e de
uma ocorrencia e nao merece norma.

## Busca de duplicata

Buscado em `research/oportunidades/` por `ground truth`, `vazaoAsOf`, `copia verbatim` e
`reimplementar`. Nao encontrada. Relacionada: a regra que pegou o defeito e do papel
`agente-cientifico` secao 3, e nao ha oportunidade aberta questionando-a — este registro e
evidencia **a favor** dela.

## Decisão

**Encerrada em 2026-09-01.** Resolvida de verdade: reconferi o texto contra
`research/tarefas/T-118/outbox/resultado.md` secao 2.1 — a anatomia do defeito (reescrever
`vazaoAsOf`/`carregarCadeiaCongelada` em vez de copiar, leitura errada de `destino` e ordenacao
por `janela[10].media_recente_horas`) e os numeros (`21/82` celulas identicas na primeira versao,
`82/82` na corrigida) batem palavra por palavra com o registrado. `RC-T-118` ja confirmou a
reexecucao byte a byte do programa final. T-118 esta `falhou` (terminal) e o registro cumpre o
proprio proposito ao existir nesta oportunidade, que fica citavel na fila: a regra do papel
`agente-cientifico` secao 3 (ground truth obrigatorio) e a que pegou o defeito e ja esta em vigor,
entao nao ha norma nova para escrever nem artefato vivo para editar. Nao ha encaminhamento
adicional a fazer dentro do meu alcance.
