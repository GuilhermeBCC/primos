---
id: LAB-CRIVO-TENSORIAL-BRIDGE
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/crivo_tensorial_bridge/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-CRIVO-TENSORIAL-BRIDGE — crivo_tensorial_bridge

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/crivo_tensorial_bridge/LOG_PESQUISA.md` (seções "O que ficou SABIDO em 02-03/ago" e "Estado atual 2026-08-03") e `README.md`, congelados no bundle de `T-034`:

**`v̂(k,x) = V_Lambda(x;q)/x`** com `q = P_k#` — é `O(1)` em `x` (e a subida medida de `R(k)` é efeito de se medir em `x < q^2`), ou cresce como `ln q`? A resposta decide se sobra alguma forma da CUN — cota **num intervalo** `x em [q^2, X_0(k)]` — e, com ela, a ponte BTT `C-111` (redução **condicional**, nunca rota não-circular para RH).

O enunciado "CUN para todo `x >= q^2`" **não** é mais o objeto: está encerrado por teorema (Fiorilli-Martin, Thm 1.4, `Omega(x (log_3 x)^2)` incondicional para `q` fixo).

## O que este lab NÃO é


- Não é o enunciado forte da CUN nem a CUN Forte `V̂ <= (k ln k)^2/phi(q)` — a primeira caiu por teorema publicado, a segunda é `C-110`, **refutada** com gap crescendo (24x, 262x, 3892x em `k`=5,6,7);
- Não é o regime de `q` **fixo** com variância CRT/primorial — fechado por `C-109` (R4); briefing nesse regime é re-pesquisa de claim confirmado;
- Não é o eixo Sato-Tate vertical nem as camadas `c_k(P_p)` — objeto de `LAB-SATO-TATE-VERTICAL-CLIQUES`;
- Não é a informação removida por assinatura de hiperplanos primoriais (`B_excesso`) — objeto de `LAB-INFORMACAO-CRIVO-GAPS`.

## Herança

Lab legado em `legacy/labs/crivo_tensorial_bridge/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra quando a `CTB-P-001` decidir, em faixa fresca (`x em {10^8, 3.10^8}`) e contra os dois nulos (embaralhamento e réplica pseudo-prima), entre os dois preditores rivais de **zero parâmetro** separados por 7,8x em `k=5` — desfecho `resolvida` ou `refutada` conforme o veredito. Encerra igualmente por `no_go` se se medir que nenhuma escala alcançável separa os preditores (o legado já mostrou esse padrão: cem ordens de magnitude em `x` compram menos de 2 unidades de `(log_3 x)^2`). Encerra por `superada` se o que sobreviver da CUN for exatamente a forma em média sobre `log x` que Hooley já provou sob GRH — nesse caso o lab não tem conteúdo próprio.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Ajuste multiparamétrico `R(k) = L - c/k^d`: 3 parâmetros para 6 pontos; leave-one-out move `L` entre **0,799 e 1,147** — atravessa 1,0, que é o limiar que decide se a CUN sobrevive. Veredito **INCONCLUSIVO** (`LT-007`). Evidência: `VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md`.

- Pré-registrar o no-go da CUN como experimento: **não é refutável por experimento**. O no-go é consequência de teorema publicado (Fiorilli-Martin Thm 1.4) mais identidade algébrica, e `N-001` §7 mediu que nenhuma escala alcançável o decidiria — entre `x=10^7` e `x=10^9`, `(log_3 x)^2` sobe 0,18 contra os 13,6 necessários em `k=7`. Evidência: `LOG_PESQUISA.md` "O que NÃO fazer" item 7.

- Citar os pontos `k=8,9,10` de `analise_asintotica_cun.md` como evidência: os binários que os geraram (`cun_extreme_scale.exe`, `cun_arbitrary_k.exe`, `fit_ratio_final.py`) **não existem no repositório** (busca em 01/ago). Número sem script regenerável não é evidência (§43). São exatamente os pontos que sustentam a frase "CUN assintoticamente válida para todo k".
- **Reconfirmado em 2026-08-31 (`OP-088`), e mais amplo do que o item acima registra:** busca por
  `cun_extreme_scale`, `cun_arbitrary_k`, `fit_ratio_final`, `cun_regime_ladder`,
  `btt_r3_validation`, `btt_cun_investigation`, `crivo_tensorial_bridge.py` no repositório inteiro
  (incluindo `fontes-legadas/`, `research/tarefas/*/bundle/`) não encontra nenhum arquivo `.py`,
  `.exe` ou `.c` — só documentação em Markdown que os menciona. Não é só o experimento extremo
  (`k=8,9,10`) que está sem gerador: o próprio `codigo/btt_r3_validation.py` que `CTB-P-001 §3.1`
  nomeia como base a estender (ou substituir por crivo segmentado) também não existe no repo. Não
  há nenhuma versão executável do gerador para rodar em nenhuma escala — o risco nomeado em
  `CTB-P-001` não é "scripts extremos ausentes", é "todo o `codigo/` deste lab está ausente".
  Nenhum ponto de `CTB-P-001` (bloco A, B, C ou D) é regenerável hoje sem escrever `codigo/`
  do zero. Resultado negativo registrado, não reconstruído nesta rodada.

- Citar `C-035`: o ID **não existe** no `REGISTRY.md`. O claim da ponte BTT é `C-111`, e é **condicional**. Também não citar `analise_asintotica_cun.md` §3 Obs. 1 ("`V̂` é incrivelmente estável conforme `x -> infinito`") — medida como FALSA: `v̂(k=2)` cai por fator 14,1 entre `x=10^6` e `x=10^7`.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
