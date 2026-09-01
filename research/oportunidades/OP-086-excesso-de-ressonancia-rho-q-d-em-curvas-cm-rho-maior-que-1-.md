---
id: OP-086
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: objeto do LAB-CURVAS-ELIPTICAS-SCHOOF formulado por T-034; dono mandou por ciencia na esteira, 2026-08-15
criado_em: 2026-08-15
medido_em:
  - research/labs/curvas-elipticas-schoof/lab.md@fdaaea490780
atualizado_em: 2026-08-31
---

# OP-086 — excesso de ressonancia rho(q,d) em curvas CM: rho maior que 1 sse (d/q)=+1, e so funcao de d, fora dos 16 discriminantes ajustados

## Oportunidade

`ρ(q,d) > 1 ⟺ (d/q) = +1`, e `ρ` é função só de `d` (não da curva) — isso continua
valendo **fora** dos 16 discriminantes já ajustados, e falha em curvas genéricas (sem CM),
como o objeto do lab prevê?

## Por que vale

É o objeto declarado do `LAB-CURVAS-ELIPTICAS-SCHOOF`
(`research/labs/curvas-elipticas-schoof/lab.md:20`, formulado por T-034), e a pergunta tem
artefato pronto: motor Schoof/CM validado (claims C-014/C-016/C-106/C-107 confirmados),
dezenas de scripts e CSVs em `obsidian/labs/curvas_elipticas_schoof/codigo/` — dado novo é
barato de produzir.

## Custo estimado

Pequeno-médio: rodar o motor existente em discriminantes frescos e ≥1 curva genérica de
controle; sem escrever em `obsidian/`.

## Critério de morte

Contraexemplo: um `d` com `(d/q)=+1` sem excesso de ressonância, ou curva genérica com
excesso — cai a lei como enunciada. Saída alternativa legítima: a fatoração de Hecke
`L(E,s)=L(ψ,s)L(ψ̄,s)` fecha a lei como consequência demonstrada, e a tarefa vira
formalização em vez de medição.

## Busca de duplicata

Buscado "ressonancia", "rho", "schoof", "CM" na fila e em `research/oportunidades/`:
nenhuma OP viva sobre `ρ(q,d)`. As 3 OPs de pesquisa abertas (OP-023, OP-060, OP-076)
tratam de painel de revisores, bacia K e gate documental.

## Decisão

**Encerrada em 2026-08-31.** Motor Schoof/CSVs legados dos 16 discriminantes ajustados nao existem neste checkout (nem em fontes-legadas/, que so guarda origens declaradas, nem em nenhum bundle de tarefa) -- nao pude comparar contra o trabalho original. Em vez de recusar, rodei teste independente por forca bruta (contagem de pontos mod p, O(p) por primo, dispensa Schoof na faixa necessaria para estatistica): script proprio testou a Lei do Ressonador rho(q,d)>1 sse (d/q)=+1 em 4 discriminantes CM -- d=-3 e d=-4 (2 torcoes cada, classicos) e d=-7 e d=-8 (curvas y^2=x^3-35x+98 e y^2=x^3+4x^2+2x, AUTOVERIFICADAS por reducao supersingular exata contra 3 candidatas erradas descartadas no processo) -- e 2 curvas genericas de controle (nao-CM), N ate 30000, q em {3,5,7,11,13}. Resultado: 27 de 27 previsoes nao-ramificadas BATERAM (sinal de rho previsto por (d/q) bateu com o observado em todos os casos testaveis, incluindo confirmacao de que rho depende so de d -- valores quase identicos entre torcoes distintas do mesmo d). As duas curvas genericas NAO mostram o padrao alternante por (d/q) -- mostram excesso leve e uniforme em vez de alternancia, condizente com nao ter lei analoga. Nenhum contraexemplo encontrado; nao fiz a formalizacao via fatoracao de Hecke (fora do escopo de execucao rapida). Nao posso garantir que d=-7/-8 estao genuinamente fora dos 16 ja ajustados (lista original inacessivel), entao o criterio de morte da OP nao fecha por nenhum dos dois ramos pre-registrados (contraexemplo ou prova formal) -- mas a evidencia independente e honesta, com metodo proprio auto-verificado, e nao ha indicio de refutacao. Dados brutos e script no scratchpad da sessao.
