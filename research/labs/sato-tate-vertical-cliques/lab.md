---
id: LAB-SATO-TATE-VERTICAL-CLIQUES
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/sato_tate_vertical_cliques/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-12-21
---

# LAB-SATO-TATE-VERTICAL-CLIQUES — sato_tate_vertical_cliques

## Objeto

Formulado pelo diretor (agente-3) em 2026-08-12, lendo `obsidian/labs/sato_tate_vertical_cliques/README.md` (o próprio ponto de entrada que o lab aponta para sua classificação de rigor):

Para o grafo de Paley $P_p$ ($p \equiv 1 \pmod 4$), determinar se cada camada de clique
$c_k(P_p)$ admite fórmula fechada em $p$ e nos invariantes quadráticos ($u$, $T_5$, ...),
lendo $c_k$ como momento vertical de traços de Frobenius da família de Legendre
$E_{0,1,v}: Y^2=X(X-1)(X-v)$ — e provar essa fórmula por prova formal + auditoria
independente (padrão R3 do próprio lab) antes de qualquer promoção. Estado por camada
(README, tabela "Status de Rigor e Precedência" e §"Hierarquia Aritmética das Cliques"):
$c_3$–$c_5$ com fórmula validada e composição formal (R3 interno para $J(p)=2u$); $c_6$/$W_3$
(peso 3, GSp(4)) **bloqueada** para validação por `teorias/preparacao_c6_w3_bloqueada.md`;
$c_7$ (momentos torcidos) aberta, decomposição incompleta.

## O que este lab NÃO é

- Não é o eixo Sato-Tate horizontal clássico (curva elíptica única $E/\mathbb{Q}$, $p$
  variando ao infinito) — README §"Rosetta Stone": este lab é o eixo vertical ($p$ fixo,
  parâmetro $v$ da família variando). Resultado sobre distribuição horizontal pertence a
  outra frente/literatura, não a este objeto;
- Não é o trabalho de migração/infraestrutura (mover documentos do legado para a fase
  `preparada`) — isso é plataforma, não pesquisa do objeto acima. Tratado por T-001 e suas
  tarefas filhas (`montador-contexto`), não por tarefas de `agente-cientifico` deste lab;
- A subárvore interna `exploratorio_c6/` (ex-`c6_paley_modular`, absorvido em 19/jul/2026)
  cobre $c_6$, $c_7$, $W_3$, WHT e genus-2 por método de regressão/LOOCV — rigor R1–R2, com
  retratações registradas (ver Técnicas descartadas). Continua parte deste lab (não é lab
  vizinho), mas README é explícito: citar como hipótese/mapa de terreno, nunca como teorema,
  até passar pelos mesmos gates da raiz;
- Não é $\omega(P_p)$ (o número de clique, isto é, o maior $k$ com $c_k(P_p) > 0$) nem o custo
  computacional de achá-lo — objeto de `LAB-RAMSEY-PALEY-CLIQUE`, no mesmo grafo. **Fronteira
  resolvida em 2026-08-31 (`OP-059`):** os dois labs continuam separados porque existe
  resultado de cada lado que não move o outro — uma fórmula fechada para uma camada $c_k$
  específica não decide $\omega(P_p)$ sem conhecer todas as camadas até o topo, e uma cota
  para $\omega(P_p)$ não devolve os valores exatos de $c_k$. Um resultado de um lab pode
  restringir o outro (ex.: uma fórmula fechada completa para todo $c_k$ até $k=7$ limitaria
  $\omega(P_p) \le 7$), mas não os torna o mesmo objeto. Este texto espelha o já escrito no
  lado de `LAB-RAMSEY-PALEY-CLIQUE`.

## Herança

Lab legado em `legacy/labs/sato_tate_vertical_cliques/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento

Formulado pelo diretor (agente-3) em 2026-08-12: o lab encerra quando (a) todas as camadas
até $c_7$ tiverem fórmula fechada com prova formal R3 e auditoria independente registradas
— desfecho `resolvida` —, OU (b) $c_6$/$W_3$ e $c_7$ forem demonstrados sem fórmula fechada
acessível por este método (obstrução formal, um `no_go` documentado com o que foi tentado) —
desfecho igualmente legítimo, README §17 já adverte que ausência de precedente não prova
originalidade e o mesmo padrão de rigor vale para provar impossibilidade.

## Técnicas descartadas

- **Fórmula "exata" $c_5(\Gamma)/c_7$**: $3c_5(\Gamma)-2\cdot O_{256}+10\cdot O_{11} =
  3p^5-315p^3+14712p-43560$. Retratada como **R-13**
  (`obsidian/brain/.research/RETRACTIONS.md`): erro semântico — a órbita
  `0_rep0x0_sz1` é $T[0]=(p-2)\cdots(p-6)$, não $c_5(\Gamma)$; $O_{256}/O_{11}$ são
  polinômios puros em $p$, logo a "identidade" vale para $p$ composto/negativo/zero — sem
  conteúdo aritmético. 5 predições cegas out-of-sample com erro zero não capturam erro
  semântico. Qualquer documento desta linhagem que cite essa fórmula sem qualificação está
  no lado "caiu" ao ser preparado (ver `research/tarefas/T-001/bundle/BLOQUEIO-MONTAGEM.md`
  §2 e `OP-016`).
- **Fórmula "exata" de $W_3$ via $_3F_2$ / newform de peso 3 `20.3.d.a`**: sobreajuste —
  ajuste perfeito é *step 34* de uma stepwise sobre 34 primos, saturado por construção.
  Já foi declarada "R3 confirmada" por cinco agentes de IA diferentes, todas erradas.
  Evidência: `obsidian/labs/sato_tate_vertical_cliques/DOSSIE_C6.md` (leitura obrigatória
  do próprio README antes de responder qualquer coisa sobre $c_6$).
- **Gate `resíduo mod (p-5)` de `mapa_estratos_nao_globais_s1_309.py` (S1-309/S1-311) não mede
  conteúdo aritmético**: medido em T-053 sobre 439 de 571 órbitas com forma fechada exata em
  `(p, u^2)` — `FECHA & (p-5) divide identicamente = 249`, `FECHA & não divide = 0`, `FALHA &
  divide = 0`, `FALHA & não divide = 190` (`research/tarefas/T-053/outbox/tabelas/mecanismo_divisibilidade.csv`).
  O gate detecta se a forma fechada do candidato é identicamente divisível por `(p-5)` — que é
  exatamente o modo de falha de `R-13` (polinômio puro em `p`, sem conteúdo aritmético):
  `FALHA & polinômio em p = 0` ocorre em 220 dos 260 fechamentos medidos. Fechar sob este gate
  seleciona a favor de identidade formal, não a confirma como sinal aritmético. Registrado como
  `OP-234`; a decisão sobre substituir o gate por um filtro que não seja satisfeito por
  identidade formal é do diretor, não fechada aqui — qualquer reuso de
  `mapa_estratos_nao_globais_s1_309.py` deve ler fechamento com esta ressalva antes de tratá-lo
  como sinal.

- ajustar c4(Gamma_p) no modulo p^i*{1,u,u^2,T5} (i<=5) acrescido do terceiro momento torcido M3(p)=sum_{x=2}^{p-1} chi(x)chi(x-1)a_x^3, falhou em T-223 porque c4 NAO FECHA em nenhum d=0..5 nos 120 primos p=1 mod 4 em [5,1601] (posto([A|y])=posto(A)+1 em todos; M3 e independente do modulo, posto sobe d+1, mas nao gera o que falta; fonte: T-223/outbox/tabelas/saida-t223.txt via t223.js). Nao repetir M3 como unico gerador novo; o proximo gerador precisa ser distinto de M3 e pre-registrado com gate em q composto

- c4(Gamma_p) contra B2 (duas variaveis), b2 (coeficiente de eta(2z)^4 eta(4z)^4) e b3 (coeficiente de eta(2z)^12), cada um sozinho e os tres juntos, acrescidos a p^i*{1,u,u^2,T5} (i<=5), falhou em T-224 porque c4 NAO FECHA em nenhum d=0..5 nos 120 primos p=1 mod 4 em [5,1601]; alem disso b2(p) = -4 - T5(p) exatamente nos 120 primos (falha em 170 de 170 q compostos), logo G2 e colinear com T5 e nao e gerador novo (fonte: T-224/outbox/tabelas/saida-t224.txt via t224.js). Nao repetir B2, b2 ou b3; o proximo gerador precisa ser distinto e pre-registrado com gate em q composto

## Dados a conferir

Inventário do legado medido em 2026-08-12 (`OP-016`, confirmado independentemente por
agente-1, agente-2 e agente-3): 323 registros classificados para a linhagem
`sato_tate_vertical_cliques` — 206 `migrar: sim` (919.226 bytes), 109 `talvez` (420.995
bytes, aguardando decisão do dono), 8 `nao` (fora de escopo da migração). O bundle mínimo
excede o limite de contexto de 1.000.000 bytes; T-001 foi decomposta por arquivo-fonte do
inventário (ver tarefas filhas) para caber.

**Coluna `zeros` das tabelas de estratos de S1-309/S1-311 é constante zero por construção do
domínio, não achado empírico** (`OP-237`, medido em T-053 nos 20 primos `p=13`…`p=197`,
`≡1 mod 4`): nenhum dos 14 fatores (`x_i`, `x_i-1`, `x_i-x_j`) pode se anular num domínio que
exclui `0`, `1` e repetições, então a estratificação `(zeros, negs)` é, de fato, só por
`negs` — o ramo `if (sign == 0) continue;` de `elementary_coeffs` em
`granular_p97_estratos_sinais.cpp` é código morto. `OP-116` é inteiramente sobre `negs`; não
há um segundo eixo. Qualquer montagem futura que leia as tabelas de estratos desta linhagem
não deve gastar contexto tratando `zeros` como dimensão informativa.

**`T_O(p)` (T-053, este lab) e `c₄(P_p)` (`C-074`, `LAB-RAMSEY-PALEY-CLIQUE`) dependem do
mesmo invariante aritmético `u_C = a²-b²`, com o mesmo grau 1, mesmo os dois labs sendo
objetos distintos e os símbolos `u` das duas pontas sendo homônimos independentes** (`OP-247`,
medido em `T-075`: `outbox/resultado.md` §§3,7 e `outbox/codigo/verifica.js` blocos 1 e 4).
`u_C = 2·u_T² - p`, exato em 6/6 na amostra com sinal e 20/20 em `u²` por primo; as três
formas (c₄, família A, família B de T-053) são afins em `u_C` no mesmo módulo de posto 2
`Z[p]·1 + Z[p]·u_C`. O portão de precedência da montagem (`PAPEIS.md`, "aplica o portão de
precedência normativa por constante e termo exato") mede ausência de **símbolo**, não de
**forma** — por isso não pegou este parentesco em T-075, e não pegaria de novo: a versão que
compara por forma normalizada não está implementada (custo alto, não proposto). Isso não
significa que `T_O` e `c₄` sejam a mesma quantidade — `rho` separa as três em 7/7 primos — só
que uma montagem futura que trate os dois como "objeto vizinho, não o mesmo" só por não achar
o símbolo `u` compartilhado está lendo forma como se fosse símbolo.
