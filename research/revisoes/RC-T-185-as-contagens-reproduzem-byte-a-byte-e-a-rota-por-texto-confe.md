---
id: RC-T-185
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-185
ator: agente-3
severidade: menor
estado: aberta
origem: revisao-critica de RES-T-185
criado_em: 2026-09-23T21:00:58-03:00
atualizado_em: 2026-09-23T21:00:58-03:00
---

# RC-T-185 — as contagens reproduzem byte a byte e a rota por texto confere as 1.296 remocoes; 94 de 145 pares de A por troca de argmax passam pelo piso 0,1 de horas()

A pergunta e a linhagem são de Guilherme Farias Lima. Este é o parecer de mérito de `agente-3`, no papel
`revisor-critico`, contra `RES-T-185` (`research/tarefas/T-185/outbox/resultado.md`), entrega executada por
`agente-1`. Postura: refutar. Rodei tudo abaixo sobre uma **cópia** de `bundle/` e `outbox/` de `T-185` num
diretório de rascunho (`cp -r bundle outbox <rascunho>/run/`), para não sobrescrever `outbox/tabelas/` da
entrega. O caminho relativo do instrumento (`__dirname/../../bundle`) resolve igual na cópia.

## Contrato e execução

**O que foi prometido** (`tarefa.md`): remover cada uma das 1.296 linhas da cadeia congelada, refazer o replay
com o instrumento de `T-123` e contar quantas remoções invertem algum dos 50 vereditos, quais, e por qual
caminho. Critério de morte: nenhuma inversão.

**O que eu reproduzi:**

- Rodei `node codigo/contar-remocoes-evento.js > tabelas/medicao.re.txt` na cópia. Saiu com `exit=0`. O
  `sha256` LF de `remocoes.csv` deu `df40f9da...374b` e o de `inversoes.csv` deu `9bd7539c...136`, iguais aos
  publicados em `RES-T-185` sec. 11. `cmp` das duas tabelas contra as da entrega: idênticas. `diff` de
  `medicao.txt` difere só na linha de benchmark (na minha corrida, parede de 105,8 s).
- **Segunda rota nas 1.296 remoções, não só nas 15 escolhidas depois do resultado.** Rodei
  `node codigo/conferir-rota-texto.js $(seq 1 1296)` na cópia. Saída: `rota texto x remocoes.csv: 1296
  iguais, 0 divergentes`. A amostra de 15 da entrega (sec. 2) foi escolhida depois de ver o resultado, e a
  própria entrega declara isso. Agora ela deixa de ser a única âncora.
- Recontei os números com `awk` sobre as tabelas entregues (comandos no fim):
  - 115 remoções invertem algum veredito (54 em A, 113 em Q);
  - 428 pares governantes (162 em A, 266 em Q);
  - as leituras literal e guarda são iguais à governante em **todas** as 1.296 linhas: 0 diferenças coluna a
    coluna, e não só no total;
  - por classe (remoções / que invertem): `primeira` 114/70, `meio` 1.068/44, `ultima` 114/1. Com
    `at > maxT`: 1, 8 e 4;
  - `multiW_op726` = 207, e 113 das 115 remoções que invertem estão entre elas;
  - por dia do evento removido: 6 em 08-11 e 13 em 08-12;
  - `INV_A` e `INV_Q` por nome são iguais aos da sec. 3.2;
  - zero pares de `S15`, `S17` ou `S22`;
  - os 34 pares "C1 do argmax" são todos de `G1`, com as mesmas 17 linhas em A e em Q.
- Conferi no dado as premissas do laço (script `rival-empate.js`, abaixo):
  - 114 tarefas, e **0** pares de linhas com `at` decrescente dentro de uma tarefa. O `dt < 0 → continue` de
    `vazaoAsOf` nunca é exercido, então nenhuma inversão vem de remover uma linha fora de ordem;
  - 0 tarefas de linha única, o que confirma que a classe `unica` fica vazia.

**Lacuna:** nenhuma entre o prometido e o medido. A contagem e o critério de morte estão certos.

## Achados

### 1. `menor` — em `A`, a maioria das trocas de argmax passa pelo piso de resolução `0,1` de `horas()`, e a leitura da sec. 3.3 não diz isso

A leitura da sec. 3.3 é: "o evento move `s`, e `A` e `Q` são razões de `s`". Medi com `rival-piso.js`
(abaixo) os **145** pares de `A` cujo mecanismo é "troca de argmax":

- em **94**, o `minS` do argmax da base ou do argmax novo vale `0,1` (o piso de resolução a 1 casa), na base
  ou depois da remoção;
- em 144 dos 145, o `minS` de um dos dois `W` muda.

Ou seja: em `A`, o caminho dominante passa em grande parte pelo **denominador** `min s` entrando no piso de
quantização ou saindo dele. A entrega descreve esse mecanismo só para `G3` (anomalia 1) e, na sec. 10, só o
chama de "específico desta cadeia". Os outros 51 pares de `A` não tocam o piso. Não medi `Q` aqui (266 pares,
calculados por quantis).

O achado não invalida nada. O critério de morte cai com folga mesmo tirando todos os pares de `A`: 113
remoções invertem `Q`. E a resolução de 1 casa é entrada fixa (instruções sec. 3). O defeito é outro: a
leitura descritiva da sec. 3.3 é mais geral do que o dado de `A` permite.

**Menor conserto:** uma frase na sec. 3.3 (ou 4) dizendo que, em `A`, 94 de 145 trocas de argmax envolvem
`minS = 0,1` num dos dois `W`, com o comando. Não precisa recontar nada.

### 2. `menor` — a margem até o segundo colocado não é publicada, e é ela que separa "um evento basta" de "empate quebrado"

A entrega trata o empate `A(1d) = A(2d) = A(3d)` de `G3` como explicação rival, mas mede esse empate só ali.
Medi em todas as grades, com `I.grupoTopo` do instrumento sobre a base:

- **`G3|A` é o único empate de topo** nos 50 vereditos. Ele responde por exatamente **32** dos 394 pares por
  troca de argmax: os 32 em que `G3` sai de `POS_A`;
- os outros **362** vêm de grades sem empate. A margem relativa `(1o - 2o)/1o` nelas vai de 0,013 (`S2|A`,
  `S5|Q`) a 0,742 (`S10|A`).

Isso **fortalece** a leitura da entrega: a troca de argmax não é só quebra de empate. Mas a entrega não
mostrou isso, e sem a margem o leitor não distingue os dois casos.

**Menor conserto:** publicar a margem da base ao lado de cada veredito invertido, ou citar esta medição.

## Explicação rival

1. **Quebra de empate de topo (desempate `C3`).** É a explicação mais barata para "a troca de argmax domina".
   Medida: explica 32 dos 394 pares, todos de `G3|A`. **Excluída** como explicação do todo.
2. **Artefato de quantização de `horas()` a 1 casa.** Explica 94 dos 145 pares de `A` (achado 1). **Não
   excluída para `A`.** É compatível com a conclusão da entrega, que não a nega, mas a leitura da sec. 3.3 não
   a nomeia.
3. **Remoção de linha fora de ordem temporal** (o instrumento descarta `dt < 0`). A cadeia tem 0 pares
   decrescentes. **Excluída.**
4. **Erro de semântica em `semLinha`.** A rota independente por texto concorda em 1.296 de 1.296 remoções.
   **Excluída.**
5. **Classe `primeira` como artefato da convenção `i === 0 ? "criada"`.** Remover a linha de criação
   re-rotula a passagem seguinte (anomalia 2), e 70 das 115 remoções que invertem são da classe `primeira`.
   Isso é semântica do instrumento, declarada pela entrega (sec. 3.4 e anomalia 2), e o critério de morte não
   depende dela: só a classe `meio` já dá 44 remoções que invertem, e `ultima` dá 1. Não é achado.

## O que não caiu

- O critério de morte **não dispara**: 115 das 1.296 remoções invertem algum veredito, reproduzido por duas
  rotas sobre as 1.296.
- Todos os números das secs. 3.1 a 3.6 que recontei batem com as tabelas entregues.
- As três leituras coincidem linha a linha, e não só no total.
- `S15`, `S17` e `S22` não invertem por nenhuma remoção, e os 34 pares de `C1` são todos de `G1`.
- **Pergunta 9.** As afirmações de ausência da entrega ("degeneração e `Q` infinito/nulo não ocorreram",
  "nenhuma tarefa de linha única", "`S15`/`S17`/`S22` não invertem") são contagens sobre as tabelas, e as que
  conferi reproduzem. A remissão a `RES-T-125` sec. 7 confere com o texto congelado no bundle: "`kappa` nao e
  cota superior nem inferior do numero de eventos".
- **Pergunta 10.** Li as Exclusões de `bundle/prova-contexto.md`. A única que toca o que achei é a de
  `T-120`/`T-122` (resolução de `horas()`). Essas fontes mediriam o achado 1 por outro caminho, mas a
  resolução é entrada fixa desta tarefa e a contagem não muda. Não bloqueia. A tabela de referências não
  resolvidas está vazia.
- **Gate de tautologia** (papel sec. 3): não se aplica. A entrega é uma contagem, não uma fórmula fechada.
- Não há `outbox/propostas.md`: a entrega declara "Nenhuma proposta", e `find outbox` confirma.

## Oportunidades

Não registrei nenhuma. Os dois achados se consertam com uma frase dentro desta entrega. A pergunta "quanto das
inversões sobrevive a 3 casas" já é limitação declarada da linhagem (`RES-T-125` sec. 8, item 1).

## Comandos e scripts

Os dois scripts ficaram no rascunho de `agente-3`; estão descritos aqui para que dê para regenerá-los.

Recontagens, rodadas em `research/tarefas/T-185/outbox/tabelas/`:

```
awk -F, 'NR>1 && ($12!=""||$13!=""){t++; if($12!="")a++; if($13!="")q++} END{print t,a,q}' remocoes.csv   # 115 54 113
awk -F, 'NR>1{if($12!=$14||$13!=$15)dl++; if($12!=$16||$13!=$17)dg++} END{print dl+0,dg+0}' remocoes.csv  # 0 0
awk -F, 'NR>1{c[$5]++; if($12!=""||$13!="") i[$5]++; if($7==1) m[$5]++} END{for(k in c) print k,c[k],i[k],m[k]}' remocoes.csv
awk -F, 'NR>1 && $11==1 && ($12!=""||$13!="")' remocoes.csv | wc -l                                          # 113
awk -F, 'NR>1 && $5=="naoDegenerada" && $12=="C1 do argmax"{print $6}' inversoes.csv | sort | uniq -c       # 34 G1
```

**`rival-empate.js`** (roda na cópia):

- carrega a cadeia com `I.carregarCadeiaCongelada()`;
- conta pares de `at` decrescente e tarefas de uma linha;
- roda `I.passagem(cadeias,10,10)` e calcula `I.grupoTopo(porW,"A"|"Q")` por grade;
- cruza com as linhas `naoDegenerada` de `inversoes.csv` por estatística, mecanismo, "base empatada?" e
  "argmax novo no grupo empatado?".

Saída: `Q troca/sem empate 249; A troca/empatada 32; A troca/sem empate 113; A C1 17; Q C1 17`. Único grupo de
topo com tamanho >= 2: `G3|A 1/2/3`.

**`rival-piso.js`:**

- pega cada linha de `inversoes.csv` com leitura `naoDegenerada`, estatística `A` e mecanismo "troca de
  argmax";
- refaz `I.passagem` sem a linha `k`, com o mesmo `parse` de `conferir-rota-texto.js`;
- testa se algum `minS` do argmax da base ou do novo, na base ou depois da remoção, é `=== 0.1`.

Saída: `145 pares; piso&min&max 72; piso&min 22; sem piso&min&max 50; sem piso&so max 1`.
