---
id: OP-102
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-040 (agente-2, revisor-critico), achado 1 de RC-T-040
papel_alvo: revisor-integrador
criado_em: 2026-08-15
medido_em:
  - research/migracao/inventario-bruto/sato-s4.jsonl@65057901543d
  - research/tarefas/T-040/outbox/linhagens/stv/STV-bloco-quadratico-total-c4-gamma-v1.md@7b80fb65c466
  - research/tarefas/T-040/outbox/resultado.md@2396f5915138
atualizado_em: 2026-08-31
---

# OP-102 — divisao sim/talvez do lote sato-s4 nao segue a assinatura que declara seguir: bloco_quadratico_total fecha em (p-4)(p-5)(234-52p), polinomio puro em p, e foi migrado, enquanto tres irmaos de familia ficaram em talvez pelo mesmo padrao

## Oportunidade

O classificador do inventário `sato-s4.jsonl` marcou três documentos como `talvez` por
*"fechar em polinômio puro na variável de escala `p`"* — o padrão estrutural que motivou a
retratação `R-13` — e marcou como `sim` um quarto documento da mesma família que fecha
igualmente em polinômio puro em `p`; logo, decidir os três `talvez` **não** delimita o risco
`R-13` do lote, e a entrega de `T-040` afirma que delimita.

## Por que vale

Medido em `T-040` (lote `sato-s4`, 65 documentos preparados na `outbox/`).

`obsidian/labs/sato_tate_vertical_cliques/teorias/bloco_quadratico_total_c4_gamma_v1.md`
(`migrar=sim`, preparado como `STV-bloco-quadratico-total-c4-gamma-v1.md`) fecha em:

    linha 35     =(p-4)(p-5)(234-52p)
    linhas 48-49 Q1=Q2=Q4=Q6=-(p-3)(p-4)(p-5),  Q3=Q5=Q7=2(p-4)(p-5)
    linhas 74-76 B2 = -52(p-3)(p-4)(p-5) + 39*2(p-4)(p-5) = (p-4)(p-5)(234-52p)

e conclui, na linha 99, que *"o grau 2 de `M4` pode ser tratado como bloco polinomial fechado"*.

Compare com os motivos declarados dos três `talvez`, na mesma lista:

| arquivo | `migrar` | motivo declarado |
|---|---|---|
| `bloco_quartico_total_c4_gamma_v1.md` | `talvez` | *"fecha em polinomio puro em p (-3(p-5)(3p^2-33p+112)); mesmo padrao estrutural apontado na retratacao"* |
| `orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md` | `talvez` | *"C3_04=3(p-3)(p-5), C3_16=-6(p-5) ... polinomios puros na variavel de escala p -- exatamente o padrao estrutural apontado na retratacao"* |
| `orbitas_pequenas_e_bloco_quintico_total_c4_gamma_v1.md` | `talvez` | *"a familia de '3 orbitas: -6(p-5)' e polinomio puro na variavel de escala p -- mesmo padrao estrutural da retratacao"* |
| **`bloco_quadratico_total_c4_gamma_v1.md`** | **`sim`** | *"Contribui para expansao c_4(Gamma_e), **familia relacionada ao resultado retratado**, porem com salvaguarda explicita contra W_3/3F2/orbitas X_k"* |

O motivo do `sim` **não nega o padrão** — declara pertencimento à família retratada e invoca uma
salvaguarda distinta (contra `W_3`/`3F2`/órbitas `X_k`), que é outra classe de risco. `(p-4)(p-5)(234-52p)`
é tão polinômio puro em `p` quanto `-3(p-5)(3p^2-33p+112)`.

Que o discriminante existe e foi de fato aplicado, o mesmo lote prova pelo negativo:
`bloco_sextico_total_c4_gamma_v1.md` é `sim` com o motivo *"formula depende de u_p, nao e
polinomio puro em p"* — e `B6` de fato carrega `u_p`. O teste foi aplicado ao sextico e ao
quártico; no quadrático, a salvaguarda substituiu o teste sem que ninguém registrasse a troca.

**O que se perde ao não fazer:** `resultado.md` §3 e a auditoria §4 de `T-040` afirmam que o
risco `R-13` *"esta concentrado justamente na parte do lote que ficou de fora"*. O
`revisor-integrador` recebe essa garantia por escrito ao decidir aplicar os 65 à superfície
canônica, e ela é falsa. O dano é limitado hoje — fase `preparada` não promove nada e o legado
segue autoritativo — e é por isso que `RC-T-040` classificou o achado como `maior` e não
`bloqueante`. Mas a garantia errada sobrevive ao ato e vale para as fases seguintes.

## Custo estimado

Baixo. A varredura estrutural é uma expressão regular sobre 65 arquivos já congelados em
`research/tarefas/T-040/bundle/arquivos/` — rodei-a em uma passada. **30 dos 65** carregam
expressão polinomial fechada em `p`; a triagem cara é decidir quais têm a assinatura de `R-13`
(fecho de família orbital em polinômio puro) e quais apenas mencionam polinômios, e essa
distinção precisa de leitura humana ou do gate de tautologia (`revisor-critico` §3).

O que a torna cara se for adiada: o mesmo classificador produziu os cinco lotes `sato-s1..s5`,
e `T-037`/`T-041` já foram concluídos com lotes da mesma linhagem.

## Critério de morte

Reler os 65 documentos preparados de `sato-s4` e classificar cada um por presença da assinatura
*"quantidade aritmética fechada em polinômio puro na variável de escala `p`"*. A tarefa derivada
**falha** se `bloco_quadratico_total_c4_gamma_v1.md` não tiver a assinatura — isto é, se
`B2 = (p-4)(p-5)(234-52p)` depender de alguma variável além de `p`, ou se o documento condicionar
o fecho a hipótese que os três `talvez` não tenham. Nesse caso a divisão `sim`/`talvez` está
correta e esta oportunidade é o erro.

## Busca de duplicata

Busquei `tautolog`, `polinomio puro`, `padrao estrutural` e `R-13` em
`research/oportunidades/*.md`. Encontrei três vizinhas, nenhuma cobrindo isto:

- **`OP-076`** (aberta) — *"gate de tautologia nunca foi exercido sobre a camada formal STV"*.
  Trata de o **gate não ter sido rodado** sobre documentos que declaram `R3`. Esta trata da
  **classificação de migração** ter usado a assinatura de forma inconsistente entre irmãos de
  família. Complementares: `OP-076` pede o gate, esta pede a triagem;
- **`OP-074`** e **`OP-093`** (abertas) — o negativo da varredura de `RETRACTIONS` é propriedade
  da lista de termos (unicode, ASCII, LaTeX). Esta oportunidade é o caso em que a lista de termos
  está **correta e negativa** — reconferi os dez termos de `R-13` nos 65, zero ocorrências — e
  ainda assim o padrão está presente. É a diferença entre negativo de termo e negativo de
  estrutura;
- **`OP-004`** (detector de tautologia não avalia `p` não-primo) — trata da ferramenta de
  detecção, não da divisão do inventário.

Nenhuma duplicata. `papel_alvo: revisor-integrador` porque é ele quem decide aplicar os 65 à
superfície canônica e quem recebe a garantia de escopo que este achado derruba.

## Decisão

**Encerrada em 2026-08-31.** resultado.md e auditoria-fidelidade-stv-s4.md de T-040 ja tinham sido corrigidos em 2026-08-25 (reescopo, RC-T-040 achado 1): a falsa garantia de 'risco R-13 concentrado nos 3 talvez' foi removida e ambos citam OP-102. Residuo corrigido agora: motivo de bloco_quadratico_total_c4_gamma_v1 em sato-s4.jsonl linha 3 nao mencionava o padrao polinomio-puro-em-p (B2=(p-4)(p-5)(234-52p)); atualizado para declarar a assinatura explicitamente, igualando a transparencia dos 3 irmaos talvez. migrar continua 'sim' -- mudar a classificacao e decisao do dono, nao deste ato.
