# Backlog de pesquisa

Fila de tarefas abertas e em espera. Itens concluidos sao removidos daqui.
O historico completo de cada item esta no `diario.md`.

> Atualizado em: 2026-04-10

---

## Prioridade alta

- [x] **Testar H029 para PA-003 por cancelamento cruzado entre bandas** -
  `H029` foi aberta em 2026-04-09 como sucessora direta de `H028`.
  A variavel nova proposta e
  `C_cancel = -X_cross / E_diag`, com `X_cross` somando os produtos internos
  cruzados entre `D_low`, `D_mid` e `D_high`, e `E_diag` a energia diagonal
  total. A leitura distintiva e: blocos de menor `T` devem surgir quando a
  energia total cai por cancelamento amplitude-ponderado real entre bandas,
  nao por falta de energia isolada nem por coerencia media de fase.
  Atualizacao experimental 2026-04-09: `E078` / `R083` refutaram a
  formulacao. `rho(-T,C_cancel)` ficou positivo em `24/36` celulas e com
  mediana `0.1071`, mas so venceu simultaneamente `E_low`, `E_mid` e
  `E_high` em `15/36`, e o argmax de `C_cancel` caiu no tercil de menor `T`
  tambem em `15/36`.
  Resultado: item concluido. `PA-003` volta a ficar sem hipotese ativa neste
  ponto da trilha.
  Nao reabrir:
  ranking bruto, baixa frequencia quadratica, cauda/corpo simples,
  rugosidade simples de gaps, banda isolada DCT, medias largas do erro,
  coerencia de fase interbanda assinada, cancelamento cruzado
  amplitude-ponderado nesta formulacao.
  Vinculo: `PA-003`, `H029`, `R077`, `R082`,
  `06-sintese/2026-04-08-fase-bandas-textura-local.md`.

- [x] **Investigar estrutura do MDC quando nao e primorial** -
  H-TAB-001 refutada. A formula exata esta em H-TAB-002 (A-021).
  Pendencia residual: H-TAB-005 (f injetiva?).
  H-TAB-006 foi encerrada como refutada por `R079`.
  Atualizacao experimental 2026-04-08: `E075` / `R080` empurraram `J(p) > 48611`
  sem colisoes `f(q)=p_n`.
  Atualizacao experimental 2026-04-09: `E074` / `R081` confirmaram repulsao
  mod `30` nas caudas de `A-012`, mas nao fecharam a ponte local com a
  microestrutura.
  Atualizacao experimental 2026-04-10: `E079` / `R084` ampliaram
  `H-TAB-005` para os primeiros `10000` primos (`p <= 104729`), com `1935`
  estreias unitarias, `8065` passos triviais e `0` colisoes `f(q)=p_n`.
  Atualizacao experimental 2026-04-10: `E080` / `R085` ampliaram novamente
  para os primeiros `20000` primos (`p <= 224737`), com `3689` estreias
  unitarias, `16311` passos triviais e `0` colisoes `f(q)=p_n`.
  Resultado: item concluido neste ciclo; a conjectura segue ativa por ser
  universal, mas sem contraexemplo ate `p = 224737`.
  Vinculo: `H-TAB-005`, `R079`, `06-sintese/2026-04-07-padroes-componentes-tabela2.md`.

- [ ] **Comparar oscilacoes da curva com zeros tabelados de zeta** -
  Formulacao por cauda inteira descartada (R056-R058). So retorna com episodio
  local especifico (plateau/reversao) e zeros tabelados externos.
  Vinculo: `PA-001`, `06-sintese/2026-04-06-zeros-zeta-redesenho-local.md`.

- [x] **Testar H028 para PA-003 com coerencia de fase interbanda** -
  `H028` foi aberta em 2026-04-09 como sucessora direta de `H027`.
  A variavel nova proposta e
  `C_phase = media(C_low,mid, C_mid,high, C_low,high)`, com
  `C_ab` medindo alinhamento de fase ponderado entre bandas em `ln(p)`.
  Atualizacao experimental 2026-04-09: `E077` / `R082` refutaram a
  formulacao. `rho(T,C_phase)` foi positivo em `16/36` celulas, com mediana
  `-0.0714`, e so venceu simultaneamente `E_low`, `E_mid` e `E_high` em
  `1/36`.
  Resultado: item concluido. `PA-003` voltou a ficar sem hipotese ativa neste
  ponto da trilha, mas a sucessora `H029` reabriu a frente no ciclo teorico
  seguinte.
  Nao reabrir:
  ranking bruto, baixa frequencia quadratica, cauda/corpo simples,
  rugosidade simples de gaps, banda isolada DCT, medias largas do erro,
  coerencia de fase interbanda assinada nesta formulacao.
  Vinculo: `PA-003`, `H028`, `R082`, `A-020`,
  `06-sintese/2026-04-08-fase-bandas-textura-local.md`.

---

## Prioridade media

- [ ] **Ampliar H-TAB-005 para prefixo maior se a linha do MDC voltar** -
  `E079` / `R084` empurraram a primeira colisao possivel `f(q)=p_n` para
  alem de `p = 104729`. Proximo teste experimental natural: `20000` ou
  `50000` primos, preferindo primeiro medir tempo/memoria e manter dados
  brutos compactos se o JSON completo ficar grande.
  Vinculo: `H-TAB-005`, `R084`, `A-021`.

- [ ] **Separar status documentais de H-TAB-004/005/006** -
  `V102` apontou problema menor: o arquivo ativo
  `H-TAB-004-006-fq-microestrutura.md` mistura uma equivalencia corrigida e
  ja consolidada (`H-TAB-004`), uma conjectura universal ainda ativa
  (`H-TAB-005`) e uma hipotese refutada (`H-TAB-006`). Ajustar cabecalho ou
  separar arquivos para evitar ambiguidade de status.
  Vinculo: `V102`, `A-021`, `R080`.

- [x] **Reformular H-TAB-007 com estatistica de transicao local** -
  `R081` confirmou o deficit de repeticao mod `30`, mas a associacao direta
  com `A-012` ficou positiva em apenas `6/15` celulas. Se a ponte voltar,
  trocar a estatistica binaria "mesmo residuo / diferente" por matriz de
  transicao entre classes ou vies por par ordenado.
  Atualizacao teorica 2026-04-10: formulada `H-TAB-008`, usando a energia
  local da matriz ordenada de transicoes mod `30` contra a matriz media da
  propria escala. O teste proposto compara `A_trans` com
  `-corr(gap/ln(p), residual*ln(p)^2)` e exige superar a estatistica binaria
  de `H-TAB-007`.
  Atualizacao experimental 2026-04-10: `E081` / `R086` refutaram `H-TAB-008`.
  `A_trans` ficou positivo em `10/15` celulas e superou o binario em `11/15`,
  mas a mediana rho foi apenas `0.040544` e so `2/15` celulas superaram o p90
  permutado. Nao reabrir matriz ordenada mod `30` nesta formulacao.
  Resultado: item concluido tambem como experimento; a ponte LOS -> `A-012`
  volta a ficar sem sucessora estatistica ativa.
  Vinculo: `H-TAB-007`, `H-TAB-008`, `R081`, `A-012`, efeito LOS.

- [ ] **Reformular a ponte Tabela 2 -> A-012 com variavel local** -
  `R079` refutou o rotulo binario "inversao ativa / sem inversao ativa":
  ele satura cedo e nao fornece grupo de controle nas escalas `200M-1B`.
  Vinculo: `H-TAB-006`, `R079`, `A-012`.

- [ ] **Persistir metadados de execucao das exportacoes longas de cauda** -
  O exportador nao grava duracao, status nem motivo de falha.
  Vinculo: `R062`, `V079`, `scripts/pesquisa-exportar-sequencia-cauda.js`.

- [ ] **Abrir sucessora local para o bloco 200M-500M** -
  R035 valido apenas como padrao local. Nova hipotese so com geometria local.
  Vinculo: `H006`, `R035`, `R036`, `R038`.

- [ ] **Encerrar ou redefinir a linha de heterogeneidade por bandas** -
  R025: banda tardia em 20M-40M sobrevive mas sem reproducao em 50M-100M.
  Vinculo: `E023`, `R025`, `R034`.

---

## Prioridade baixa

- [ ] **Comparar geometria dos segmentos persistentes em 25000, 32000 e 40000** -
  Manter como legado. So retorna se nova hipotese exigir alinhamento por fase de `delta(p)`.
  Vinculo: `R018`, `E016`, legado de `H003`.

- [ ] **Repetir interpolacao em janelas deslocadas** -
  Tres intermediarios falharam. Manter como opcional.
  Vinculo: `E044`, `E045`, `R047`, `R048`, `PA-003`.
