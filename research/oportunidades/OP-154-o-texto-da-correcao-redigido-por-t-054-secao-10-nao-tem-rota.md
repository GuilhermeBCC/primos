---
id: OP-154
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-054, atestado de conformidade de agente-2 em 2026-08-18
papel_alvo: planejador
criado_em: 2026-08-18
atualizado_em: 2026-08-31
---

# OP-154 — o texto da correcao redigido por T-054 secao 10 nao tem rota de aplicacao: a entrega e R2, e revisor-integrador secao 5 proibe R2 na superficie canonica, entao REGISTRY linha 208 e a Rota 22 fecham T-054 sem a nota que a tarefa foi criada para redigir

## Oportunidade

`T-054` foi criada para redigir a correcao da linha 208 do `REGISTRY` e da Rota 22, e redigiu-a
na secao 10 da entrega; mas nenhum papel do fluxo pode aplica-la, porque a entrega declara
`rigor_alcancado: R2` e `revisor-integrador.md` secao 5 diz textualmente *"e proibido integrar
R0/R1/R2 na superficie canonica, mesmo com red team completo"* — logo a tarefa fecha
`concluida` e a superficie canonica continua exatamente como `OP-119` a mediu.

## Por que vale

Medido no atestado de conformidade de `T-054`, em 2026-08-18:

1. **a entrega e R2 e o piso da superficie canonica e R3.** O executor declarou R2
   (`outbox/resultado.md`, frontmatter `rigor_alcancado: R2`) e o critico endossou
   (`RC-T-054`, "O que nao caiu": *"R2 e o rigor certo. Seis escalas e uma configuracao"*).
   `revisor-integrador.md` secao 5 barra R2 na superficie canonica sem excecao;
2. **o texto redigido tambem nao esta aplicavel como esta.** `RC-T-054` (severidade `maior`,
   estado `aberta`) mediu dois excessos dentro da propria secao 10: o Achado 1 mostra que
   *"verificada por dois mecanismos independentes"* da secao 10.2 e falso — os dois caminhos
   sao a mesma identidade de base (45/45 testes em base composta), computados no mesmo laco
   sobre o mesmo crivo; e o Achado 4 mostra que *"esta superada pela secao 4.7 da Rota 24"* da
   secao 10.1 e inferencia cronologica sem cronologia, com rival mais barata nao construida;
3. **o resultado que sustenta a correcao regenera.** Reexecutei nesta rodada: `sha256` do
   `.c` = `e42398...3938f`, 3.553 B; CSV com `sha256 = aca7a05...52d1c`; `rc = 0`; 2,352 s;
   `pi(n)` exato em 10^6/10^7/10^8. O problema **nao** e a medicao, e sim a rota.

**O que se perde ao nao fazer:** a linha 208 do `REGISTRY` e a Rota 22 continuam afirmando
`3/2` com `Q.E.D.` e sem nota nenhuma, com `OP-119` fechada em `em_tarefa -> resolvida` por uma
tarefa que mediu tudo e nao pode registrar nada. O texto correto existe, escrito, dentro de uma
`outbox/` que ninguem le depois do fechamento — que e a mesma familia de `OP-027` (achado
correto que nao chega a quem poderia usa-lo).

## Custo estimado

Baixo para decidir, e a decisao e de norma, nao de matematica. Ha duas saidas possiveis e elas
sao materialmente diferentes:

- **(a) elevar a evidencia a R3** — `revisor-integrador.md` secao 5 aceita `metodo alternativo
  independente`, e `RC-T-054` ja produziu um: a decomposicao exata `Omega_mid = meia` em todos
  os seis degraus, que prova por medicao o "se e somente se" da linha 55. Custo: uma tarefa que
  consolide isso como segunda configuracao e redeclare o rigor;
- **(b) reconhecer que nota de divergencia nao e adicao de claim** e nao esta sob o piso R3 —
  nesse caso o piso precisa dizer isso, porque hoje nao distingue *afirmar na canonica* de
  *anotar que a canonica se contradiz*.

O caro e escolher, e a escolha e do planejador.

## Critério de morte

A tarefa derivada **falha** se:

1. a leitura desta oportunidade estiver errada — isto e, se existir no fluxo uma rota escrita
   por onde entrega R2 anota a superficie canonica sem atravessar o piso da secao 5, e ela for
   citada com arquivo e linha. Nesse caso o defeito e desta oportunidade e nao do fluxo;
2. ou se a saida escolhida for (a) e a segunda configuracao nao reproduzir: `Omega_mid = meia`
   deixando de ser exato em qualquer um dos seis degraus, ou `Omega_big = pi(2n) - pi(n)`
   deixando de ser exato, medidos do `.c` instrumentado e nao reusados de `RC-T-054`.

## Busca de duplicata

Buscadas todas as 153 oportunidades por `rota 22`, `Rota_Teorema_Soma_Valoracoes_Central`,
`linha 208`, e pelos padroes `R2 .* superficie`, `nao pode ser aplicad`, `sem rota de
aplicacao`. Encontradas 7 que citam a Rota 22 ou a linha 208, e **nenhuma cobre esta**:

- `OP-119` (`em_tarefa`) e a origem — ela mede a divergencia de valor, nao a falta de rota;
- `OP-144` e a hipotese de uniformidade da regiao 1; `OP-145` e a secao 4 contra o script que
  ela nomeia; `OP-146` e a acao `Citar [Teorema conhecido]` nunca aplicada; `OP-147` e a perda
  de 2 de 5 ocorrencias pela lista de grafias; `OP-149` e o "modelo nulo" do manifesto;
  `OP-121` e o rotulo `consistente com X` sem nomear teorema. Todas sao sobre *o que* corrigir;
  esta e sobre *nao haver por onde*;
- os dois padroes de rota nao retornaram nada.

## Decisão

**Recusada pelo planejador em 2026-08-31.** O "menor conserto" não está nomeado como tarefa única: a própria oportunidade oferece duas saídas materialmente diferentes (a: elevar a R3; b: redefinir o piso para distinguir nota de divergência de adição de claim) e diz textualmente que escolher entre elas é o caro. Isso é decisão de norma que precede qualquer tarefa executável, não uma tarefa em si; e a fila de tarefas está no teto (22/12), sem vaga para abrir exceção agora. Fica registrada para o dono decidir o rumo antes de virar tarefa.
