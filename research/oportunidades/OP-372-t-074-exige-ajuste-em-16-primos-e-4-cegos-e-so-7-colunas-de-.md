---
id: OP-372
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-074 (montagem, agente-1)
papel_alvo: diretor
criado_em: 2026-08-24
medido_em:
  - research/tarefas/T-053/outbox/codigo/modelo_p_u_blind.js@1d068573a6ad
atualizado_em: 2026-08-25
---

# OP-372 — T-074 exige ajuste em 16 primos e 4 cegos, e so 7 colunas de T_O foram persistidas em texto: as 13 restantes so saem de 5.185.649 B de hist_sinais, 5,19x o teto de bundle, que montar-contexto.js exclui em silencio como propriedade nao resolvida

## Oportunidade

O criterio de morte de `T-074` exige, nas duas metades, um ajuste **em 16 primos** com predicao
**cega em 4 primos** — mas o unico artefato de texto que carrega `T_O` por orbita
(`research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv`) tem **7 colunas**
(`T_61,T_73,T_89,T_97,T_101,T_109,T_113`). As 13 restantes (`13,17,29,37,41,53,137,149,157`
do ajuste e `173,181,193,197` cegos, enumerados em `saida_modelo_p_u.txt`) nunca foram
persistidas: so existem em memoria de `modelo_p_u_blind.js`, que as reconstroi por
Walsh-Hadamard sobre `hist_sinais_p<p>.csv`.

Medido (`ls -l` sobre os 20 arquivos que `saida_modelo_p_u.txt` nomeia): **5.185.649 B**,
contra o teto de `1.000.000 B` de `montar-contexto.js` — **5,19x**. `montador-contexto.md` §5
manda a montagem FALHAR acima do teto e proibe truncar.

E o portao nem chega la. Sonda executada com `montar-contexto.js build` sobre um manifesto de
uma linha pedindo `research/tarefas/T-053/outbox/tabelas/hist_sinais_p13.csv`:

    "sources": []
    "exclusions": [{ "caminho": ".../hist_sinais_p13.csv",
                     "motivo": "propriedade nao resolvida" }]
    "unresolvedReferences": [{ "referencia": "HIST-P13",
        "motivo": "entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/" }]

O comando **saiu com sucesso** e escreveu bundle. A entrada indispensavel virou linha de
exclusao, e nao erro. Causa conferida em tres medicoes: `grep -c "^| " research/migracao/propriedade.md`
= 631 registros, `grep -n "T-053" ...` = 0 linhas; `parseMarkdownFile` devolve `id: null` para
os `.csv` e para os `.js` da outbox (sem front matter, logo `researchFrameworkSource` nao casa);
e o caminho nao comeca por `legacy/` nem `obsidian/`, logo `entidadeLegada` tambem nao casa.
E a mesma superficie de `OP-174`, aqui com a diferenca que importa: **o build nao falha**.

## Por que vale

Sem isto, `T-074` so tem dois desfechos, e os dois sao ruins. Ou o bundle sai sem as entradas
e o executor devolve a tarefa — devolucao que `montador-contexto.md` §3 declara falha de
montagem, nao dele; ou o bundle sai com as 7 colunas e o executor ajusta em 7 primos com 0
cegos, produzindo exatamente a "execucao que parece completa e nao e" que §5 proibe, com o
criterio de morte formalmente nao testado.

O conserto tem duas formas possiveis, e a escolha e do `diretor`: persistir `T_O` das 20
colunas num artefato de texto congelavel (uma tabela de 7 linhas x 20 colunas para as orbitas
`102,103,224,479,491,517,547` cabe em poucos KB), ou decompor `T-074` numa tarefa que primeiro
produza esse artefato.

Achado colateral, medido na propria tabela congelada e registrado porque nao se omite: nas 7
orbitas, `T_O/|O|` e **constante e igual a -31024** em todos os 7 primos disponiveis
(`102`: -744576/24; `103`: -372288/12; `224`: -744576/24; `479`: -186144/6; `491`: -93072/3;
`517`: -744576/24; `547`: -372288/12). As 7 carregam uma assinatura so nos primos medidos.
Nao interpreto — e da mesma familia que `OP-250` nomeia (`T_O = |O| · W`), e quem julga merito
e o `revisor-critico`.

## Custo estimado

Baixo para a variante de persistencia: `modelo_p_u_blind.js` ja calcula as 20 colunas; falta
escrever. Alto se a decisao for congelar `hist_sinais` — sao 5,19 tetos de bundle e nao ha
como sem decompor.

## Critério de morte

Falha se as 13 colunas ausentes existirem em algum artefato de texto do repositorio que a
montagem possa congelar — busca por `T_13`, `T_137`, `T_173` e pelos valores de `T_O` das 7
orbitas fora de `gate_orbitas_s1_311.csv` — porque entao o bundle e montavel e o bloqueio
esta errado. Falha tambem se `montar-contexto.js build` passar a resolver
`research/tarefas/*/outbox/**/*.csv`, porque ai a exclusao silenciosa medida acima nao
reproduz.

## Busca de duplicata

`OP-174` mede a mesma superficie (`montar-contexto.js` nao congela `.py` nem `.csv` de outbox
de tarefa concluida) e e a duplicata mais proxima; esta acrescenta o que ela nao diz — que o
`build` **nao falha**, so exclui — e amarra a consequencia a um criterio de morte concreto.
`OP-104` mede o teto contra o objeto errado, e nao cobre o caso em que a entrada excede o teto
por 5x. `OP-250` toca as mesmas orbitas pelo lado de `T_O = |O| · W`, nao pelo lado da montagem.

## Decisão

**Encerrada em 2026-08-25 pelo proprio criterio de morte dela**, por ordem do dono.

O criterio dizia: *"Falha se as 13 colunas ausentes existirem em algum artefato de texto do
repositorio que a montagem possa congelar"*. Elas existem agora, e a montagem congela:
[[research/evidencias/dados/TO-7-orbitas-residuais]] carrega as 7 orbitas x 20 primos em
**10.858 B** — 1,1% do teto de 1.000.000 B, contra os 5.185.649 B de `hist_sinais` que a
oportunidade mediu.

Das duas formas que a oportunidade propos, o dono escolheu a **persistencia**, nao a
decomposicao de `T-074`.

Conferido, e nao so afirmado:

- **as 7 colunas antigas reproduzem.** O gerador recomputou `T_61..T_113` das 7 orbitas e
  comparou com `gate_orbitas_s1_311.csv` celula a celula: 49 comparacoes, 49 iguais, mais os
  7 tamanhos de orbita. As 13 colunas novas saem do mesmo codigo;
- **o portao resolve.** Sonda `montar-contexto.js build` sobre manifesto de uma linha pedindo
  o documento novo devolve `sources` com ele (`origin: research`), `exclusions: []` e
  `unresolvedReferences: []` — contra a sonda registrada acima, que devolvia `sources: []` e
  a entrada como linha de exclusao.

O que esta oportunidade mediu sobre `montar-contexto.js` **nao** foi consertado e continua de
pe: `.csv` e `.js` de outbox seguem irresolviveis, e o `build` segue **excluindo em silencio**
em vez de falhar. O contorno aqui foi persistir o dado num `.md` com front matter, que
`researchFrameworkSource` resolve. A superficie continua em `OP-174`.

Achado colateral que esta oportunidade registrou — `T_O/|O|` constante — foi **medido de
novo com as 20 colunas e a redacao estava errada**: a invariancia e entre orbitas a primo
fixo, nao entre primos. Ver `OP-419`, que tambem mede a consequencia para o criterio de morte
de `T-074`.
