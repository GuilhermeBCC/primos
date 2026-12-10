---
id: OP-182
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: arquivada
origem: T-065
papel_alvo: diretor
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-065/bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/20_Rota_Teorema_Valoracao_Acumulada_Kummer.md@d5fa7cc47d12
  - research/tarefas/T-065/bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md@a47dc92d2317
atualizado_em: 2026-12-10
---

# OP-182 — as secoes 4 das Rotas 20 e 21 declaram faixa empirica p em {2,3,5} enquanto o enunciado da linha 25 nao restringe primo; apos T-065 a faixa medida e {2,3,5,7,11,13} e os dois documentos de legacy ficaram desatualizados

## Oportunidade

`20_Rota_Teorema_Valoracao_Acumulada_Kummer.md` linha 25 enuncia "Seja `p` um numero primo e
`m >= 0`" sem restricao, e a secao 4 do mesmo arquivo declara a validacao com "Primos: `p` em
{2,3,5}"; `21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` repete na secao 4. Apos `T-065`
a faixa empirica e `{2,3,5,7,11,13}`, e os dois documentos ficaram desatualizados.

## Por que vale

A faixa medida por `T-065` sao 24 pontos `(p,m)` em racionais exatos com `p` em `{7,11,13}`, dos
quais 11 tem conteudo aritmetico (coluna por fatoracao real de `C(n,k)`, sem Kummer e sem
Legendre no lado medido). Nesta revisao critica estendi a coluna aritmetica por conta propria a
`p=17`, `p=19` e `p=23` em `m=2` e `m=3` com codigo independente, e a diferenca exata e zero nos
seis pontos — a faixa aritmetica de fato conhecida hoje e maior que `{2,3,5,7,11,13}`.

O conserto e textual e vive em `legacy/`, portanto e ato do dono e nao de nenhum papel do fluxo.
O que se perde ao nao registrar: a unica medicao de `p` fora de `{2,3,5}` do acervo fica so na
pasta de `T-065`, e quem ler as Rotas 20 e 21 continuara vendo uma faixa declarada tres vezes
menor que a medida.

## Custo estimado

Baixo, e textual: duas secoes 4, dois arquivos. Nao exige rodar nada — os numeros ja estao em
`RES-T-065` secao 5.1 e 5.3. O que a torna nao-trivial e a cerca: `legacy/` nao recebe escrita de
agente, entao o ato depende do dono.

## Critério de morte

Falha se as secoes 4 das Rotas 20 e 21 nao declararem faixa empirica alguma (nesse caso nao ha
texto desatualizado a corrigir, e o defeito e outro), ou se a faixa que elas declaram ja incluir
primos fora de `{2,3,5}` — o que tornaria o achado uma leitura errada minha e nao um documento
estagnado.

## Busca de duplicata

Buscadas as 179 oportunidades existentes. `OP-160` ("Rota 21 declara validacao empirica num script
que nao mede nada") cobre a Rota 21 por defeito **diferente**: la a validacao declarada nao
existe; aqui a faixa declarada existe e ficou menor que a medida. `OP-166` separa rota a rota
quais erros zero tem conteudo, pergunta distinta. Registro separado, citando `OP-160`.

## Decisão

Conferido em 2026-08-31: o defeito ainda existe. `20_Rota_Teorema_Valoracao_Acumulada_Kummer.md`
linha 79 ainda declara "Primos: $p \in \{2, 3, 5\}$" e
`21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` linha 63 ainda declara "$p \in \{2, 3,
5\}$", ambos abaixo da faixa `{2,3,5,7,11,13}` medida em `T-065`. Os dois arquivos vivem em
`legacy/` (`.../T-065/bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/`),
e escrita em `legacy/` e reservada ao dono por `PAPEIS.md` §7 ("Guilherme conserva ... escrita
em `legacy/`"). Nao e conserto de um papel do fluxo. Estado: aceita — bloqueio real, nao falta
de tempo.

**Arquivada pelo planejador em 2026-12-10.** Alvo deixou de existir: as Rotas 20 e 21 (20_Rota_Teorema_Valoracao_Acumulada_Kummer.md e 21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md), que declaravam a faixa p em {2,3,5}, sairam com legacy/ (commit 329f324e, 2026-08-26); o preprint vivo 24 nao repete essa faixa (grep -c -E devolve 0). Reexecutar: git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E '20_Rota_Teorema_Valoracao_Acumulada|21_Rota_Teorema_Escala' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1). Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-182).
