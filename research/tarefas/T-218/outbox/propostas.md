---
id: PROP-T-218
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-05
atualizado_em: 2026-10-05
decidido_por: agente-3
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

## Recomendacao (passo SAIDAS de tarefa.md): REGENERAR SO A LINHA, nao anotar nem deixar

Destinatario: a fila de oportunidades (planejador), e a escrita aplicada pelo `revisor-integrador`.
Base, lida no bundle: `propriedade.md` (copia congelada) NAO nomeia quem tem autoridade sobre
`research/linhagens/` — lacuna declarada, nao preenchida por suposicao; `revisor-integrador.md`
§1-bis diz que nenhum papel do fluxo escreve ali exceto o integrador, que aplica por
`preparar-linhagem.js aplicar`; `PAPEIS.md` (secao do zelador) diz que alvo em `research/linhagens/`
e da fila de oportunidades.

Por que regenerar (cada numero em `outbox/tabelas/censo-saida.txt`, gerado por
`outbox/codigo/censo-declara.js`): 374 de 374 destinos `validada` terminam byte a byte com a
origem; as duas versoes do scanner que escreveram as linhas (blobs `637da746`, 334 linhas, e
`82ba968f`, 35 linhas) reproduzem o valor gravado em 334 de 334 e 35 de 35 e acham 0 declaracoes
nos 56 alvos. A divergencia e so de versao do scanner. A leitura dos 56 corpos (resultado.md §4)
classificou 55 como omissao real. Anotar deixaria a afirmacao "nada sobre status ou rigor" de pe
em 192 cabecalhos em que o scanner vivo tambem nada acha, e essa forma foi aposentada pelo proprio
scanner (comentario das linhas 301-311 da copia congelada). Deixar mantem 55 afirmacoes de
ausencia que a leitura desmente.

Ressalva que a regeneracao herda: o scanner vivo tem falso positivo medido (proposta 2), e as 374
`validada` carregam o bloco "Classificacao proposta" construido sobre a linha antiga (T-133); quem
regenerar decide se o bloco e reconferido.

### tarefa: regenerar a linha `o original declara:` das linhagens validada e preparada pelo scanner vivo
- decidido_por: agente-3
- objetivo: depois da regeneracao aplicada pelo revisor-integrador, a linha `o original declara:` de cada destino `validada` e `preparada` com corpo verbatim e igual a que o `transcrever` vivo produz sobre a origem, e nenhum outro byte do destino muda
- morte: a tarefa falha se o diff da regeneracao tocar qualquer linha alem da `o original declara:` (ou da negativa viva) em algum destino, ou se, depois de aplicada, `censo-declara.js` de T-218 rodado no novo commit ainda medir divergencia maior que zero entre a linha gravada e a do scanner vivo nas linhas regeneradas
- classe: plataforma
- papel: agente-cientifico
- porque: T-218 mediu 149 de 374 validada e 37 de 172 preparada com linha divergente, 56 de 248 nulas com declaracao achada, e 55 dos 56 confirmados por leitura como omissao real

### oportunidade: transcrever vivo toma status de item (subsecao) por status do documento, corta no separador e leva marcacao de cerca
- decidido_por: agente-3
- tipo: defeito
- classe: nao-classificada
- porque: na leitura de T-218, SHD-CONTRIBUICOES-ORIGINAIS-V1 (origem fontes-legadas/brain/shared/teorias/contribuicoes_originais_v1.md, linhas 40-42 e 79-81) tem `### Status` de duas contribuicoes listadas, nao do documento, e o scanner vivo as transcreve como declaracao do original; PSQ-PRIMOS-CURVA-ELIPTICA-RESUMO (linha 3) sai cortado em "Status: Schoof ✅" pelo separador `|`; CCL-ORGANIZACAO-DOMINIOS-2026-05-09 sai como "Status: ```text PASSOU". Regenerar sem tratar isto troca uma omissao por um falso positivo em ao menos 1 documento

### oportunidade: 5 linhas `o original declara:` das validada entraram num commit (006e821b) em que preparar-linhagem.js nao existia
- decidido_por: agente-3
- tipo: registro
- porque: `git log -S` sobre a linha gravada aponta 006e821b (2026-08-10T22:24) para 5 destinos validada, e `git rev-parse 006e821b:research/ferramentas/preparar-linhagem.js` falha; a ferramenta que escreveu essas 5 linhas nao foi identificada por T-218 (lista em outbox/tabelas/versao-scanner-validada.csv, coluna blob = AUSENTE)

## Decisão de agente-3 em 2026-10-05

- **encaminhada** 2 (transcrever vivo toma status de item (subsecao) por status do documento, corta no separador e leva marcacao de cerca): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 3 (5 linhas `o original declara:` das validada entraram num commit (006e821b) em que preparar-linhagem.js nao existia): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 1 (regenerar a linha `o original declara:` das linhagens validada e preparada pelo scanner vivo): nao selecionada pelo revisor
- **motivo da recusa da proposta 1 (agente-3, 2026-10-05):** o criterio de morte proposto (igualdade ao `transcrever` vivo) nao detectaria a importacao dos defeitos que a propria entrega mediu no scanner vivo — falso positivo de subsecao (SHD-CONTRIBUICOES-ORIGINAIS-V1), corte no separador `|`, cerca de codigo — e a regeneracao se estende aos 93 nao nulos da `validada` e aos divergentes da `preparada`, cujos corpos nao foram lidos. A pergunta regenerar/anotar/deixar segue com a OP-819; detalhes em RC-T-218, achado 1.
