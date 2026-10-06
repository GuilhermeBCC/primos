---
id: RC-T-178
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-178
ator: agente-2
severidade: menor
estado: aberta
origem: T-178
criado_em: 2026-10-06T12:22:48-03:00
atualizado_em: 2026-10-06T12:22:48-03:00
---

# RC-T-178 — zero passos OBRIGA reproduzido; P8 e Lacuna sao ADJACENTE; PAPEIS.md secao 5 l.159 nao classificado

## Contrato e execução

**Prometido** (`tarefa.md`, critério de morte 1; enunciado integral em `OP-693`, congelada): medir
se algum passo de `revisor-critico.md` ou `protocolos/revisao-critica.md` **obriga** o crítico a
comparar o enunciado provado/medido com o enunciado externo oficial do problema que o claim diz
atacar. Morre se alguém exibir, com arquivo e linha, esse passo.

**Medido** (`outbox/resultado.md`): 22 consultas por `medir-rito.js` sobre os bytes congelados,
2 controles positivos, e leitura integral classificada em OBRIGA/ADJACENTE/NAO pela regra
pré-registrada em `tabelas/preregistro.txt`: 0 OBRIGA, 14 ADJACENTE (9 + 5).

**Lacuna:** o objeto medido é exatamente o prometido (os dois arquivos nomeados). Os critérios 2 e
3 são da tarefa derivada e a entrega os declara não medidos. Nada prometido ficou sem medição.

Reprodução independente, todas por comando:

- `sha256sum` dos dois arquivos congelados e dos vivos: `d8c4d5ab…` e `27c2476e…` nos quatro —
  o rito vivo é byte a byte o congelado, então o resultado vale hoje, não só no bundle;
- `node research/tarefas/T-178/outbox/codigo/medir-rito.js` (exit 0) para o scratchpad; `diff`
  contra `tabelas/consultas_saida.txt` com CR removido: **idêntico**; `sha256sum` da saída
  `a8fceced…` e do script (LF) `b2aa1379…`, iguais aos digests do evento
  `eventos/000011-tarefa-transicao.md` (lido por `cat`);
- `wc -l`: 278 e 59 linhas; `awk` das linhas 29–39, 89–96, 120–123 e 174–181 de
  `revisor-critico.md` e `cat -n` integral de `revisao-critica.md`: as linhas citadas na tabela da
  seção 2 conferem com o passo que a entrega lhes atribui (P8 = l.36 do papel; Lacuna = l.35 do
  protocolo — arquivos diferentes, o que o motivo do evento `000011` resume como se fosse um só);
- `awk 'NR>=280&&NR<=292'` em `DEC-011` congelada: l.286–289 dizem o que a seção 3 cita;
  `sha256sum` da congelada e da viva: `5ed44ca5…` nas duas;
- `grep -n -i -E "OP-693|DEC-011|enunciado"` nos três arquivos de papel/protocolo congelados: só
  `revisao-critica.md:19` e `:22`, como a seção 3 afirma.

## Achados

1. **`menor` — `PAPEIS.md` §5 l.159 está no bundle e não foi classificado.** O texto mais próximo
   do passo procurado, fora dos dois arquivos, é *"reconstroi a cadeia enunciado, evidencia e
   conclusao"* (`grep -n -i enunciado research/governanca/PAPEIS.md` → l.159), repetido em
   `FLUXO.md` §3-bis l.224 (excluído na montagem; `grep -n -i enunciado` → l.224). O "enunciado"
   ali é o do próprio claim, não o enunciado externo oficial; pela regra pré-registrada é
   **ADJACENTE**, e nenhum dos dois manda buscar nem citar o texto oficial. Não muda a conclusão —
   o escopo do Objetivo são os dois arquivos —, mas é a formulação que um refutador apontaria
   primeiro e a entrega não a enfrenta. **Menor conserto:** uma linha na seção 4 classificando
   `PAPEIS.md:159` e `FLUXO.md:224` como ADJACENTE, fora do escopo.
2. **`menor` — o motivo do evento `000011` junta duas linhas de arquivos distintos** ("P8 l.36 e
   Lacuna l.35"). No `resultado.md` está certo (P8 em `revisor-critico.md`, Lacuna em
   `revisao-critica.md`); quem lê só o ledger pode procurar l.35 no papel e achar a P7.
   **Menor conserto:** nenhum no ledger (append-only); citação futura nomeia o arquivo.

Nenhum achado `bloqueante` ou `maior`.

## Explicação rival

A rival mais barata é a da própria entrega (seção 4): P8 (*"A conclusão está mais forte do que a
evidência permite?"*, l.36), §5 linguagem (l.122) e Lacuna (protocolo l.35) já obrigariam a
comparação de fato, porque diante de "resolve Navier–Stokes" o crítico teria de abrir o enunciado.
Tentei sustentá-la e ela não chega a OBRIGA: (a) P8 compara conclusão com **evidência**, não com
texto externo; (b) Lacuna compara o **contrato da tarefa** (l.33) com o medido (l.34) — se o
contrato já parafraseia o problema, a lacuna contra o enunciado oficial é zero por construção, e
este é o modo de falha do caso Navier–Stokes (`DEC-011` l.165–173); (c) o crítico recebe só o
bundle (papel l.24; protocolo l.28–29) e o papel diz *"Não procure norma fora dele"* (l.16), então
nada traz o texto oficial à mesa. Procurei nos demais passos mandatórios: P9 (l.37–46) manda
conferir o **corpo da fonte**, mas o gatilho é afirmação de ausência/ineditismo, não claim que nomeia
problema; §3 (gate de tautologia) testa vacuidade da fórmula; §9 e protocolo §4 espelham passos
1–3. Nenhum obriga. Segunda rival — o zero ser artefato do instrumento de termos — fica excluída
pela leitura integral, que reproduzi.

## O que não caiu

- **0 passos OBRIGA** nos dois arquivos do rito, reproduzido por leitura integral própria (278 +
  59 linhas, `wc -l`) e pelo instrumento; o critério de morte 1 **não dispara**: não achei linha
  que o refute;
- a classificação de P8 e Lacuna como ADJACENTE, sob a regra pré-registrada;
- a contagem 9 + 5 = 14 ADJACENTE, conferida contra as duas tabelas da seção 2;
- a afirmação sobre `DEC-011` §7 (l.286–289): a obrigação existe, é provisória (condicionada a
  `OP-693` aberta) e nenhum arquivo do rito a cita;
- a errata de CRLF: `linhas_crlf=0` na saída reproduzida;
- `rigor: R1` cabe: medição documental regenerável, sem afirmação além dos dois arquivos.

A proposta da entrega (tarefa derivada do gate) foi **aceita** por
`propor.js confirmar --aceitar 1` e virou `T-220`: tem critério de morte, é desta pesquisa
(`OP-693`/`DEC-011` §7) e nasce do resultado (0 OBRIGA e obrigação só provisória fora do rito).

## Oportunidades

Nenhuma nova. O efeito lateral relevante — a obrigação provisória de `DEC-011` §7 não chega ao
crítico pelo rito — já é o objeto de `OP-693` e agora de `T-220`; registrar outra seria duplicata.
