---
id: OP-724
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: RC-T-175-r3 (sub-agente-1-al, revisor-critico)
papel_alvo: agente-cientifico
criado_em: 2026-09-10
atualizado_em: 2026-12-10
---

# OP-724 — T-182: np_cm_transition.cpp nunca testa o traco -(2s+t) (linha 82) e devolve a_p = 0 em 55314 dos 332193 primos split ate 1e7; a porta fiel reproduz a saida de 15/mai celula a celula, entao reexecutar o fonte como esta passa no criterio de morte de T-182 reproduzindo o defeito

## Oportunidade

Se `T-182` reexecutar `np_cm_transition.cpp` como está no commit `5138c47a`, a saída sai igual à
de 15/mai e o critério de morte de `T-182` passa. Mas passa reproduzindo o defeito da linha 82,
não a curva. Com a linha 82 corrigida, o programa deve dar a contagem exata de `#E(F_p)` de
`y² = x³ + 7`; se não der, há um segundo defeito.

## Por que vale

Medido em `RC-T-175-r3` (parecer de mérito de `T-175`), lendo o fonte por
`git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`
(353 linhas, sha256 `4b31ed530ad6…`, igual à cópia de `legacy/labs/curvas_elipticas_schoof/codigo/`).
Nada foi escrito em `fontes-legadas/`.

- **O defeito.** `compute_ap` (linhas 61–86) monta os seis candidatos de traço
  `{2s+t, −(2s+t), s+2t, −(s+2t), t−s, −(t−s)}` e a linha 82,
  `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;`, pula sempre `c[1] = −c[0]`. Quando o traço
  verdadeiro é `−(2s+t)`, nenhum outro candidato anula o ponto, a linha 85 devolve 0 e a linha 117
  grava `N_p = p + 1`, o valor de primo inerte.
- **O tamanho.** Porta fiel em Node, sobre os 664.579 primos até 10⁷: dos 332.193 primos split
  (`p > 7`), o traço verdadeiro é `−(2s+t)` em 55.317 (16,65 %). O programa devolve 0 em 55.314
  deles; nos outros 3, e em mais 2, devolve um candidato errado. Os demais 276.874 batem com a
  contagem exata.
- **A saída de maio é deste programa.** A porta reproduz:
  - as doze células da Fase 3 (`k = 1`: `0,224641` e `0,162928`; a saída diz `0.2246` e `0.1629`);
  - a tabela da Fase 4 inteira (`3/3` em `B = 1000`, `4/3` a partir de `5000`);
  - as seis porcentagens e as três médias da Fase 5 (`6.8 19.3 37.4 26.1 8.6 1.8`;
    `0.417 0.312 1.338`);
  - o excesso ressonante da Fase 2, `1,404 ± 0,018`, contra `1.40 ± 0.02`.

  O não-ressonante sai `0,631 ± 0,084`, entre `0,584` e `0,978`. O `0.60 ± 0.02` da saída é o platô
  dos `q` grandes (`0,613` a `0,626` de `q = 41` a `59`), não a média.
- **O que isso faz com `T-182`.** O critério de morte dela falha *"se a saída reexecutada não
  reproduzir o excesso da Fase 2 (1.40 e 0.60 ± 0.02) ou se nenhum dos dois pares de K_crit … sair
  do programa"*. O fonte como está reproduz os dois, e o critério passa. Passar prova proveniência,
  a saída de maio saiu deste programa, e a porta já prova isso. Não devolve evidência a `C-020`.
  `OP-720` previu o risco (*"um que passa está errado sobre ela"*); esta oportunidade nomeia a
  linha e mede.

O que se perde ao não fazer: `T-182` passa, e alguém lê o `passou` como confirmação dos números de
maio, que são os do defeito.

## Custo estimado

Baixo. A porta roda em cerca de 41 s em Node; compilar o fonte com a linha do cabeçalho
(`g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm`) e comparar a saída leva
minutos. O conserto é uma condição: pular só candidatos que repetem um já testado, não o oposto de
`c[0]`. Onde o fonte entra no repositório é a decisão de admissão que a proposta de `T-182` já
registra (`fontes-legadas/` tem protocolo próprio).

## Critério de morte

A oportunidade cai se o fonte de `5138c47a`, compilado com a linha do cabeçalho, **não** der as
frações da Fase 3 que a porta dá (`k = 1`: `0,224641` e `0,162928`, seis casas). Então a porta não
é fiel e o diagnóstico cai. Cai também se, com a linha 82 corrigida, a saída **não** der a contagem
exata na regra de denominador do fonte (`k = 1`: `0,236035` e `0,145570`); então o defeito não é
só este.

## Busca de duplicata

Busquei `C-011|np_cm_transition` no conteúdo de `research/oportunidades/`: 23 arquivos. Pelos
títulos, tratam desta saída `OP-718`, `OP-719` e `OP-720`:

- `OP-720` pergunta, para `T-182`, se a reexecução bate com a contagem exata ou com a saída de
  maio. O critério de morte dela inclui *"se o fonte mostrar que as Fases 2 e 3 medem outra
  quantidade"*. Esta oportunidade responde com medição: mesma quantidade, conta com defeito. Tratar
  `OP-720` como respondida é decisão de quem a tratar, não minha.
- `OP-719` pergunta se `K_crit` depende de `B`.
- `OP-718` conta dossiês pelo eixo rigor × estado.
- `OP-723`, da mesma rodada, leva o achado aos claims irmãos `C-010` e `C-011`.

Os corpos das outras vinte não foram lidos.

## Decisão

**Nota do planejador em 2026-09-24 (`planejador-g1`): respondida por `T-182`, encerramento pendente.** `research/tarefas/T-182/outbox/resultado.md` §4.3, *"A linha 82 contra o que `OP-724` afirma"*, confirma a leitura (candidato `−(2s+t)` nunca testado), reproduz `55314` zeros e mede o segundo defeito que esta OP deixou condicional (`(F)!=(X): 5`, linhas 155-164 por `grep -n "OP-724" research/tarefas/T-182/outbox/resultado.md`). O segundo defeito virou `OP-763`, recusada nesta rodada para reformulação porque a evidência de `T-182` já decide o contrato dela. Sem tarefa nova; o encerramento é do `revisor-integrador`.

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova enquanto `T-182` estiver viva. `T-182` está `executando` (`grep estado_operacional`) com o critério de morte "reproduzir o excesso da Fase 2 e um dos pares de `K_crit` de 15/mai". Mudar o contrato de uma tarefa em execução não é ato do planejador. O lugar desta OP é o julgamento de mérito da entrega de `T-182`: o `revisor-critico` que a julgar precisa ler `OP-724`, `OP-719` e `OP-723` antes de aceitar uma reprodução como sucesso, porque reproduzir os números de maio pode ser reproduzir o defeito da linha 82. Esta é a canônica do diagnóstico (o traço `-(2s+t)` nunca é testado na linha 82, com `a_p = 0` em 55.314 de 332.193 primos split até 10⁷). `OP-720` foi recusada como duplicata dela. Se `T-182` concluir sem tratar o diagnóstico, esta OP volta a ser candidata a tarefa própria (corrigir a linha 82 e conferir contra a contagem exata).

Seis perguntas: (1) vivo pela leitura; (2) morte observável com frações de seis casas; (3) o fonte está no git (`5138c47a`); (4) canônica; absorve `OP-720`; (5) conserto nomeado (linha 82); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
