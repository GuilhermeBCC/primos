---
id: bundle:41c2bf81-92d8-4cea-9aca-ea24f5936446:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:41c2bf81-92d8-4cea-9aca-ea24f5936446
---

# Contexto — T-101

## research/revisoes/RC-T-101-nome-livre-seleciona-silenciosamente-a-contagem-alvo.md

---
id: RC-T-101
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-101
severidade: bloqueante
estado: aberta
origem: T-101
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-101 — Nome livre seleciona silenciosamente a contagem-alvo

## Contrato e execução

**Prometido.** A `T-101` pede um gate que receba pela linha de comando uma
candidata declarada em JSON, avalie exatamente seus monomios racionais em
`q,a`, confronte-a com as contagens de cliques e reproduza como regressao as
oito linhas e os tres casos de representacao multipla da `T-095`. A entrega
conclui que o artefato pode suceder o teste embutido como instrumento
parametrizavel.

**Executado.** Rodei `node
research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --regression`: o
processo terminou com codigo `0`, reproduziu as oito contagens declaradas e
marcou como `PASSOU` os tres controles de representacao multipla e os tres
controles de entrada invalida. Rodei tambem `node --check` no mesmo arquivo,
que terminou com codigo `0`.

**Lacuna.** O campo livre `name` nao e apenas rotulo: em
`gate-tautologia-cli.js:234-235`, ele seleciona silenciosamente qual coluna sera
usada como esperado. Somente o valor literal `c3` escolhe `row.c3`; qualquer
outro nome, inclusive um nome valido e documentado pela gramatica, escolhe
`row.c4`. Assim, a mesma candidata matematica recebe vereditos diferentes
quando apenas seu nome muda.

## Achados

### Achado 1 — `bloqueante` — renomear a mesma candidata muda o alvo e o veredito

Usei duas entradas com os mesmos tres monomios da formula de `c3`, mudando
somente `"name":"c3"` para `"name":"renamed"`. Os comandos foram:

```powershell
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --candidate-json '{"name":"c3","terms":[{"coef":"1/48","q":3},{"coef":"-1/8","q":2},{"coef":"5/48","q":1}]}'
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --candidate-json '{"name":"renamed","terms":[{"coef":"1/48","q":3},{"coef":"-1/8","q":2},{"coef":"5/48","q":1}]}'
```

O primeiro imprimiu `veredito: continua_valendo_em_nao_primo` e terminou com
codigo `0`; o segundo imprimiu `veredito: nao_reproduz_contagem` e terminou com
codigo `2`. `parseCandidate` aceita ambos os nomes pela expressao regular da
linha 49, enquanto `runCandidate` converte todo nome diferente de `c3` em alvo
`c4` nas linhas 234-235. A documentacao declara `name` como campo permitido,
mas nao declara essa semantica nem restringe o dominio a `c3|c4`.

Isso bloqueia a conclusao de que o gate e um sucessor parametrizavel seguro: o
resultado depende de metadado textual nao documentado, e erro de nome nao e
rejeitado — ele testa outra quantidade.

### Achado 2 — `menor` — `countOk` compara uma expressao consigo mesma

Em `gate-tautologia-cli.js:234-236`, `expected` recebe a coluna escolhida por
`candidate.name` e `countOk` recalcula exatamente a mesma expressao para
compara-la com `expected`. Logo `countOk` e sempre verdadeiro e `allCounts` nao
valida contagem alguma. A regressao separada confere as oito contagens contra
constantes, portanto este achado nao derruba por si so o criterio de morte; ele
apenas torna enganosa a aparencia de uma segunda conferencia dentro de
`runCandidate`.

## Explicação rival

**Rival mais barata:** a regressao passa porque suas candidatas embutidas usam
exatamente os nomes especiais `c3` e `c4`, e nao porque a interface generica
separe de modo robusto a candidata da quantidade confrontada. O teste de
renomeacao confirma essa explicacao: monomios e valores avaliados permanecem
identicos, mas o veredito muda porque o alvo oculto muda.

**Rival computacional:** o resultado poderia vir de aritmetica de ponto
flutuante ou de avaliacao de codigo arbitrario. Ela caiu na inspecao do
artefato: coeficientes passam por `BigInt` racional, os expoentes aceitos sao
somente `q` e `a`, e `rg -n "\\beval\\s*\\(|new Function"
research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js` nao encontra
mecanismo de avaliacao dinamica no arquivo entregue.

**Rival da representacao:** uma escolha de `(r,e)` poderia mudar a contagem no
mesmo `q`. Ela caiu nos tres controles executados pela regressao, que marcaram
`PASSOU` para `q=25`, `q=49` e `q=121`.

## O que não caiu

- A regressao reproduziu as oito linhas de `q=5,9,13,17,25,49,121,361` e
  terminou com codigo `0`.
- Os tres casos de representacao multipla exigidos pelo criterio de morte
  marcaram `PASSOU`.
- A avaliacao dos polinomios usa racionais exatos, e a gramatica rejeita campo
  de monomio nao autorizado e denominador zero.
- O controle independente de sintaxe por `node --check` terminou com codigo
  `0`.
- O defeito nao contesta as contagens reproduzidas quando os nomes embutidos
  sao exatamente `c3` e `c4`; contesta a seguranca e a semantica da interface
  parametrizavel entregue.
- Nenhuma afirmacao nova sobre fonte externa foi necessaria para este parecer.

## Menor conserto

Separar explicitamente rotulo e alvo. O JSON deve carregar um campo validado,
por exemplo `target: "c3" | "c4"`, e `runCandidate` deve selecionar a coluna
exclusivamente por ele, rejeitando alvo ausente ou desconhecido. `name` pode
continuar como rotulo livre sem efeito semantico. Como alternativa menor de
formato, restringir e documentar `name` a `c3|c4`, rejeitando qualquer outro
valor, tambem elimina a selecao silenciosa.

Acrescentar uma regressao que mantenha os monomios e o alvo fixos enquanto
troca apenas o rotulo, exigindo o mesmo veredito, e remover `countOk` ou
substitui-lo por comparacao contra uma fonte independente das contagens
esperadas.

## Oportunidades

O defeito e conserto direto da interface pedida por `T-101`; nao abre pesquisa
nova. Ele foi registrado como oportunidade de tipo `defeito` apenas para que o
fluxo possa devolver formalmente a tarefa bloqueada ao executor.

## research/oportunidades/OP-355-gate-cli-usa-nome-livre-como-seletor-silencioso-de-contagem.md

---
id: OP-355
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-101
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-355 — Gate CLI usa nome livre como seletor silencioso de contagem

## Oportunidade

Corrigir o gate da `T-101` para que o alvo `c3|c4` seja declarado e validado,
sem inferi-lo do rotulo livre da candidata.

## Por que vale

Hoje duas entradas com monomios identicos recebem vereditos diferentes quando
somente `name` muda: `c3` termina com codigo `0`, enquanto `renamed` termina
com codigo `2`. Sem o conserto, um erro de rotulo testa silenciosamente outra
quantidade e o artefato nao pode servir como gate parametrizavel confiavel.

## Custo estimado

Baixo: separar `name` de um campo `target` validado (ou restringir
explicitamente `name` a `c3|c4`), ajustar `runCandidate`, documentar o contrato
e acrescentar uma regressao de renomeacao. Nao requer nova pesquisa nem novas
contagens.

## Critério de morte

A tarefa derivada falha se (a) uma entrada com alvo ausente ou desconhecido
nao for rejeitada com codigo diferente de zero, (b) manter monomios e alvo
fixos e mudar apenas o rotulo alterar o veredito, ou (c) a regressao de oito
contagens e tres representacoes da `T-101` deixar de passar.

## Busca de duplicata

O comando `rg -n -i "nome livre|seletor silencioso|target.*c3|candidate.name|candidata.*alvo" research/oportunidades research/tarefas research/revisoes --glob "*.md"`
encontrou apenas este registro, o parecer `RC-T-101` e materiais sobre o alvo
cientifico distinto de `OP-350`; nao encontrou outro defeito da interface CLI.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`. Todo o contexto vem no
bundle: não pesquisa o repositório, não abre caminhos externos, não usa rede e escreve
apenas na `outbox/` autorizada. Se faltar informação, **devolve a tarefa** — não recompõe
contexto por iniciativa própria.

Este arquivo é tudo que você precisa para executar. Não procure norma fora dele.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

## 2. Hipótese antes de código

Nenhum experimento relevante começa sem isto escrito:

- **Hipótese:** se [condição], então [efeito], porque [mecanismo];
- **Predição:** ao executar [teste], espera-se [resultado];
- **Critério de sucesso:** apoiada se [métrica] atingir [limiar];
- **Critério de morte:** abandonada se [métrica] apresentar [resultado];
- **Rigor pretendido:** R0–R4.

Sem hipótese falseável, o resultado nasce R0 e não sobe.

## 3. Ground truth primeiro — o programa se verifica antes de produzir

Todo programa novo **começa** conferindo tabela conhecida, e a verificação aparece no
**output**, não num teste separado.

```
π(10⁶) = 78498       π(10⁸) = 5761455
π(10⁷) = 664579      π(10⁹) = 50847534
ψ(10⁶)/10⁶ ≈ 0,9996  ψ(10⁹)/10⁹ ≈ 1,0000
```

Falhou qualquer verificação, **nenhum resultado daquele programa vale**. Corrija antes de
interpretar. A regra existe porque um crivo rodou 29 experimentos sem nunca ter sido
conferido contra valor tabelado.

## 4. Controles obrigatórios

**Medição de dependência** (informação mútua, correlação, R², qui-quadrado) exige **≥2 de 3**:

| controle | o que faz | leitura |
|---|---|---|
| shuffle | embaralha preservando a marginal | sinal sobrevive ⟹ é estrutura da marginal, não dependência |
| jitter `σ=0,1` | ruído gaussiano, repete a medição | sinal cai >50 % ⟹ artefato de discretização |
| sensibilidade a binning | 5, 10, 20, 50, 100 bins | cresce sem saturar ⟹ mede resolução, não dependência |

Colapsou em qualquer um: registre **artefato** e não promova.

**Dado sintético, aleatório ou simulado** exige ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e
max. Conclusão sobre uma realização é proibida. ⚠️ Piso não é licença: com `M` realizações
o percentil extremo resolvível é `1 − 1/M`; com 20 seeds isso é p95, insuficiente onde se
exigir p99.

**Constante numérica** (π, C₂, 6/π², e) exige variar **todos** os parâmetros antes de
declarar match: tamanho de faixa (×½, ×1, ×2), posição (3+ locais independentes),
resolução (2+), escala (2+ ordens de magnitude). Mudou >5 % com qualquer variação, não é
constante universal. É proibido comparar o valor medido com uma tabela de constantes e
escolher a mais próxima — o match tem de ser derivável, não selecionado por proximidade.

## 5. Benchmark

Corretude antes de tempo, sempre. Informe ambiente, runtime, flags, threads, tamanho de
entrada, seed, tempo absoluto, memória quando relevante, métrica e saída esperada ×
obtida. Comparação usa a mesma entrada, máquina, configuração e métrica. Resultado
surpreendente manda verificar erro de implementação, benchmark injusto, aquecimento/cache
e concorrente subótimo — antes de documentar.

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

## 7. Anomalia não se silencia

Procure ativamente: valor que não deveria estar ali, simetria não pedida, convergência
mais rápida do que a teoria prevê, divergência só numa região, resíduo com padrão em vez
de ruído.

Ao achar, reporte **antes** de interpretar: o que era esperado, o que foi observado, por
que é estranho, e o teste que distingue bug de fenômeno. Não limpe a narrativa — dado
surpreendente vale mais que confirmação, e suprimi-lo é o erro mais caro deste papel.

## 8. Classificação da saída

Declare o estado de execução — `passou | falhou | inconclusivo | erro` — e o rigor
alcançado. `passou` significa **apenas** que a execução satisfez o critério pré-registrado:
não é hipótese provada nem claim confirmado. `erro` é execução inválida e **não** conta
como evidência contra a hipótese.

Preserve limitações e o que ficou fora do escopo. Não promova a própria conclusão: quem
julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

## 9. Faltou contexto: devolva com ponto-alvo

Não invente e não saia procurando. Devolva declarando **onde está**, **onde precisa
chegar** (o que exatamente desbloqueia), **o que já tentou** e **que tipo de ajuda falta** —
dado, decisão de escopo, ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

## 9.5 Propor tarefa e oportunidade

Você **pode e deve** propor, e o canal é `outbox/propostas.md` — a mesma outbox onde já
entrega. Nada aqui afrouxa a regra de escrever só ali: você escreve a **proposta**, e quem
cria de fato é o revisor, ao confirmar.

A assimetria é de propósito. **Propor é barato**, e tem de ser: a melhor hora de notar o
próximo experimento é no meio do atual, e exigir cerimônia perderia o achado. **Admitir é
caro**, e por isso é de outro ator — se você pudesse criar direto, encheria a própria fila.

`node research/ferramentas/propor.js iniciar --task-dir <sua pasta>`

**Tarefa proposta exige critério de morte.** A medição que a faz falhar. Sem isso a
ferramenta recusa, e a razão é a mesma que vale para a sua: tarefa que não pode falhar não
termina.

**Oportunidade** é para o que você achou e que **não é desta tarefa** — defeito num artefato
vizinho, pergunta que o resultado abriu, número sem fonte. Registrar não é desvio de escopo;
seguir investigando seria.

Não julgue o que propôs. Proposta recusada pelo revisor não volta para discussão nesta
tarefa.

## 10. Nunca

- reconstruir contexto global ou consultar fonte fora do bundle;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.
