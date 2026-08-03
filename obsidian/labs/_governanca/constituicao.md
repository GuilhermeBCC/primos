# Constituicao estatistica dos laboratorios

Versao: 2.1.0
Vigente desde: 2026-07-30
Escopo: **todos** os labs inscritos em `LABS-INSCRITOS.md`.
Alteracoes: somente com aprovacao explicita do usuario (dono do projeto).
Os agentes do loop NAO podem editar este arquivo (bloqueio em `.claude/settings.json`).

> **Precedencia.** O `AGENTS.md` da raiz do projeto governa tudo e precede esta
> constituicao. Onde houver conflito, vale o `AGENTS.md`. Esta constituicao
> adiciona rigor especifico do loop autonomo; ela nunca afrouxa nada.

> **Historico de versoes.**
> - 1.0.0 (2026-07-19) — versao original, escrita dentro do lab
>   `mertens_oscilacao_segunda_ordem`.
> - 1.1.0 (2026-07-26) — o dono acrescentou os itens 3.4 (gate de tautologia) e
>   3.5 (controles estatisticos), importados do `AGENTS.md` §44 e §27.
> - 2.0.0 (2026-07-26) — promovida a norma GLOBAL dos labs e movida para
>   `_governanca/`. Referencias a scripts especificos de um lab foram
>   generalizadas (ver Artigo 8). Nenhum requisito foi enfraquecido.
> - **2.1.0 (2026-07-30) — Artigo 3 TIPADO, por aprovacao explicita do dono.**
>   Origem: `_autoavaliacao/AV-001`, que passou o melhor resultado do projeto
>   (`Exp07`, R2) pelo Artigo 3 no papel e achou tres defeitos, todos de **tipagem**
>   e nenhum de dureza: (i) 3.1 e 3.3 nao tinham forma para afirmacao de
>   **estimativa**; (ii) 3.2 nunca definia **"nulos distintos"**; (iii) o escopo do
>   §27 nao era delimitado e cada nota o re-argumentava.
>   **Nenhum requisito foi enfraquecido** — o `AV-001` mostrou que os portoes nao
>   sao impassaveis (o `Exp07` passa 3.1, 3.3, 3.4 e 3.5 e falha so o 3.2, por razao
>   legitima). O que mudou foi **poder enunciar** o criterio para uma classe de
>   afirmacao que o artigo nao cobria.
>   **Previsao falsificavel registrada junto:** um resultado da classe do `Exp07`
>   vira promovivel e a primeira proposta do `IPR` sai em <= 3 ciclos. Se sair e for
>   devolvida por motivo que **nao** seja 3.1/3.2/3.3, o gargalo era a ciencia e nao
>   os portoes — o que tambem e informacao util.

## Artigo 1. Separacao de poderes

1. Quem propoe nao calibra: o diretor escreve propostas SEM o bloco de criterios.
2. Quem calibra nao propoe: o revisor adversarial escreve o bloco de criterios,
   com mandato de maxima severidade dentro desta constituicao.
3. O diretor so pode aceitar ou retirar a proposta; nunca editar criterios.
4. Retiradas sao registradas em `<lab>/pesquisa/propostas/fila.md` com motivo.

## Artigo 2. Pre-registro e veredito mecanico

1. Toda proposta tem criterios legiveis por maquina antes de qualquer execucao.
2. O veredito e emitido exclusivamente pelo script de veredito do lab
   (Artigo 8.2); nunca por julgamento de agente.
3. Nenhum agente pode reinterpretar, atenuar ou recortar um veredito — inclusive
   e proibido declarar "vitoria parcial" com as regras que passaram. Tentativa de
   anulacao escala automaticamente ao usuario.
4. Margem de refutacao: falha relativa >= 0.25 em qualquer regra implica
   REFUTADO; falha menor implica INCONCLUSIVO.

## Artigo 3. Padroes minimos de confirmacao

Nenhum achado e promovido sem, simultaneamente:

> **Duas classes de afirmacao, e elas tipam diferente (acrescentado em 30/jul).**
> O artigo foi escrito para **disputa entre modelos preditivos** e nao tinha forma
> para afirmacao de **estimativa** (um limite, uma constante). O `AV-001` mediu o
> custo disso: o melhor resultado do projeto (`Exp07`, `δ_∞(3) ≈ 0,9293`, R2) **nao
> tipava** no 3.1 e tipava mal no 3.3 — cada diretor tinha de inventar um
> enquadramento, o inventado era atacavel, e o padrao seguro virava "ainda nao",
> indefinidamente. **Isto NAO afrouxa exigencia**: o mesmo `AV-001` mostrou que os
> portoes nao sao impassaveis; o defeito era de tipagem.
>
> Declare no cabecalho da proposta qual classe se aplica: **PREDICAO** ou
> **ESTIMATIVA**. Se as duas couberem, vale a PREDICAO.

1. **Vitoria preditiva** *(classe PREDICAO)*: erro de previsao do modelo candidato
   <= 0.8x o erro do modelo nulo, em faixa nao usada no ajuste dos parametros.
   **(classe ESTIMATIVA)**: o valor e estavel sob **>= 2 metodos de estimacao
   independentes**, e a discrepancia entre eles e **menor que o efeito alegado**.
   *Nota:* o `Exp07` ja satisfaz esta versao — dois metodos independentes
   concordando a ~1% foi exatamente o motivo de ele ter recebido R2. O criterio nao
   inventa exigencia nova; escreve o que os labs ja usam na pratica.
2. **Distribuicao nula**: estatistica real alem do percentil 99 da distribuicao
   nula, em pelo menos 2 modelos nulos distintos.
   **"Distintos" (definido em 30/jul):** dois nulos sao distintos quando diferem
   **no que PRESERVAM**, nao em como sao amostrados. **Canonico e microcanonico da
   mesma restricao sao o MESMO nulo.** Tambem nao conta como segundo nulo o proprio
   **modelo candidato** usado como gerador.
   *Custo que a falta desta linha ja teve:* o `IPR` gastou um item de exploracao
   construindo um segundo nulo (β canonico) e **descobriu sozinho**, depois, que ele
   nao contava (`N-003` item 4).
3. **Escada de escalas** *(classe PREDICAO)*: a previsao vale em pelo menos 2 faixas
   disjuntas, com erro caindo na taxa prevista pelo proprio modelo.
   **(classe ESTIMATIVA)**: o valor e medido em >= 2 faixas disjuntas e a variacao
   entre faixas consecutivas **decresce**, com o criterio de convergencia declarado
   ANTES de medir. Nao se exige taxa prevista pelo modelo quando o modelo nao preve
   taxa — exige-se o criterio pre-registrado e o seu cumprimento.
4. **Gate de tautologia** (AGENTS.md §44). Formula fechada sobre quantidade
   aritmetica deve ser avaliada fora do dominio (ex.: `p` nao-primo e, quando
   fizer sentido, `p` negativo e `p = 0`); se continuar valendo, e identidade
   formal, rigor R0, nao promove.
5. **Controles estatisticos** (AGENTS.md §27 e §28). Toda medicao de dependencia
   exige >= 2 dos 3 controles do §27 (shuffle, jitter, sensibilidade a binning);
   dados sinteticos exigem >= 20 seeds com `⟨θ⟩ ± σ`.
   **Escopo do §27, delimitado em 30/jul:** "medicao de dependencia" significa
   correlacao, R², informacao mutua, qui-quadrado e similares. **Razao de contagens
   contra ensemble nulo (`θ = X_real/⟨X_null⟩`) NAO e medicao de dependencia** e nao
   dispara os tres controles — o controle dela e o **proprio nulo**, mais o §28
   (>= 20 seeds) e a calibracao do zero (`LT-012`). O §28 continua valendo
   integralmente para as duas classes.
   *Por que a linha existe:* sem ela, **toda nota re-argumentava a mesma isencao**
   (ver `N-004` §12) — custo recorrente por uma frase que faltava.

## Artigo 4. Guarda numerica

1. Achados de segunda ordem ou superiores exigem sinal >= 1000x o erro de
   ponto flutuante medido pelo oraculo exato do lab (Artigo 8.2) na mesma faixa.
2. Divergencia relevante entre acumulacao ingenua e compensada (Kahan) e
   alarme que pausa a promocao ate diagnostico.
3. Todo programa novo COMECA verificando ground truth tabelado (AGENTS.md §30)
   antes de produzir resultado novo.

## Artigo 5. Literatura

1. Postura padrao: todo achado e presumido redescoberta ate a busca
   bibliografica falhar em encontra-lo.
2. Promocao exige parecer bibliografico com classificacao:
   conhecido / adjacente / aparentemente novo.
3. Resultado conhecido e registrado como "validacao numerica da literatura",
   nunca como descoberta.
4. Antes de dedicar orcamento a um tema, consultar
   `obsidian/brain/.research/STATE.md` e `obsidian/brain/REGISTRY.md`
   (AGENTS.md §1): claim RETRATADO nao se reutiliza, claim CONFIRMADO nao se
   re-pesquisa.

## Artigo 6. Orcamento e ritmo

1. Todo lab tem direito a uma exploração de bootstrap independentemente do contador de confirmações. Devolução na revisão adversarial não consome o slot de bootstrap — só uma confirmação executada o consome.
2. Orcamento definido em `_governanca/orcamento.md`; esgotado, o loop pausa e
   aguarda o usuario. O gasto e apurado contando entradas do `diario.md` do lab.
3. Proposta que falha 2 vezes ou estoura o proprio orcamento e arquivada
   com nota.
4. Nota de exploracao nao convertida em proposta em 3 ciclos e arquivada
   com motivo.

## Artigo 7. Escalada obrigatoria ao usuario

1. Qualquer promocao final a "descoberta".
2. Contradicao com o `avancos.md` do lab.
3. Tentativa de anulacao de veredito.
4. 5 ciclos consecutivos sem ganho (so inconclusivos).
5. Qualquer necessidade de alterar esta constituicao.
6. Qualquer insercao no `brain/` — que exige Proposta e aprovacao explicita no
   chat (AGENTS.md §41).

## Artigo 8. Aplicacao a multiplos labs

1. Esta constituicao vale para todo lab listado em `LABS-INSCRITOS.md`. Um lab
   nao inscrito nao e governado por ela e nao e atendido pelos schedulers.
2. Onde esta constituicao exige um script (veredito, oraculo, nulas), vale o
   script declarado pelo lab em `LABS-INSCRITOS.md`. O lab que nao declarar um
   script de veredito **nao pode emitir veredito** e portanto nao pode promover
   nada — a ausencia da ferramenta e uma trava, nao uma dispensa.
3. Cada lab tem prefixo proprio de proposta (`<PREFIXO>-P-NNN`). Numeracao
   `P-NNN` sem prefixo pertence ao `brain` e nao pode ser usada por lab.
4. Contadores, orcamento, fila e faixas contaminadas sao **por lab**, nunca
   compartilhados. Faixa contaminada em um lab nao contamina outro.
