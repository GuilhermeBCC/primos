---
id: DEC-003
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# DEC-003 — decisão das dez oportunidades abertas

O dono delegou explicitamente: *"preciso que você decida da melhor forma sobre as OP abertas
/ o objetivo é ter um sistema confiável que gere descobertas novas"*. Este documento registra
as decisões e o critério que as produziu. Substitui `DECISOES-PENDENTES.md`, que existia
justamente porque a decisão ainda era do dono.

## 1. O critério, antes das decisões

Duas frases governam tudo abaixo, e vêm do objetivo declarado:

**Confiável** significa que o registro afirma só o que o artefato sustenta. Onde a evidência
já decide, decide-se agora. Onde não decide, **não se inventa** — rebaixa-se o que está
afirmado além do medido e registra-se o bloqueio.

**Gera descobertas** significa que dúvida não vira nota: vira **tarefa com critério de morte**.
Uma oportunidade que fica aberta esperando alguém pensar nela não produz nada; a mesma
dúvida convertida em experimento com condição de falha declarada produz resultado mesmo
quando o resultado é "as duas hipóteses estavam erradas".

**A restrição que não afrouxei:** nada foi escrito em `obsidian/`. A migração registra
`hash_legado` de 461 entidades e certificou 374 como `validada` contra esses hashes. Editar o
legado agora invalidaria a certificação que acabou de ser emitida — o remédio seria pior que
qualquer defeito desta lista.

## 2. O que faltava no sistema, e que é o verdadeiro conserto

Antes de decidir caso a caso, um achado sobre a arquitetura, que `C-043` expõe melhor que
qualquer outro:

> uma auditoria contradizendo um claim ficou arquivada **como evidência desse claim**, e o
> claim seguiu marcado `CONFIRMED` por três meses.

Nada no sistema ligava o parecer ao estado da entidade. O papel `revisor-critico` existia, o
protocolo existia, o tipo `avaliacao.revisao_critica` existia — e nenhum deles **bloqueava**
coisa alguma. Parecer que não fecha porta é igual a parecer que não existe.

**Foi instalada a porta.** `research/ferramentas/revisao-critica.js` emite e indexa pareceres;
`validar.js` recusa qualquer entidade em fase `migrada` que tenha parecer aberto com
severidade `bloqueante`. Levantar o bloqueio exige fechar o parecer, não contorná-lo. Há teste
cobrindo os quatro casos: não bloqueia em `validada`, bloqueia em `migrada`, cai quando o
parecer é resolvido, e não bloqueia com severidade `maior`.

Isto é o que mais aumenta a confiabilidade nesta rodada. As decisões individuais consertam
dez casos; a porta impede a classe.

## 3. Uma correção minha, achada ao decidir

`OP-010` dizia que `auditoria_r_crivo.cpp` refuta `C-043`, e chamava isso de "o achado mais
grave da migração". **Reproduzi os dois ajustes fora do C++ antes de agir**, e o quadro é
outro:

| ajuste | L (limite) | RMSE |
|---|---:|---:|
| 10 pontos | **+0,034148** | 0,0195 |
| 9 pontos (sem x=10⁹) | **−0,028887** | 0,00065 |

A auditoria imprime que *"AMBOS contradizem"*. **Só o de 10 pontos contradiz** — e é o pior
dos dois por 30× em RMSE, porque x=10⁹ é um outlier evidente. O ajuste defensável dá o mesmo
sinal do claim.

Três consequências, e todas mudam o que eu ia fazer:

1. **`C-043` não é retratável.** O sinal negativo sobrevive; retratar afirmaria que o
   enunciado caiu, e caiu o número, não o enunciado. A saída "mais barata" que `OP-010`
   recomendava estava errada;
2. **o número do claim é o limite do ajuste ruim com o sinal invertido** — `|+0,034148| ≈
   0,034`, coincidência de cinco casas. Isso não é evidência fraca, é procedência trocada;
3. **a auditoria tem um defeito próprio**, registrado como `OP-015`: o script está certo e o
   resumo do script está errado. Rodar o artefato não expõe isso — só comparar a saída com a
   conclusão expõe. É falha que reprodutibilidade sozinha não pega.

Registro isso em destaque porque é o tipo de erro que o resto deste documento existe para
impedir: eu tinha escrito uma conclusão mais forte do que a evidência sustentava, e só a
verificação independente derrubou.

## 4. As dez decisões

| OP | decisão | destino |
|---|---|---|
| `OP-003` W₃, duas causas | não decido qual causa é a real — decido **como se decide**: elas se separam por experimento | `T-012` |
| `OP-004` detector de tautologia | **saída mínima honesta**, não implementação completa | `T-013` |
| `OP-007` `C-020` | nem retratar nem trocar o tipo: achar o artefato ou rebaixar | `T-009` + `RC-C-020` bloqueante |
| `OP-008` `C-041` | número **está certo**; corrigir a citação e **varrer a classe** | `T-010` + `RC-C-041` maior |
| `OP-009` `C-097` | **dividir**, e só se a barreira for resultado próprio | `T-011` + `RC-C-097` bloqueante |
| `OP-010` `C-043` | **não retratar**; reescrever para o que os dados sustentam | `T-008` + `RC-C-043` bloqueante |
| `OP-011` retratações órfãs | separar órfã-correta de ligação-faltante; não tocar a terceira | `T-014` |
| `OP-012` F-08 sem documento | lista de claims **já resolvida** pela projeção; falta a prosa | `T-015` |
| `OP-013` 23 claims não listados | **encerrada por conserto estrutural** | — |
| `OP-014` claim direto em objetivo | **encerrada**: o modelo está certo, faltava o índice reverso | — |

### 4.1 Por que só duas encerram

`DECISOES-PENDENTES.md` §3 dizia: *"Nenhuma destas se resolve marcando a oportunidade como
encerrada sem tocar a causa"*. A regra vale, e por isso oito foram para `em_tarefa` e não
para `encerrada`.

As duas que encerram tocaram a causa, e tocaram no lugar certo — não nos casos, na
possibilidade deles:

- **`OP-013`** — reconciliar 23 listas à mão devolveria o defeito no próximo claim
  registrado. A lista de claims por fronteira passa a ser **gerada** do escopo que cada claim
  declara (`projetar-espinha.js`). Lista derivada não pode estar defasada em relação à fonte:
  o defeito deixa de ser possível, em vez de ser corrigido;
- **`OP-014`** — a decisão de arquitetura foi tomada: **um claim pode se ligar a uma fronteira
  ou direto a um objetivo, e as duas formas valem**. Verifiquei antes de decidir que os 4
  claims de `O-01` são conjunto distinto dos 4 de `F-01`, então não são claims mal escopados
  — forçá-los a passar por fronteira criaria uma fronteira artificial. O que faltava era o
  índice reverso, e a projeção agora o fornece.

### 4.2 As três severidades, e por que `C-041` não bloqueia

`C-020`, `C-043` e `C-097` receberam parecer **bloqueante**: nenhum dos três pode ter
autoridade transferida como está. `C-041` recebeu **maior**: o enunciado se sustenta, e o
defeito é o elo entre afirmação e artefato.

Essa distinção é o que impede a porta de virar burocracia. Bloquear tudo que tem defeito
pararia a migração inteira; bloquear só o que não se sustenta mantém a porta com significado.

## 5. O que estas decisões deixam em aberto — de propósito

- **a matemática de `OP-003` e `OP-004`.** Não decidi qual causa produz o sobreajuste de W₃
  nem se o domínio de `u` e `T₅` se estende a compostos. Não tenho como, e decidir por
  autoridade em vez de por medição seria exatamente o defeito que esta arquitetura combate.
  O que decidi foi o desenho do experimento e o critério de morte;
- **as três retratações da categoria (c)** — `R-09`, `R-10`, `R-12`. Alinhá-las aos claims
  altera o registro canônico e `pendencias.md` já as registra como bloqueadas por revisão
  científica. Continua sendo a resposta certa;
- **as 51 OPs do ROADMAP legado**, os **57 `talvez`** restantes e a **fusão da branch**.
  Nenhuma delas é oportunidade aberta na fila, e o dono não pediu decisão sobre elas.

## 6. Limite desta decisão

Não altera nenhum claim, não retrata nada, não escreve em `obsidian/`, e não fecha nenhum dos
oito casos encaminhados — cria o caminho pelo qual eles se fecham. Oito tarefas com critério
de aceitação declarado, quatro pareceres com menor conserto nomeado, e uma porta que impede
promoção enquanto o parecer estiver aberto.
