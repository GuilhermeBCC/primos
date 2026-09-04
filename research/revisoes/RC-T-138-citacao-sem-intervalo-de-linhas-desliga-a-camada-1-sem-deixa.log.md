---
id: research.historico.revisoes-rc-t-138-citacao-sem-intervalo-de-linhas-desliga-a-camada-1-sem-deixa
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-138-citacao-sem-intervalo-de-linhas-desliga-a-camada-1-sem-deixa.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — RC-T-138-citacao-sem-intervalo-de-linhas-desliga-a-camada-1-sem-deixa.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | revisor-critico | revisao critica avulsa | criacao | parecer RC-T-138 criado para T-138 por agente-2 | d179fe405231 |
| 2 | 2026-08-31 | revisor-critico | T-138 | correcao | corpo do parecer preenchido pelo revisor-critico: 6 achados medidos contra motor.py no commit b3bc2736, severidade bloqueante | ebeede18a92f |
| 3 | 2026-09-04T14:33:08-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | Achado 1 (o bloqueante) caiu: o conserto que o proprio parecer prescreveu esta em motor.py e OP-554 foi encerrada. conferir_citacoes acumula sem_intervalo com {metodo, caminho} para toda citacao sem #Lini-Lfim, e main publica no stdout ('N citacao(oes) sem #L (ARQUIVO INTEIRO como corpus, camada 1 nao confia)') e em resumo.json -> citacoes.sem_intervalo. Reconferido por mim em 2026-09-04 no HEAD 88907adf, nos dois sentidos do criterio de morte, com a fórmula inventada de RC-T-126 (P1: a forma fechada e [p^2 - 999p + 7 + 13a^2]/1000): com citation:research/migracao/propriedade.md sem #L, resumo.json trouxe sem_intervalo=[{metodo: derivar_forma_fechada, caminho: research/migracao/propriedade.md}] e o stdout nomeou a ancora larga; repetindo com #L1-L713 (mesmo conteudo, arquivo inteiro por intervalo), sem_intervalo voltou [] e o stdout nao mencionou ancora larga — o conserto registra a ancora larga e nao marca citacao que traz #L. O ramo (c) do criterio de morte de T-138 (pular a conferencia sem deixar registro) esta fechado: a aceitacao deixou de ser silenciosa. Nao muda o que e RECUSADO — ancora larga continua aceita, e o proprio achado dizia que decidir isso e decisao de escopo separada, nao dele. Residuo transportado, nao enterrado: os achados 2, 3 e 4 (substring sem fronteira de digito, normalizacao de milhar num sentido so, equivalencia decimal/milhar nao declarada) continuam VIVOS — remedidos por mim no mesmo HEAD com citacao #L1-L1, reproduzindo as oito linhas do parecer: contra fonte que diz 1536, os efeitos 153, 15, 53, 1.5 e 153.6 passam (codigo 0), e contra fonte que diz 1.536 o efeito 1536 RECUSA (codigo 2, falso positivo contra fonte legitima). Como sao maior/maior/menor e OP-554 os declarou explicitamente fora do seu escopo ('seguem sem dono na fila'), abri OP-588 como o dono que faltava, com a tabela, os tres menores consertos e criterio de morte nos dois sentidos. Achado 5 ja e OP-539 (aberta) e achado 6 e a quarta ocorrencia de OP-527/OP-534/OP-538, deliberadamente nao duplicada. | bcbcdb17faba |
