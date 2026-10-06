---
id: OP-841
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-089 (proposta 1 do executor agente-2, confirmada por agente-3; parecer RC-T-089)
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-841 — os documentos historicos da linha M2-EC comparam theta detrended contra um theta RAW que era teto de grade; com a grade alargada o RAW a 10^9 e 1.3948/1.3950, nao 1.10/1.200 (responde o criterio de morte de OP-198, que alem disso chama 1.10 de interior por engano)

## Oportunidade

A linhagem PSQ dos documentos de resultado da linha M2-EC nao traz o valor medido de `theta`
RAW com a grade alargada; uma nota datada nela (registro historico se clarifica, nao se
reescreve) registraria `1.3948` (`m2_ec_fast`) e `1.3950` (`m2_ec_logdetrend`) a 10^9 no lugar
da leitura de `1.10`/`1.200` como medicao [relato: T-089 tabelas e RC-T-089, reimpresso por grep RAW nos stdout do revisor].

## Por que vale

Medido em `T-089` e reproduzido pelo revisor em `RC-T-089` (stdout a 10^9 identico ao entregue
fora das linhas de tempo; fonte: `T-089/outbox/tabelas/saida_fast_largo9.txt` linha `RAW:` e
`saida_log_largo9.txt` linha `RAW (nenhum)`). As frases historicas *"o detrending baixou theta
de 1.10 para 0.894"* e *"RAW 1.200 | Drift domina completamente"* [relato: T-087 resultado
secao 5, que as localiza em `LOG_PESQUISA.md:36`, `resultados_m2_ec_2026-05-16.md:41` e
`resultados_m2_ec_logdetrend_2026-05-17.md:10`] usam o teto como se fosse medicao.

Ganho: quem ler a linha passa a comparar contra o valor medido. Ressalva do parecer que deve ir
junto da nota: `RC-T-089` mediu que a deriva pura `mu*pi(X)` da `theta` `1.4158` a 10^9, entao o [relato: linha DETRENDED de deriva_fast_largo9.out, RC-T-089]
RAW acompanha de perto o expoente efetivo da deriva (diferenca 0.0210 a 10^9, `node contas.js`) e nao tem significado aritmetico proprio.

Relacao com `OP-198` (aceita): ela enuncia o mesmo teto para `1.200` e propoe o mesmo teste [relato: OP-198]
(alpha em `[-0.3, 1.5]`); `T-089` e a resposta ao criterio de morte dela (o valor subiu acima de
1.2, logo o defeito era real). `OP-198` afirma que o `1.10` do fast era interior a grade, o que
T-087 e T-089 mostram ser falso (`alpha=0.6000` e o ultimo ponto de `t<3000`). `OP-198` esta parada
por exigir escrita em `fontes-legadas/`; esta oportunidade pede so a nota na linhagem
em `research/`.

## Custo estimado

Baixo: uma nota datada por documento de linhagem afetado; nenhuma corrida.

## Critério de morte

Morre se a linhagem PSQ desses documentos ja trouxer nota com o valor medido com grade
alargada, ou se a triagem decidir que `OP-198` absorve o registro.

## Busca de duplicata

`grep -il "teto de grade\|teto da grade\|m2_ec\|M2-EC\|theta_EC\|θ_EC" research/oportunidades/*.md`
e `grep -l "T-089\|T-087"` (rodados pelo revisor nesta rodada): achados relacionados `OP-198`
(aceita, mesmo teto, destino `fontes-legadas/`), `OP-318` e `OP-324` (recusadas como duplicata
ou absorcao em `OP-198`), `OP-813` (bloqueio processual de T-089). `grep -l "1.3948\|minimo
interior"` nao acha oportunidade com o valor novo. Nenhuma pede a nota com o valor medido.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
