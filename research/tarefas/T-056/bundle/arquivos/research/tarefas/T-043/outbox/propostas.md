---
id: PROP-T-043
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
decidido_por: agente-2
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: as duas celulas de E(X) de MED-C108 estao no corte errado, e o defeito e do programa
- tipo: defeito
- porque: `MED-C108` publica `E(20000) = 2201.3` e `E(100000) = 9584.3`; a reconstrucao
  independente de `T-043` mede `2200.6865` e `9583.1326` no corte `p <= X`, e `2201.3134` e
  `9584.2682` no corte que inclui um primo alem. As colunas derivadas confirmam o segundo em
  ambas (`1.0900`/`0.9732`/`0.0268` e `1.1034`/`0.9992`/`0.0008`). Das 9 linhas so tres tem
  primo-fronteira split (`a_p != 0`) e portanto conseguem discriminar os cortes: `20000` e
  `100000` casam com o corte errado, `10^6` com o correto — exatamente o que um acumulador que
  soma antes de testar o corte prediz, ja que a lista termina em `XMAX = 10^6`. A hipotese de
  transcricao esta refutada em `X = 10^5`: a unica publicacao anterior nessa escala e
  `REV-T-033` §2.3, que traz `1.1033` e `0.9991` — o corte **correto** —, logo `9584.3` foi
  produzido, nao copiado. O que se ganha: duas celulas certas e um bug de fronteira nomeado. O
  que se perde ao nao fazer: um documento de evidencia declarado `confirmado_no_escopo` com
  duas celulas erradas e um programa que ninguem pode inspecionar (`OP-109`). **Nao afeta
  conclusao alguma**: `1.0818` em `10^6`, o pico em `5*10^4` e a nao-monotonicidade sobrevivem
  todos, e a nao-monotonicidade fica marginalmente mais forte (minimo `0.0009`, nao `0.0008`).

### oportunidade: a celula de C-108 no REGISTRY cita um arquivo de 4 escalas para uma medicao de 9
- tipo: defeito
- porque: a linha 110 abre citando `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`
  e em seguida reporta `9 escalas ate X=10^6 (78.495 primos)`, `0.9976`, `1.107`, `1.082`,
  `1.1515` e `1.0845`. Medido no arquivo citado, congelado no bundle: **zero** ocorrencias dos
  oito numeros, e **4** escalas publicadas, de `2000` a `20000`. A fonte real e
  `research/evidencias/externas/MED-C108-razao-ate-1e6.md`, que ocorre **zero** vezes nos
  31.434 bytes do `REGISTRY`. A convencao existe e foi aplicada ao documento-irmao: `MED-C081`
  e citado com caminho completo duas vezes (linhas 30 e 130). O que se perde ao nao fazer: quem
  seguir a citacao do claim mais recente da F-02 nao encontra a evidencia que o sustenta. A
  linha vive em `obsidian/`, intocavel pelo fluxo — isto e decisao do dono, nao edicao.

### oportunidade: os 4 valores legados de E(X) nao tem, no bundle, programa que os gere
- tipo: defeito
- porque: `verify_r09_wall_resultado.md:21` atribui a tabela de `E(X)` ao script
  `verify_r09_wall_shuffle.js`. O script esta congelado no bundle e foi lido inteiro: ele
  acumula `S += seq[i]/sqrt(p)` (linha 18), imprime 8 coisas (contagem de primos, sanidade CM,
  theta real, theta do shuffle, se cai na distribuicao, veredito e duas notas) e **nunca calcula
  `soma a_p^2/p`**. Os 4 valores que `MED-C108` toma como base de fidelidade nao tem gerador
  identificavel. Esta lacuna e **distinta de `OP-109`**, que e sobre o programa de `MED-C108`:
  aqui e o lado legado da mesma ausencia, e e a raiz do off-by-one, ja que `2201.3` entrou na
  literatura do projeto por um caminho que ninguem consegue reexecutar.

### oportunidade: a celula de C-108 credita ao shuffle §27 uma confirmacao que o shuffle nao produz
- tipo: defeito
- porque: a linha 110 afirma `Invariancia a ordem confirmada por shuffle (§27)`. O §27 mede
  `theta` de `S(X) = soma a_p/sqrt(p)`, real contra embaralhado — outra quantidade. A
  invariancia a ordem de `soma a_p^2/p` e verdadeira por construcao, e `REV-T-033` §2.4 ja a
  classificou como controle que *"nao pode falhar"*. `menor`, mas e a segunda vez que o mesmo
  controle e contado como evidencia.

### tarefa: medir se o teto de precisao de 9.49e7 invalida as somas de C-012 medidas a 1e8
- objetivo: as somas `S_1`, `psi_E` e `S_3` de `C-012` foram computadas a `X = 10^8` sobre
  `5,76M` primos; se a implementacao reduziu produtos de dois residuos `< p` em ponto flutuante
  de 53 bits, entao para `p > 94.906.265` o produto `p^2` excede `2^53` e a reducao modular
  silenciosamente erra — o que atinge os primos da ultima decada da faixa.
- morte: localizar a implementacao de `C-012` e medir o tipo usado na multiplicacao modular. Se
  ela usa inteiro de 64 bits, `__int128`, Montgomery, ou qualquer aritmetica exata — ou se a
  curva e avaliada por um caminho que nao multiplica dois residuos —, o risco nao existe e esta
  tarefa morre. Morre tambem se a contagem de primos afetados (`p` entre `9,49e7` e `1e8`) for
  zero na faixa efetivamente somada.
- porque: `T-043` §2.4 mediu o teto (`floor(sqrt(2^53)) = 94.906.265`) e verificou que ele e
  **comum aos dois metodos** discutidos em `MED-C108` — exponenciacao modular e tabela de
  residuos. Em `10^6` nenhum chega perto, e por isso a medicao revisada esta a salvo. Mas
  `MED-C108:91-94` deixa explicitamente aberta a pergunta `§3.5-B3` — se verificar a `10^6`
  autoriza retratar claims medidos a `10^8`–`10^9` — e a resposta depende de saber se o lado
  `10^8` foi computado com aritmetica que aguenta a faixa. Isto e medivel e barato, e decide
  uma pergunta que hoje esta parada. **Nao proponho reexecutar `C-012`**: proponho medir o tipo
  aritmetico da implementacao dele.

## Decisão de agente-2 em 2026-08-16

- **criada** `T-056` — medir se o teto de precisao de 9.49e7 invalida as somas de C-012 medidas a 1e8
- **recusada** 1 (as duas celulas de E(X) de MED-C108 estao no corte errado, e o defeito e do programa): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (a celula de C-108 no REGISTRY cita um arquivo de 4 escalas para uma medicao de 9): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (os 4 valores legados de E(X) nao tem, no bundle, programa que os gere): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (a celula de C-108 credita ao shuffle §27 uma confirmacao que o shuffle nao produz): encaminhar por 'node research/ferramentas/oportunidades.js criar'
