---
id: RC-T-319
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-319
ator: sub-crit-c
severidade: maior
estado: aberta
origem: revisao critica de T-319 (OP-1051)
criado_em: 2026-12-02T19:51:26-03:00
atualizado_em: 2026-12-02T19:51:26-03:00
---

# RC-T-319 — T-319: a regra 2.13 pega os dois casos como texto, mas nao morde, e ha brechas de definicao

## Contrato e execução

Prometido (critério de morte de T-319): o texto gravado pega a abertura do lab de clique e a família espectral (Zagier 2017); a catraca não acusa âncora fora; a regra não exige decisão humana. Medido por sub-crit-c lendo o diff de `git diff -- AGENTS.md research/governanca/` e rodando comandos.

- `node research/ferramentas/catraca-normativa.js conferir`: PASSOU, 35 âncoras de nível 3 intactas. O diff não toca §2.0, §2.5, §2.12 nem §4 (só linha 14 de DEC-001..015 e §2.13 nova).
- Números do "Por que existe": `grep -h -E "^originalidade:" research/evidencias/brain/*/evidencia.md | sort | uniq -c` deu 8 conhecida e 69 nao_avaliada (69 de 77, confere). `git log --diff-filter=A` de `relatorio-2026-10-29.md`: 2026-10-29; `git log -S Hoede`: 2026-11-09 (+11); `literatura-krpan-povh-2026-11-24.md`: 2026-11-24 (+26). Todos conferem.
- DEC-015 cita o dono: texto idêntico ao da OP-1051 (comparado por leitura dos dois trechos).
- Caso 1 (clique): `lab.md` l. 54 traz "Precedência interna (conferida em 2026-10-29, depois dos experimentos)". §2.13 diz "lab, tarefa ou exploração em chat... Sem delta nomeado, a linha não abre": o texto alcança o chat, não só tarefa. Caso 2 (Zagier): `nota.md` confirma C-100/101/105 = Teorema 1; planejador pergunta 7, diretor e agente-cientifico §0.2 pegam como texto.
- Cobrança em código: `grep -rn "fronteira\.md" research/ferramentas research/testes` sem hit (só o termo genérico em validar.js l. 220); `ls research/labs/clique-maximo-espacos | grep -i fronteira` vazio. Só a OP-1052 cobra. Controle positivo: `ls research/oportunidades | grep 1052` acha a OP.

Veredito: o critério de morte como escrito NÃO é atingido (os dois casos são pegos pelo texto, catraca verde, nenhuma decisão humana exigida). Aprovo com ressalvas; nenhuma é bloqueante.

## Achados

1. **maior: ninguém é mandado a ESCREVER a fronteira fora do caso diretor/lab.** Tarefa criada pelo dono entra "sem estas perguntas" (planejador §4) e a ideia é "posicionada por quem a recebe" sem nomear quem; agente-cientifico §0.2 manda conferir `fronteira.md`, não criá-la; `curador.md` (que abre lab) não foi tocado, e a exploração em chat não tem papel. Conserto mínimo: dizer em §2.13 e no agente-cientifico §0.2 que quem executa a primeira linha sem fronteira a escreve antes, e incluir o curador.
2. **maior: a regra não morde e "como saber se falhou" não roda sozinho.** Zero código cobra `fronteira.md`; o lab de clique vivo não tem fronteira e a regra lhe dá "a próxima sessão", sem data. A falha só aparece por observação (diretriz 3 em espírito). Está declarado e há OP-1052, então é defeito conhecido, mas a regra vale por texto até lá. Conserto mínimo: nomear em §2.13 o comando de medição (por ex. varredura de labs ativos sem `fronteira.md`) ou prazo para a OP-1052.
3. **maior: brechas de definição.** (a) "melhor resultado publicado" sem cláusula para área sem literatura: o texto manda a linha não abrir e simultaneamente diz que a ideia do dono "não é recusada", contradição sem saída. (b) "benchmark reconhecido" e "linha de pesquisa" (quando um teste em chat vira linha) indefinidos. (c) "Prazo de delta": sem teto e sem quem o fixa; prazo infinito satisfaz o texto. (d) "instrumento, nunca avanço" não liga à §2.5: nada impede promover claim que só mede objeto do lab, porque §2.5 não consulta §2.13. Conserto mínimo: cláusula de área nova (fronteira = estado "sem literatura" com busca documentada), teto de prazo ou fixação pelo papel, e frase ligando instrumento à promoção.
4. **menor: `AGENTS.md` sem `.log.md`.** `ls AGENTS*` só mostra AGENTS.md; `historico.js registrar AGENTS.md` recusa; FLUXO §9 exige par só sob `research/`. Motivo ficou em DEC-015 e nas entradas dos outros arquivos. Conforme.
5. **menor: §2.13 não é âncora da catraca.** Nível 3 a protege por quórum, mas a catraca não vê enfraquecimento dela. Registrado nas oportunidades.

## Explicação rival

Texto sem cobrança em código produz o mesmo efeito que a regra enquanto o orquestrador a ler: rival barato seria só acrescentar a pergunta 7 do planejador e a busca externa do §0.2, sem §2.13 em nível 3. Não excluída; o nível 3 é escolha do dono (OP-1051 pede "AGENTS.md, seção nova, nível 3"), então não é achado.

## O que não caiu

Os dois casos do critério de morte; a catraca; a não-exigência de decisão humana; os números 69/77, 11 e 26 dias; o verbatim do DEC-015; a ausência de arquivo de norma novo. Sem conflito com FLUXO §13 (l. 534 "negativo é progresso" fala do pulso; §2.13 só fecha a linha, não nega o resultado) nem com a regra de chat (§2.13 a aperta, não a contradiz).

## Oportunidades

Achados 1, 2 e 3 são do próprio texto: o integrador pode aceitar como ressalva ou devolver. Nada fora do escopo a registrar além da OP-1052 já existente.
