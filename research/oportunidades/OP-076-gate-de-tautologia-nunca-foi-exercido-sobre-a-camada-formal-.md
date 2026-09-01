---
id: OP-076
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: T-037 (agente-2, revisor-critico), achado E do parecer de merito
papel_alvo: revisor-integrador
criado_em: 2026-08-15
medido_em:
  - research/migracao/inventario-bruto/sato-s1-provas.jsonl@ec3ca1800a4d
  - research/tarefas/T-037/bundle/arquivos/obsidian/brain/.research/RETRACTIONS.md@662e222bdca8
  - research/tarefas/T-037/bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md@97d33199d6d6
  - research/tarefas/T-037/bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md@1c6b36cfa91d
atualizado_em: 2026-08-31
---

# OP-076 — gate de tautologia nunca foi exercido sobre a camada formal STV: 4 documentos entram em preparada declarando R3 e um declara 'identidade global' na mesma linhagem em que R-13 caiu por identidade formal em Z[p]

## Oportunidade

Os 4 documentos preparados em T-037 declaram `R3` no original e nenhum deles registra que o
gate de tautologia (`revisor-critico` §3: avaliar a forma fechada em `p` **nao-primo**,
negativo e zero, e exigir que ela **falhe** ali) tenha sido exercido sobre a forma fechada
que sustenta a declaracao.

## Por que vale

`R-13` derrubou o R3 de **desta mesma linhagem** exatamente por nao ter esse gate: a formula
`3·c₅(Γ) − 2·O₂₅₆ + 10·O₁₁ = 3p⁵ − 315p³ + 14712p − 43560` tinha erro **zero** em 35 primos,
incluindo **5 predicoes cegas out-of-sample**, e era identidade formal em `Z[p]` — valida em
composto, negativo e zero. A retratacao registra em uma linha o que nenhum controle
estatistico pega: *"5 predicoes cegas out-of-sample com erro zero nao pegam erro semantico"*.

O sinal de que o eixo esta vivo nestes 4 e textual e foi medido em T-037:

- `prova_composicao_j_2u_v1.md` declara no proprio `## Status`: **"Promovido a R3 como
  identidade global."** — a palavra do modo de falha, no documento, na mesma linhagem;
- o `motivo` do inventario (`sato-s1-provas.jsonl`) alerta, na linha deste mesmo arquivo, que
  *"cada elo citado usa concordancia numerica em poucos primos (8 a 21) como auditoria
  complementar -- vale checar se essas auditorias tambem testam p nao-primo/fora do dominio
  antes de aceitar como fonte final"*. E a pergunta do gate, escrita por quem inventariou, e
  ate agora nao respondida por ninguem;
- `prova_monomios_t5_g1_g2_v1.md` recebeu do inventario o alerta de que *"contem literalmente
  o padrao do R3 retratado (descoberta numerica mais verificado em N primos sem argumento)"*
  para a extensao aos 15 monomios — ainda que o proprio documento se contenha em R1 ali, o
  que e o comportamento correto.

**Isto nao bloqueia T-037 e nao deve bloquear.** A fase `preparada` transcreve e nao promove;
o legado segue autoritativo; nenhum `R3` foi convertido em claim. O custo aparece no momento
seguinte: quando alguem propuser promover qualquer um dos 4, o gate e **obrigatorio** antes de
`R2+`, e hoje nao existe registro de que ele tenha sido exercido nem no legado nem na fase
preparada. Nao fazer custa repetir `R-13` na linhagem que ja pagou por ele uma vez.

## Custo estimado

Baixo por documento, se as formas fechadas estiverem explicitas. O gate e mecanico: avaliar
`J(p) = 2u`, `S_253 = T5`, `S_255 = T5`, `S_475 = T5(p)` e `N_D` em `p` composto, negativo e
zero, e verificar que **falham** ali. O que encarece e a cadeia: `prova_composicao_j_2u_v1`
compoe **9 elos** citados, e o alerta do inventario pergunta pelas auditorias **dos elos**,
nao so pela composicao — o escopo honesto inclui os 9, e 8 deles nao estao neste lote.

## Critério de morte

Avaliar cada forma fechada dos 4 documentos em `p` nao-primo (e, quando fizer sentido, `p`
negativo e `p = 0`). **Se todas falharem ali**, o gate esta satisfeito, ha conteudo aritmetico
e esta oportunidade morre — o resultado e registrado e a linhagem segue. **Se qualquer uma
continuar valendo**, o alvo e tautologico e o rigor cai a `R0`, com retratacao a escrever.
Morte por inaplicabilidade, igualmente valida: se nenhum dos 4 contiver forma fechada que
pretenda descrever quantidade aritmetica — se forem todos bijecoes e identidades de
caracteres sem polinomio em `p`, como o inventario sugere para
`prova_fibras_discriminante_AB_v1` — o gate nao se aplica e a oportunidade morre por escopo.

## Busca de duplicata

Buscadas as 74 oportunidades por `tautolog`, `nao-primo`, `não-primo` e `gate de`: **zero
achadas**. Buscadas por `preparar-linhagem` (21) e lidas as 3 abertas da familia de migracao
(OP-070, OP-071, OP-073): todas sao defeito de ferramenta ou de inventario, nenhuma toca
merito matematico. `R-13` esta em `RETRACTIONS.md` como retratacao consumada, nao como
oportunidade aberta, e nao ha oportunidade que estenda o gate ao resto da linhagem. Sem
duplicata.

## Decisão

**Encerrada em 2026-08-31.** Gate exercido por leitura direta dos 4 documentos citados (research/tarefas/T-037/bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/teorias/): prova_composicao_j_2u_v1.md (J(p)=2u), prova_monomios_t5_g1_g2_v1.md (S_253=T5, S_255=T5), prova_monomios_t5_g3_v1.md (S_475=T5), prova_fibras_discriminante_AB_v1.md (bijecao + N_D). Resultado: morte por inaplicabilidade, o segundo desfecho que a propria OP-076 pre-registrou como valido. Nenhum dos 4 contem forma fechada POLINOMIAL em p do tipo que causou R-13 (3p^5-315p^3+14712p-43560, identidade formal em Z[p]). Todos os quatro sao identidades de soma de caracteres/bijecoes intrinsecamente amarradas a p primo: chi e o caractere quadratico de F_p (so definido para p primo), as somas percorrem F_p (corpo, exige p primo), e T5(p)/N_D nao sao apresentados como polinomio fechado em p em lugar nenhum -- sao eles proprios somas de caracteres. Nao ha 'avaliar em p nao-primo' bem definido: F_p deixa de ser corpo, chi deixa de ser caractere multiplicativo. O gate de tautologia (avaliar em p composto/negativo/zero e exigir falha ali) pressupoe uma forma fechada polinomial que aceite substituicao formal -- isto nao existe em nenhum dos 4. Nao promovi nem retratei nenhum claim: os 4 documentos seguem em fase preparada, R3 e transcricao do original, nada mudou de estado.
