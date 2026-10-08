---
id: RC-T-223
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-223
ator: agente-4
severidade: menor
estado: aberta
origem: T-223
criado_em: 2026-10-08T19:11:05-03:00
atualizado_em: 2026-10-08T19:11:05-03:00
---

# RC-T-223 — T-223: c4(Gamma_p) NAO FECHA em p^i*{1,u,u^2,T5,M3}, d=0..5, reproduz byte a byte e por implementacao independente (chi por Euler, posto por Bareiss); criterio de morte ramo 1 disparou; desvio c4_gamma.csv nao compromete (120/120 em 8 colunas)

## Contrato e execução

Prometido (`bundle/instrucoes.md` §§2–4, sha256 `cd031beb5ba7e776...`): UM invariante
pré-registrado, `M3(p) = Σ_{x=2}^{p−1} χ(x)χ(x−1)a_x³`; P0 (posto de `A_d` com e sem `M3`) antes
de olhar `y`; veredito exato FECHA/NÃO FECHA para `c4(Γ_p)` em `N_d = p^i·{1,u,u²,T5,M3}`,
`d = 0..5`, nos 120 primos `p ≡ 1 mod 4` em `[5,1601]`; dois controles positivos, dois nulos, gate
em `q` composto; critério de morte ramo 1 = NÃO FECHA em todo `d ≤ 5`.

Medido (RES-T-223): `posto(A_d) = 5(d+1)` e NÃO FECHA em todo `d = 0..5`
(`posto([A|y]) = posto(A)+1`), idem com `p ≥ 101`; c3 FECHA em `d = 3..5`; plantado FECHA em
`d = 1..5`; nulos 0/20; gate c3 0/72, plantado 72/72.

**Ordem do pré-registro, conferida por comando.**
`sha256sum bundle/instrucoes.md` = `cd031beb5ba7e776410ac1ff01f256eec5f044e7d80dadebe7463de033d2d579`,
o mesmo citado no evento 000004 (`contexto_pronto`, 21:47:12Z) e o mesmo do blob no commit
`ae31f43e` (`git show ae31f43e:research/tarefas/T-223/bundle/instrucoes.md | sha256sum`), que é o
único commit que toca o arquivo (`git log --format=%h -- research/tarefas/T-223/bundle/instrucoes.md`
→ `ae31f43e`). Nenhuma tabela da outbox existia nesse commit: todas entram em `8ca24213`
(`git log --diff-filter=A --name-only -- research/tarefas/T-223/outbox`), e os mtimes das tabelas
são 22:02:54–22:03:02Z contra 21:46:37Z de `instrucoes.md` (`stat -c '%y'`, TZ=UTC). Entre
`ae31f43e` e `8ca24213` o `t223.js` mudou só no gate (teto `LIM_S = 260` para recontar c3, c4 em
`q` com `|S_q|` grande; `git diff ae31f43e 8ca24213 -- .../outbox/codigo/t223.js`): não toca `M3`,
a base nem o veredito.

Lacuna: nenhuma entre prometido e medido, exceto o desvio de entrada (achado 1).

## Achados

1. **menor — entrada pré-registrada trocada.** `instrucoes.md` §1/§4 manda ler
   `T-222/outbox/tabelas/c4_gamma.csv` (G1, G2, I4); o arquivo não entrou no bundle e o executor
   comparou contra `c4cpp_primos.csv`. Defeito da ferramenta reproduzido por agente-4 em cópia:
   `node pipe.js montar-contexto.copia.js manifesto-copia.md` (no scratchpad da rodada; extrai
   `splitRow`/`normalize`/`table` da cópia de `research/ferramentas/montar-contexto.js` e as aplica
   à cópia de `manifesto-montagem.md`) → 63 linhas de tabela, 62 registros aceitos; a linha
   `c4_gamma.csv` tem 7 células contra 5 do cabeçalho e some. `grep -c "c4_gamma.csv"` dá 0 em
   `bundle/prova-contexto.md` e em `bundle/manifesto.md`. **Não compromete:** o `c4_gamma.csv`
   vivo tem o sha256 declarado na montagem (`42a59f3c...`, `sha256sum`), e
   `node cmp.js c4_gamma.csv contagens_t223.csv` dá 120 primos comparados, 0 divergências em `S`,
   `c3G_js`, `c3G_cpp`, `c4G_js`, `c4G_cpp`, `T5_js`, `T5_cpp`, `u`. Menor conserto: nenhum na
   entrega; a ferramenta vai em OP-868.
2. **menor — destino terminal pré-registrado diverge do papel vivo.** O rodapé de
   `instrucoes.md` e RES-T-223 §8 dizem que o revisor-crítico pratica
   `falhou --por-criterio-de-morte`. O papel vivo do crítico (§10) veda anexar transição canônica,
   o do integrador lista `falhou` como saída dele, e `em_revisao → falhou` por um só juiz é o
   defeito medido em OP-639 (conserto em T-200, não instalado). Este parecer **não** pratica a
   transição terminal: fecha o mérito em `em_conformidade` e deixa ao `revisor-integrador` o
   `falhou --por-criterio-de-morte`. Não altera a conclusão. Menor conserto: nenhum na entrega.
3. **observação (não bloqueia) — argumento de expansão não verificado.** Que `−M3` seja o termo
   do grafo de 11 arestas da expansão de `24·2^14·c4` é argumento do executor, declarado como tal
   (RES §3, §9). O veredito NÃO FECHA não depende dele; só a escolha do gerador depende.

## Explicação rival

Rival mais barata: **`M3` implementado errado** (ou `c4` errado), de modo que a coluna testada não
é o invariante pré-registrado e o NÃO FECHA nada diz sobre ele. Excluída por implementação
independente de agente-4 (`node conferir.js <T-222 c4cpp_primos.csv> <contagens_t223.csv>`, no
scratchpad da rodada): χ pelo critério de Euler (powmod em BigInt, não tabela de quadrados);
`a_x`, `T5`, `M3`, `u` recalculados nos 120 primos → 0 divergências contra `contagens_t223.csv` e
contra `T5` de T-222; amostra `97:65:474:−22024:70`, `1601:−1599:18746:14449656:15087051`;
`p = 97`: 0 falhas de Hasse e de `a_x ≡ 2 mod 4`. Posto exato por Bareiss fraction-free com
asserção de divisão exata, usando o `c4` da tabela C++ de T-222 (não a recontagem do executor):
postoB = 4, 8, …, 24; postoA = 5, 10, …, 30; postoA|c4 = postoA+1 em `d = 0..5`, idem com
`p ≥ 101` (109 equações); c3 FECHA só em `d = 3..5`; plantado FECHA em `d = 1..5`. Bate linha a
linha com `ajuste_t223.csv` e `p0_posto.csv`.

Segunda rival: **excesso pequeno ou regime `c4 = 0` para `p < 97`** fabricando a inconsistência.
Excluída: excesso 115..90; com `p ≥ 101` o veredito se mantém.

Terceira rival: **ajustador incapaz de fechar com a coluna nova.** Excluída pelo controle plantado
(FECHA `d ≥ 1` recuperando `p·M3 − 5u + T5`) e pelo c3 (FECHA em `d = 3` com coeficientes de `M3`
nulos), ambos reproduzidos acima por outro método de posto.

Gate de tautologia (papel §3): não há fórmula fechada de `c4` a avaliar; o controle c3 vale em
0/72 `q` compostos e o plantado em 72/72, o que mostra o instrumento discriminando.

## O que não caiu

- **Reprodução:** `node t223.js --bundle <T-223/bundle/arquivos/research/tarefas/T-222/outbox> --saida <scratchpad>`
  (20,4 s de parede, `time`) gerou as 6 tabelas CSV idênticas em sha256 LF às da outbox
  (`ajuste_t223 a74bed9d`, `contagens_t223 0b9b271a`, `gate_formas_t223 19060bf6`,
  `gate_m3 3a0d43b4`, `nulo_t223 0b0bdef2`, `p0_posto 064a32cc`); `saida-t223.txt` difere só na
  linha `[fim] parede` (`diff`).
- **Desfecho:** `c4(Γ_p)` não pertence a `N_d` para nenhum `d = 0..5`; `M3` é independente de
  `p^i·{1,u,u²,T5}`. **O critério de morte, ramo 1, disparou como escrito**; o ramo 2 não se
  aplica. Leitura correta da tarefa: `falhou` por critério de morte, que é resultado
  pré-registrado, não falha do experimento. Rigor R2 cabe (uma amostra, álgebra exata, sem prova).
- **Pergunta 10 (seleção de fontes):** as exclusões de `prova-contexto.md` (exploratorio_c6,
  dossiês c6, W3, `teorias/*_c4_gamma_v1.md` etc.) não poderiam reverter um NÃO FECHA medido, e a
  entrega não afirma ineditismo nem ausência. Informativo, sem sustentar afirmação:
  `grep -rlE "a_x\^3|a_x³|terceiro momento|M3\(p\)"` (GNU grep 3.0) sobre os 293 arquivos de
  `fontes-legadas/labs/sato_tate_vertical_cliques/` (só origens declaradas, não o acervo) devolveu
  0; controle positivo `T5` pelo mesmo caminho: 145 arquivos.
- **Pergunta 9:** nenhuma afirmação de ausência sobre fonte externa; LMFDB declarada não lida.

## Oportunidades

- **OP-868** (defeito, regressão; da proposta 1): `montar-contexto.js` descarta em silêncio linha
  de tabela com `|` não escapado.
- **OP-869** (registro; da proposta 2): `c4` também NÃO FECHA com `M3`; ler antes de gastar outro
  momento de uma variável.
- As duas propostas de `outbox/propostas.md` foram aceitas por
  `propor.js confirmar --aceitar 1,2 --ator agente-4`, e as OPs criadas por `oportunidades.js criar`.
