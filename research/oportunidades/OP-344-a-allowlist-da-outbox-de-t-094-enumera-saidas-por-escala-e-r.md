---
id: OP-344
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-094 (RC-T-094, revisor-critico: agente-3)
papel_alvo: montador-contexto
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-094/bundle/arquivos/research/governanca/papeis/agente-cientifico.md@9307acc851c8
  - research/tarefas/T-094/bundle/outbox/MANIFESTO.md@3ff56601bb73
  - research/tarefas/T-094/outbox/resultado.md@08ff571dabb6
atualizado_em: 2026-08-26
---

# OP-344 — a allowlist da outbox de T-094 enumera saidas por escala e recusa o controle de reproducao a 10^6 que agente-cientifico secao 5 manda fazer: o passo que a entrega chama de controle mais forte ficou sem stdout conferivel

## Oportunidade

A allowlist gravada em `research/tarefas/T-094/bundle/outbox/MANIFESTO.md` enumera as saidas
**por escala** — dez entradas, todas `*_1e7` ou `*_1e8` — e nenhuma `*_1e6`. Quando o executor
cumpriu `agente-cientifico.md` §5 (*resultado surpreendente manda verificar erro de
implementacao antes de documentar*) e rodou a cadeia inteira a 10⁶ como controle de reproducao,
a allowlist recusava o `stdout` desse controle. O mesmo aconteceu com o script de curvatura.

## Por que vale

**Medido em T-094.** A allowlist, verbatim, as dez linhas de
`research/tarefas/T-094/bundle/outbox/MANIFESTO.md`:

```
- resultado.md
- tabelas/saida_baseline_1e7.txt
- tabelas/saida_ambas_1e7.txt
- propostas.md (opcional)
- codigo/medir-terceira-escala.sh (opcional)
- codigo/find_theta_refinado.patch (opcional)
- tabelas/saida_grade_1e7.txt (opcional)
- tabelas/saida_amostras_1e7.txt (opcional)
- tabelas/curva_cv_1e7.txt (opcional)
- tabelas/saida_baseline_1e8.txt (opcional)
- tabelas/saida_ambas_1e8.txt (opcional)
```

O que a entrega diz sobre isso, em `research/tarefas/T-094/outbox/resultado.md` §4:

> **Controle de reproducao a 10⁶ — nao pedido pelo bundle, e e o controle mais forte deste
> relatorio.** [...] **Essas duas saidas nao estao anexadas porque a allowlist da outbox nao as
> autoriza** (`bundle/outbox/MANIFESTO.md` lista `*_1e7` e `*_1e8` e nenhum `*_1e6`)

E em §7, sobre o script que produz toda a barra de erro:

> **O script nao esta anexado porque a allowlist da outbox nao autoriza `codigo/curvatura.js`**

**A consequencia, medida na revisao critica.** Em `RC-T-094` reconferi todo o resto da entrega
rodando os comandos sobre os arquivos anexados — os dois `diff` de bit-identidade, as sete
contagens de janela das seis corridas, e a curvatura das quatro corridas do produto, esta ultima
rodando o `curvatura.js` que o executor teve de **embutir no corpo do `resultado.md`** para nao
perde-lo. O unico passo que **nao** pude conferir foi exatamente o que a entrega declara como o
mais forte: a reproducao a 12 digitos contra `T-093` §12. Ele existe no relatorio como tabela de
numeros citados, e nao como `stdout`.

**O que se perde ao nao fazer.** O controle que `agente-cientifico.md` §5 torna obrigatorio
quando o resultado surpreende e, por construcao, uma corrida numa configuracao que o bundle
**nao** pediu — logo numa configuracao que uma allowlist enumerada caso a caso nao pode ter
previsto. Enquanto a allowlist enumerar instancias em vez de padroes, todo controle de
reproducao nasce inanexavel, e o revisor recebe o passo mais forte da entrega como prosa.

**Nao e o defeito de `OP-249` nem o de `OP-251`.** Ver *Busca de duplicata*.

## Custo estimado

Baixo. `OP-251` ja mediu que o montador **pode** ampliar a allowlist pelo front matter do
manifesto (`outbox_opcional:`), e o montador de T-094 usou isso — as dez entradas sao prova.
O conserto e de regra, nao de mecanismo: aceitar padrao (`tabelas/*.txt`, `codigo/*`) em vez de
so nomes literais, ou incluir por norma uma faixa de reproducao. Medio se exigir mudanca na
resolucao de `validate-outbox` para aceitar glob.

## Critério de morte

Falha se, num bundle de `agente-cientifico` montado depois do conserto, o executor rodar um
controle de reproducao numa escala ou configuracao **nao enumerada** pelo manifesto e
`node research/ferramentas/montar-contexto.js validate-outbox --bundle <bundle> --path
tabelas/<saida do controle>` ainda responder `[OUTBOX_DENIED]` — porque entao a allowlist
continua enumerando instancias e o controle segue inanexavel.

## Busca de duplicata

Busquei `allowlist` e `outbox` na fila de oportunidades abertas e li as duas vizinhas por
inteiro:

- **`OP-249`** (aberta, `papel_alvo: montador-contexto`, origem T-075) mede que a allowlist,
  quando o montador **nao** a amplia, fica so com `resultado.md` e `propostas.md` e nega os
  artefatos que o pacote minimo de `revisor-integrador.md` §4 exige. **Diferenca:** ali a
  allowlist e a lista minima derivada do papel; aqui ela foi ampliada para dez entradas e ainda
  assim recusa, porque foi ampliada **por enumeracao de instancias**;
- **`OP-251`** (aberta, `papel_alvo: montador-contexto`, origem T-077) mede que as instrucoes de
  T-076 afirmam ao executor que a allowlist **nao pode** ser ampliada, e ela pode.
  **Diferenca:** ali o defeito e a afirmacao falsa numa instrucao; aqui o montador sabia que
  podia, ampliou, e a forma da ampliacao e que nao alcanca o controle obrigatorio.

Nenhuma das duas mede a forma da allowlist (instancia x padrao) contra o controle que
`agente-cientifico.md` §5 obriga. `OP-324` registra que duplicata de oportunidade e defeito
conhecido, e por isso deixo as duas diferencas escritas em vez de supostas: se quem triar
julgar que e a mesma medicao, feche esta e anote a diferenca em `OP-249`.

## Decisão

**Encerrada em 2026-08-26, pela mesma causa-raiz de `OP-249`.** Saídas reprodutíveis deixaram
de depender da enumeração prévia de cada escala: o padrão tipado `tabelas/*.txt` autoriza
um controle novo como `tabelas/saida_1e6.txt`, enquanto `codigo/*.js` autoriza scripts novos
sem liberar executáveis ou diretórios descendentes.

O comando `node --test --test-name-pattern "OP-249 OP-251 OP-344|as saidas opcionais|allowlist
da outbox separa" research/testes/operacao.test.js` passou **3/3**, incluindo os casos de
aceite e as negações de fronteira.
