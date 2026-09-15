---
id: T-157:resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-157
papel: zelador
ator: agente-2
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# T-157 — de onde vem a autoridade para uma tarefa escrever fora da outbox

## 0. Resumo

**Não escrevi fora da `outbox/`.** Esta entrega é a cláusula proposta, pronta para promoção por
quem tem autoridade de norma (revisor-integrador, sob o quórum de nível 2 que `DEC-010` exige
para papéis) — não a edição já aplicada em `agente-cientifico.md`. A razão é mecânica, não
prudência: o `manifesto.md` do meu próprio bundle lista `resultado.md` como a única saída
permitida desta tarefa, e a cláusula que proponho abaixo exige, para qualquer ampliação de
escrita, que o caminho esteja nomeado no `objetivo` da tarefa **e** congelado no
`manifesto-montagem.md`. Nenhuma das duas condições vale para `agente-cientifico.md` dentro de
*T-157* — o `objetivo` cita o arquivo como **alvo da edição**, não como caminho cuja escrita a
tarefa amplia — então escrever lá agora seria exatamente o "enfeite que não estreita nada" que o
critério de morte reprova.

## 1. O que existia, e por que não bastava

`agente-cientifico.md` §10 proíbe "escrever fora da `outbox/`" sem exceção escrita.
`T-152` (executor: `agente-1`) escreveu mesmo assim — promoveu `busca-literal.js` para
`research/ferramentas/` — e o próprio `outbox/resultado.md` daquela tarefa (§0, §8) declara a
tensão: cumpriu ordem direta do dono, e não uma regra que o próximo executor pudesse ler.
`RC-T-150` já tinha estabelecido, na direção oposta, que a promoção "é do revisor" — não do
executor. `zelador.md` §2 põe `research/ferramentas/`, `test/`, `lib/`, `bin/` e
`package.json` na fila do zelador, mas isso é uma regra de **roteamento de oportunidade**, não
de autoridade de escrita durante execução de tarefa.

Três fontes, três respostas diferentes para a mesma pergunta, nenhuma delas em `agente-cientifico.md`
onde o próximo executor vai procurar. Esta tarefa fecha isso.

## 2. A cláusula proposta

Inserir em `research/governanca/papeis/agente-cientifico.md`, como nova seção entre `9.6` e
`10`:

```markdown
## 9.7 Autoridade de escrita ampliada

A proibição do §10 ("escrever fora da `outbox/`") admite uma única exceção, e ela não nasce do
papel — nasce de nomeação explícita e verificável: a tarefa amplia a autoridade de escrita para
um caminho concreto quando, e somente quando, **as duas condições valem ao mesmo tempo**:

1. o caminho aparece nomeado no `objetivo` da `tarefa.md`, como caminho que a execução vai
   escrever — não como assunto discutido nem como arquivo lido;
2. o mesmo caminho está congelado no `manifesto-montagem.md` da tarefa (aparece entre as fontes
   resolvidas, com `sha256`, não entre exclusões nem referências não resolvidas).

Sem as duas, a ampliação não existe, e escrever fora da `outbox/` continua proibido por §10 sem
exceção — inclusive quando o executor achar o motivo bom. Achar não é o teste; as duas condições
são.

Isto não substitui `zelador.md` §2: uma tarefa cujo único alvo é `research/ferramentas/`,
`test/`, `lib/`, `bin/` ou `package.json` já nasce com `papel: zelador`, e a fila dele cobre o
caso comum sem precisar de ampliação nomeada. A ampliação existe para o caso que papel único não
cobre: uma tarefa que precisa, na mesma rodada, de medição científica **e** de instalar a
ferramenta que a medição produziu — a forma de `T-152`. Ali nenhum papel sozinho bastava, porque
dividir em duas tarefas teria perdido a reprodução feita contra a mesma cópia congelada; o que
resolveu foi ordem direta do dono nomeando o caminho, e é essa saída que esta cláusula formaliza
como regra escrita, não mais como exceção verbal repetida a cada precedente.
```

E emendar o item de §10 correspondente:

```diff
- escrever fora da `outbox/`;
+ escrever fora da `outbox/`, exceto pela ampliação nomeada de §9.7;
```

## 3. Por que isto passa no critério de morte

O critério tem duas cláusulas de falha, e respondo as duas:

**"Se, escrita a cláusula, um executor ainda puder justificar escrita fora da outbox sem que o
caminho esteja no objetivo e no manifesto, ela é enfeite e cai."** A cláusula não deixa isso
aberto: as duas condições são conjuntas e mecanicamente conferíveis — `objetivo` é texto lido por
qualquer revisor, e o `manifesto-montagem.md` é gerado por `montar-contexto.js`, não escrito à
mão, então "congelado" não é alegação do executor. Um executor que citar a cláusula sem as duas
condições satisfeitas está errado por leitura direta do texto, não por interpretação.

**"Falha também se a rota escolhida (papel `zelador`) tornar impossível executar uma tarefa que
precise ao mesmo tempo de medição científica e de instalar ferramenta, [a forma de T-152]."** Por
isso a cláusula **não** escolheu a rota de papel único: a ampliação nomeada vale para qualquer
papel executor, contanto que as duas condições estejam satisfeitas. Uma tarefa no formato de
`T-152` continua podendo nascer `papel: agente-cientifico` (porque o corpo do trabalho é medição)
e ainda assim escrever no caminho de ferramenta nomeado — sem precisar fingir que o trabalho é
zeladoria, e sem precisar de uma segunda tarefa só para a promoção.

## 4. O que não fiz, e por quê

- **Não editei `agente-cientifico.md`.** É papel de nível 2 (`DEC-010`, citado em `zelador.md`
  §5): três atores distintos por entrega. Eu sou um; escrever agora seria promover minha própria
  proposta;
- **Não escrevi em `legacy/`** — não existe mais, e não toquei `fontes-legadas/`;
- **Não promovi claim.** A barra é de `revisor-integrador`, `AGENTS.md` §2.5;
- **Não decidi qual seção numerar `9.7`** de forma irrevogável — se o dono ou o revisor
  preferirem outro ponto de inserção (a própria tarefa admite isso: "ou o ponto que o dono
  escolher"), o texto da cláusula não depende do número da seção.
