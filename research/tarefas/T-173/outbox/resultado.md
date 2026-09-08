---
id: T-173-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-173
ator: agente-2
papel: agente-cientifico
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# T-173 — resultado

**Estado de execução: `passou`. Rigor alcançado: R2.**

`passou` significa aqui, e só aqui, que a execução satisfez o critério pré-registrado — os
cinco gatilhos do `criterio_de_morte` de `tarefa.md`, congelado em `2026-09-08T00:34:03Z`,
antes do meu primeiro comando. Não promove claim, não fecha parecer, não move status.

As duas entregas ficam em `outbox/`:

- `outbox/restauracao-auditoria-r-crivo/` — `auditoria_r_crivo.cpp` (byte a byte) e
  `pedido.md` (destino proposto, linha de manifesto pronta para colar, saída literal do
  portão, quem aplica);
- `outbox/censo-citacoes-registry/` — `censo.md` e `censo.csv`.

O pré-registro está em `outbox/pre-registro.md`, e declara na primeira seção a única
irregularidade de rito desta execução (ver §5 abaixo).

## 1. Os cinco gatilhos, um a um

| gatilho | resultado | onde está a prova |
|---|---|---|
| 1 — sha256 do `.cpp` recuperado | **não disparou** | `pedido.md` §2 |
| 2 — portão com zero erro e zero aviso | **não disparou** | `pedido.md` §5 |
| 3 — três campos por citação, vocabulário fechado, commit+caminho nos recuperáveis | **não disparou** | `censo.csv` e `censo.md` §8 |
| 4 — controle positivo reencontrado | **não disparou** | `censo.md` §3.1 |
| 5 — erro ou aviso novo em `validar.js` | **não disparou** | §4 abaixo |

### Gatilho 1 — sha256

Saída literal, `2026-09-08 09:37:08`:

```
$ git show 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | sha256sum
62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 *-
$ git cat-file blob 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | sha256sum
62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 *-
```

Bate com o valor exigido. Duas rotas de leitura, o mesmo digest.

### Gatilho 2 — portão

Linha proposta:

```
| PSQ-PONTE-MAT-CS-AUDITORIA-R-CRIVO-CPP | obsidian |  | legado | fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 | 2026-09-08T00:00:00-03:00 |
```

Saída literal contra raiz de teste no scratchpad, `2026-09-08 09:43:23`:

```
=== SAIDA LITERAL DO PORTAO ===
validateOwnership: RETORNOU SEM LANCAR
erros: 0
avisos: 0 -> []
registros validados: 1
```

E a contraprova que mostra por que zero aviso era a exigência certa:

```
=== CONTRAPROVA: mesma linha com hash zerado ===
erros: 0 (fase legado rebaixa divergencia de hash a aviso)
avisos: 1 -> ["manifesto-teste-hash-errado.md:3: origem legada mudou depois do hash registrado (fase legado: esperado, snapshot desatualizado)"]
```

### Gatilhos 3 e 4 — censo

Saída literal, `2026-09-08 09:41:52`:

```
sustentadas: 72
citacoes_ocorrencias: 69
citacoes_distintas: 61
tally_ocorrencias: presente 12 | ausente_recuperavel_do_git 48 | ausente_irrecuperavel 9
tally_distintas:   presente 12 | ausente_recuperavel_do_git 41 | ausente_irrecuperavel 8
```

Controle positivo (`C-043` / `auditoria_r_crivo.cpp`) reaparece como
`ausente_recuperavel_do_git`, com commit `329f324e` e caminho
`legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp` nomeados.

## 2. O achado, em uma frase

**Todas** as ocorrências recuperáveis do censo foram apagadas pelo **mesmo** commit
`329f324e`, cuja mensagem publica *"citacoes que viram ponteiro vazio: 1 (um .exe)"*. Saída
literal, `2026-09-08 09:43:54`:

```
ocorrencias recuperaveis: 48
commits distintos de recuperacao: 1
   48 329f324e
ocorrencias cujo caminho foi APAGADO por 329f324e: 48
distintas: 41
```

O defeito não é um arquivo azarado. É furo de alcance no método de checagem daquele commit:
ele conferiu as origens **declaradas no manifesto de propriedade**, e o `REGISTRY` cita
evidência por **basename**, fora do manifesto.

## 3. Anomalia reportada antes de interpretada (§7 do papel)

Duas, as duas registradas em `censo.md`:

1. **Três linhas de claim do `REGISTRY` desalinham o parser de tabela** porque trazem `|` de
   notação matemática sem escapar (`C-020` L116, `C-082` L131, `C-046` L169). Lidas pelo
   índice fixo da coluna Status, devolvem lixo. O efeito medido: sem o conserto, `C-082` cai
   fora do universo e a contagem de sustentados vira 71 em vez de 72. Isto é defeito de dado,
   não da minha leitura — qualquer varredura futura do `REGISTRY` por coluna fixa erra nessas
   três linhas. **Não consertei o `REGISTRY`**: é `fontes-legadas/`, e ninguém escreve lá.

2. **Dois `presente` do censo só existem como cópia congelada de bundle**
   (`c5_frobenius_verify.js` em `C-074`, `c5_final_verify.js` em `C-075`): estão na árvore,
   mas só sob `research/tarefas/T-0xx/bundle/arquivos/legacy/…`. Pela regra declarada são
   `presente`; como artefato vivo, não são. Marcado no CSV.

## 4. Portão `validar.js` — base medida por mim, início e fim

Início, `2026-09-08 09:36:35`:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-...md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Bate exatamente com a base declarada no `criterio_de_morte`: 1 erro
(`research/evidencias/brain/C-020/evidencia.md`, `OP-636`, outro ator) e 2 avisos.

Fecho, com as entregas todas gravadas, `2026-09-08 09:54:38`:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

**Idêntico à base**: mesmo erro único, mesmos dois avisos, mesmos caminhos. Nenhum erro e
nenhum aviso novo atribuível a esta entrega. Gatilho 5 não disparou.

## 5. O que eu NÃO fiz, e o que fiz fora do rito

**Não fiz:**

- não escrevi em `fontes-legadas/`, `research/migracao/`, `research/linhagens/` nem
  `obsidian/`. Tudo que gravei está sob `research/tarefas/T-173/`;
- não movi status de claim nenhum. `C-043` segue `✅` e `RC-C-043` achado 3 (`maior`) segue
  aberto;
- não reverti nem contestei o encerramento de `OP-018`;
- não toquei em `OP-545`, `OP-576`, `OP-632`, `RC-T-159-r2` nem `T-161`;
- não rodei `git commit`, `git add`, `git stash` nem `git checkout`. Só `git show`,
  `git cat-file`, `git log` e `git rev-list`, todos leitura;
- não apliquei a restauração. A tarefa entrega o pedido e para.

**Fora do rito, declarado em vez de escondido:** escrevi `pre-registro.md` **depois** de já
ter rodado as três medições, ainda dentro de `montando_contexto`. O critério que a etapa
protege não foi escolhido por mim nem depois do resultado — ele é o `criterio_de_morte` do
frontmatter, congelado às `2026-09-08T00:34:03Z`, e meu primeiro comando foi às
`2026-09-08 09:36:32`. A ordem de redação do arquivo, porém, não seguiu o rito, e está
declarada na primeira seção dele.

## 6. Limite do que afirmo

- o censo mede **citações de arquivo**, não "claims com evidência regenerável". Evidência
  descrita em prosa sem nome de arquivo não entra;
- `47` das `61` citações distintas são basename nu; nesses casos o casamento é por igualdade
  de basename e admite colisão em princípio. O CSV publica o caminho encontrado e uma coluna
  `match_por_basename_apenas` para cada linha que depende disso;
- **não conferi** se os arquivos recuperáveis, uma vez restaurados, **reproduzem** os números
  dos claims que os citam. Isso é medição nova, de outra tarefa;
- **não conferi** `OP-545` (não a abri): não posso afirmar nem negar que ela e `OP-669` medem
  o mesmo conjunto;
- **não conferi** se as citações de linhas de claim **não** sustentadas (`❌`, `⚠️`, `🟡`) e
  da tabela de retratações têm o mesmo problema — ficaram fora do universo por contrato;
- **não conferi** o `REGISTRY` de outras raízes que não `fontes-legadas/brain/REGISTRY.md`.

## 7. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura é: *um portão automatizado conferiu a população que ele conhece (as
origens declaradas no manifesto) e publicou o placar como se fosse a população inteira (todas
as citações do repositório)*. O nome do erro é **denominador do instrumento tomado como
denominador do mundo** — a mesma doença que `AGENTS.md` §2.10 documenta em outra forma.

Frentes candidatas, com o custo real de testar:

- **`validar.js` e o preflight**: eles varrem `research/`. Qualquer citação de arquivo em
  documento de `research/` que aponte para fora dessa raiz está no mesmo ponto cego. Custo:
  baixo — o instrumento desta tarefa (`censo.js`) roda sobre outra raiz trocando um caminho;
- **os bundles congelados**: `prova-contexto.md` afirma exclusões sobre o que a montagem viu;
  o mesmo padrão pode estar publicando "nada mais existe" quando o correto é "nada mais entrou
  na minha varredura". Custo: médio;
- **`portao-precedencia.js`**: já declara esse limite explicitamente ("zero hits para estas
  consultas", nunca "zero precedentes"). É o **controle positivo** de que a doença tem cura
  conhecida neste repositório — o conserto é textual, e é dizer o denominador em voz alta.

Risco de falsa analogia: nem todo portão que varre uma raiz **afirma** algo sobre outra. O
sintoma que distingue é o placar publicado em prosa com um número absoluto e sem denominador,
como o `1` de `329f324e`. Onde o número vem com denominador, a estrutura não se aplica.
