---
id: RC-T-032
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-032
severidade: bloqueante
estado: resolvida
origem: revisao critica de merito da entrega de T-032, ator opus-rodada-3
criado_em: 2026-08-13
atualizado_em: 2026-08-13
---

# RC-T-032 — o gatilho declarado nao dispara: o artefato de C-020 existe no repositorio

> `estado: resolvida` porque a consequência do parecer foi enactada na mesma rodada: a
> tarefa saiu por `falhou` com `--oportunidade OP-027`. O parecer não fica pendurado contra
> uma tarefa encerrada. Os três pareceres que continuam **abertos e bloqueantes** são
> `RC-C-020`, `RC-C-043` e `RC-C-097`, e nada aqui os altera.

## Contrato e execução

**Prometido.** A tarefa declarou um critério de morte com objeto explícito: *"se, para
qualquer uma das três entidades, o artefato regenerável exigido pela condição 1 NÃO puder
ser produzido **a partir do que existe hoje no repositório** — script mais comando mais
saída, ou prova formal completa —, a tarefa falha por critério próprio e registra a
entidade como sustentada por evidência inexistente"*.

**Medido.** A entrega mediu a **coluna `Evidência` de `obsidian/brain/REGISTRY.md`**, nas
três linhas das entidades, contra os sete componentes de `evidencia.schema.md`, mais o
censo de `research/migracao/propriedade.md`. Declarou, com precisão e sem esconder:
*"Não medi o sistema de arquivos"*.

**A lacuna.** O critério fala do **repositório**; a medição cobriu **uma célula de tabela
por entidade**. Entre "a coluna não nomeia artefato" e "o artefato não pode ser produzido a
partir do repositório" há um passo, e é esse passo que sustenta a conclusão inteira — a
entrega o dá uma única vez, na §5: *"Afirmo, para C-020: não existe artefato a regenerar,
porque nenhum é nomeado. Esta é uma afirmação completa e não depende do disco."* É o único
lugar onde ela abandona o próprio recorte, e é justamente o que dispara o veredito.

## Achados

**1 — `bloqueante`. O gatilho declarado não dispara: o artefato de `C-020` existe, com
comando e saída, e o repositório já registrava isso.**

Medido em disco nesta revisão:

| componente da condição 1 | localização |
|---|---|
| script | `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` |
| comando | no cabeçalho do próprio fonte: `g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm` |
| saída | `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`, cujo título é *"C-010, C-011, C-020: Transição NP × Ressonador CM"* e cujos Dados Técnicos declaram 664.579 primos até 10⁷, 21 primos ressonantes e 23 não-ressonantes, *"Programa Base: np_cm_transition.cpp (15s de execução)"* |

O cabeçalho do fonte nomeia o objeto do claim palavra por palavra — *"Frente C: K_crit ≈
0.43·π(B)² no Jacobsthal boundary (SAT→UNSAT)"*, *"Frente B: q | N_p com excesso ⟺ (-3/q) =
+1 (Lei do Ressonador)"* — e o arquivo de resultados fecha com *"o primeiro resultado que
conecta TRÊS frentes num único experimento"*, que é a frase que a coluna `Evidência` abrevia
como `3 frentes unificadas`.

Pior para o gatilho: **o repositório já continha a medição contrária, dois dias antes**.
`research/entregas/T-009-c-020.md`, de 2026-08-11, tem por título *"o artefato de `C-020`
existe, e o claim não o cita"* e aponta o mesmo `.cpp`. A entrega de `T-032` não podia
vê-lo — o bundle não o carregava (achado 5) —, mas o veredito não fica menos falso por
isso: o critério de morte é sobre o repositório, e o repositório tem o artefato.

*Menor conserto:* nenhum que preserve a conclusão. Trocar o gatilho é reescrever a tese, e
isso é do autor, não deste parecer.

**2 — `substantivo`. Para `C-043` a conclusão também excede, e o diagnóstico é do tipo
errado.**

A entrega afirma que a condição 1 falha *"independentemente de o arquivo `.cpp` existir ou
não em disco"*, porque *"descobrir qual comando o produziu seria reconstrução"*. Medido:
`obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp` existe e é
**autocontido** — nenhum argumento de linha de comando, entradas fixas no fonte (`centers`
de 10⁹ a 10¹², `WINDOW = 10⁸`, e os dez pontos `Rc[]`/`xp[]` do ajuste). Não há comando a
descobrir: compilar e executar é o comando, e a saída é determinística.

E o que essa saída diz é o oposto do que a entrega supôs. O fonte imprime, textualmente,
`AMBOS contradizem 'R_crivo -> -0.034'` e `O relatório original tinha ERRO DE SINAL no
limite!`. `RC-C-043` já reproduziu os dois ajustes (`+0,034148` com 10 pontos; `-0,028887`
com 9). Ou seja: `C-043` não se sustenta — mas por **evidência existente que o contradiz**,
não por evidência inexistente. São diagnósticos diferentes e prescrevem consertos
diferentes: o primeiro pede corrigir o enunciado; o segundo, procurar artefato.

*Menor conserto:* restringir a afirmação ao que foi medido — *"a coluna `Evidência` não
permite chegar ao artefato"* —, que é exatamente o que
`research/evidencias/externas/AUD-REGISTRY-79-artefatos.md` §5 já formula.

**3 — `substantivo`. O único gatilho plausível era `C-097`, e é o que a entrega
explicitamente deixou fora.**

Medido: `algebraic_hierarchy.py` **não existe no repositório** — nenhuma ocorrência por
nome; o identificador só aparece dentro de arquivos `.md` que o citam. Isso já estava
registrado em `AUD-REGISTRY-79` §3. A alternativa da condição 1, prova formal completa,
existe em parte: `obsidian/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` §6
(Teorema 2) e §8 (Teorema 4), com prova encerrada em ∎ — e `research/entregas/T-011-c-097.md`
já mediu que a prova de §8 é **mais estreita que o enunciado** (vale para SRGs cospectrais
de mesmos parâmetros, não para cospectrais em geral).

A entrega escreveu, sobre esta exata entidade: *"NÃO afirmo que os arquivos não existem.
Não olhei."* A disciplina é correta; a consequência é que o veredito foi montado sobre a
entidade errada. Não converto isto em exigência de experimento novo — vira fila, não
bloqueio (§ Oportunidades).

*Menor conserto:* nenhum dentro desta entrega.

**4 — `menor`. A anomalia da §4 foi bem levantada e cai contra a hipótese da própria
entrega.**

A entrega nomeou o teste que a distinguiria: *"ler `TEOREMA_COMPLETUDE.md` §8 e verificar
se o quantificador da barreira é sobre 𝒫_k ou sobre todo invariante espectral"*. **Rodei o
teste.** A §8 traz a subseção *"Superação da Barreira: FWL com Egonets"*, que declara que as
egonets carregam *"uma informação não-polinomial em A"*. A restrição que a entrega supôs
ausente está escrita na própria seção: `C-096` e `C-097` não estão em tensão **na fonte**.
O que resta é imprecisão das duas linhas do `REGISTRY`, que é o defeito de granularidade já
registrado em `RC-C-097` e `OP-009`.

*Menor conserto:* nenhum na entrega; a §4 fica como anomalia reportada e resolvida aqui.

**5 — `menor`. O destino das três entidades foi escrito sem o dossiê de disputa delas.**

A entrega declarou, corretamente, que não recebeu `RC-C-020`, `RC-C-043` e `RC-C-097` e que
não sabia qual objeção cada um levanta. Ainda assim registrou `C-020` como *"sustentada por
evidência inexistente"*. Os três pareceres dizem, os três, que as entidades **não devem ser
retratadas**, e cada um nomeia o menor conserto. A causa não é do executor — é da montagem,
e vira `OP-027`.

*Menor conserto:* nenhum retroativo. A correção é na montagem do próximo bundle.

## Explicação rival

**A mais barata, e a que este parecer tinha obrigação de construir:** a coluna `Evidência`
do `REGISTRY` é um índice de uma linha, não o dossiê; o artefato pode estar no repositório
sob outro nome, em outra pasta, ou registrado em outra entrega — e o critério de morte fala
do repositório, não da coluna.

**Testada, e não foi excluída: foi confirmada.** Dois dos três artefatos nomeados existem em
disco; o de `C-020`, que a entrega declarou inexistente, existe **com o comando no cabeçalho
e a saída em arquivo datado**; e o repositório já continha a entrega que o localizara. É por
isso que o achado 1 é bloqueante e não substantivo: a rival não sobra ao lado da conclusão,
ela ocupa o lugar dela.

**A rival contra a minha própria refutação**, porque ela também existe e é justa: *"existir
arquivo não é regenerar"* — `AUD-REGISTRY-79` §5 diz isso, e eu **não executei** nem
`np_cm_transition.cpp` nem `auditoria_r_crivo.cpp`. Aceito o limite e ele não me salva nem
me derruba: o critério de morte não exige execução, exige que o artefato **possa ser
produzido a partir do que existe**, e script, comando e saída estão os três em disco para
`C-020`. Derrubar minha refutação exigiria mostrar que o arquivo de resultados não é saída
daquele programa — e o próprio arquivo declara que é.

## O que não caiu

Reproduzi os sete comandos da §8 da entrega contra o bundle congelado. **Todos os números
batem**: `frentes unificadas` = 1 ocorrência; 79 linhas `C-*` no `REGISTRY`; 70 em
`propriedade.md`, com 0, 0 e 1 para `C-020`, `C-043` e `C-097`; digests de `REGISTRY.md` e
`propriedade.md` idênticos aos declarados; `RETRACTIONS.md` sem as três. **Nada foi
inventado, e nada foi silenciado** — a entrega é literal sobre o que fez.

O que sobrevive, e não é pouco:

- **o controle de ground truth documental da §2 é real e bem construído.** Mostrar que
  `C-109`, `C-108` e `C-017` carregam localizador na mesma coluna separa "o campo não cabe"
  de "o campo está vazio". Sem ele a medição não valeria nada; com ele, vale — dentro do
  seu domínio;
- **a §5 é honesta e o primeiro item dela é verdadeiro**: *"o registro autoritativo não
  exibe, para nenhuma das três entidades, o artefato regenerável que a condição 1 exige"*.
  Isso permanece de pé, é reprodutível contra digests fixos, e coincide com o veredito
  independente de `AUD-REGISTRY-79`. O que não sobrevive é o salto dali para "evidência
  inexistente" e para o disparo do critério de morte;
- **a leitura de que a fase `preparada` não atesta evidência**, e por mais do que a entrega
  alegou: conferi que `research/evidencias/brain/C-097/evidencia.md` existe em disco e é
  transcrição da linha do `REGISTRY`, sem artefato. A entrega inferiu sem olhar e acertou o
  material;
- **a leitura da máquina de estados na §6** — `falhou` não é alcançável de `executando`, e
  quem a enacta é o crítico — está correta, conferida em `research/ferramentas/tarefas.js`;
- **nenhum claim foi promovido, nada foi escrito em `obsidian/`, nada fora da outbox.**

**Não encontrei sinal de fabricação, de proximidade escolhida, nem de reinterpretação de
critério.** O defeito é de inferência, não de conduta, e a entrega deixou escrito o próprio
limite que a derruba — o que é a razão de a refutação ter custado uma tarde e não uma
rodada inteira.

## Oportunidades

Registrada: **`OP-027`** — bundle de `T-032` omitiu os três pareceres `RC-C-*` e as três
entregas (`T-008`, `T-009`, `T-011`) que já haviam localizado os artefatos. É a causa
estrutural do achado 1, e é a proposta 3 da §7 da entrega, confirmada e ampliada pela
medição desta revisão.

**Decisão sobre as quatro propostas da §7.** O canal `propor.js` de `T-032` está vazio (a
allowlist da outbox só declarava `resultado.md`, e o executor registrou as propostas no
corpo em vez de contornar a allowlist — decisão certa). Decido aqui, e silêncio não é
recusa:

| # | proposta | decisão | motivo |
|--:|---|---|---|
| 1 | tarefa: verificar em disco os três artefatos | **recusada** | a parte de existência foi executada nesta revisão (2 dos 3 existem; `algebraic_hierarchy.py` não). O que resta — rodar o script e declarar o que ele mede — já está escrito como menor conserto em `RC-C-020` achado 1 e em `T-009` (*"fechar exige rodar o script e declarar o que ele mede"*). Duplicata de item já em fila |
| 2 | oportunidade: anomalia `C-096`/`C-097` na mesma §8 | **recusada** | o teste que a própria proposta nomeou foi rodado (achado 4) e sai contra ela: a §8 declara a restrição. O que resta é `RC-C-097` e `OP-009`, já abertos |
| 3 | oportunidade: defeito de montagem do bundle | **aceita** | virou `OP-027` |
| 4 | oportunidade: varrer os 79 claims do `REGISTRY` | **recusada** | já executada em `research/evidencias/externas/AUD-REGISTRY-79-artefatos.md` (2026-08-12), que nasceu desta mesma entrega. 27 claims sem localizador, 0 fontes publicadas |

## Menor conserto

O parecer não deixa de ser bloqueante por reescrita: o gatilho é falso, e escopo menor não
o conserta. O que a medição desta tarefa **sustenta** é o enunciado que já existe em
`AUD-REGISTRY-79` — *o registro não permite chegar ao artefato* —, e ele não precisa de
`T-032` para valer.

Portanto o encerramento correto é `falhou` **sem** `--por-criterio-de-morte`: a tarefa não
morreu pelo critério que declarou; ela reprovou no mérito, e o achado que ela produziu de
útil volta à fila como `OP-027`.
