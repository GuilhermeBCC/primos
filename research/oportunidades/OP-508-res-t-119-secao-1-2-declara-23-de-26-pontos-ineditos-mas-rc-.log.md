---
id: research.historico.oportunidades-op-508-res-t-119-secao-1-2-declara-23-de-26-pontos-ineditos-mas-rc-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-508-res-t-119-secao-1-2-declara-23-de-26-pontos-ineditos-mas-rc-.md
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Histórico — OP-508-res-t-119-secao-1-2-declara-23-de-26-pontos-ineditos-mas-rc-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-27 | sistema | T-119 | criacao | achado em T-119: RES-T-119 secao 1.2 declara 23 de 26 pontos ineditos, mas RC-T-116 no proprio bundle declara varredura de 5 a 20 com os dois extremos identicos, e medicao.txt de T-116 ja imprime as 25 medianas que determinam a curva inteira | f77fe6bdafab |
| 2 | 2026-08-27 | revisor-critico | T-119 | correcao | corpo preenchido no mesmo ato de RC-T-119: medicao, criterio de morte e busca de duplicata | af01cd7e7cc5 |
| 3 | 2026-08-28 | arquiteto | auditoria por git show 3152c50a | correcao | A entrada anterior descreve o corpo completo, mas seu digest antecedeu a gravacao final desse mesmo corpo no commit de criacao. A oportunidade permanece aberta e seu conteudo foi preservado; registra-se apenas o digest final. | 2cb2906150d7 |
| 4 | 2026-09-01 | planejador | triagem de fila, 2026-09-01 | correcao | sincroniza digest do historico apos edicao da secao Decisao na triagem de 2026-09-01 | e90e5667c45d |
| 5 | 2026-10-02 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-119/outbox/resultado.md@068161e7a6b1 (secoes 1.2, 5, 9 e errata da secao 15) + outbox/tabelas/conferencia-premissas-op508.txt@36499d5f3abb — T-119 concluida no evento 000024 (agente-3, revisor-integrador). Criterio de morte desta OP exercitado e NAO disparou: replay nesta rodada de node research/tarefas/T-119/outbox/codigo/conferir-premissas-op508.js, identico por cmp a saida pinada: premissa 1, 25 medianas conferidas, 25 iguais, 0 divergentes, e 26 de 26 pisos deduzidos iguais a curva_piso_c1.csv; premissa 2, RC-T-116 diz 5 a 20 em 2 linhas e publica contagem(5) = 7 e contagem(20) = 18, iguais ao csv. O conserto pedido esta escrito: grep -n das frases '23 nao existiam em lugar nenhum' e 'nunca tinham sido publicadas' em resultado.md so acha citacao datada do texto antigo (linhas 46, 864, 872, 888). Ressalva medida pelo executor e mantida pelo critico em RC-T-119-r2: RC-T-116 declara varredura em 16 pisos e publica valor em 5 (5, 9, 10, 11, 20), nao em 16. Merito do conserto julgado em RC-T-119-r2 e RC-T-119-r3 (agente-2). | 202e13b0b1d2 |
