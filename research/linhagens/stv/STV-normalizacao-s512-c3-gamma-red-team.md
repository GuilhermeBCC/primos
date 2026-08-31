---
id: STV-normalizacao-s512-c3-gamma-red-team
tipo_documento: avaliacao.red_team
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/normalizacao_s512_c3_gamma_red_team.md`
> - **digest da origem:** `4bf87b67ccad5234…`
> - **o original declara:** *"Status: Resultado experimental / red team local"* · *"Nivel de Rigor: R1/R2 local, condicionado ao fechamento R3 dos 512 masks."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: red_team_normalizacao_s512_c3_gamma.py

---
# Red Team da Normalizacao S_512 para c_3(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / red team local

## Nivel de Rigor

R1/R2 local, condicionado ao fechamento R3 dos 512 masks.

## Hipotese Avaliada

A soma total dos 512 monomios da expansao de indicadores satisfaz

```txt
S_512(p) = 512 * soma_ordenada_indicadores
         = 3072 * c_3(Gamma),
```

onde `c_3(Gamma)` conta triangulos nao orientados no grafo `Gamma`, vizinhanca comum da aresta fixa `{0,1}` no grafo de Paley.

Com a normalizacao de incidencia ja red-teamed para `K_5(P_p)`, a ponte completa e:

```txt
c_3(Gamma) = S_512(p)/3072
K_5(P_p) = p(p-1)c_3(Gamma)/40
         = p(p-1)S_512(p)/(40*3072).
```

## Predicao

Para os primos testados:

1. `soma_ordenada_indicadores = 6 c_3(Gamma)`;
2. `S_512 = 512 soma_ordenada_indicadores`;
3. `S_512 = 3072 c_3(Gamma)`;
4. `K_5` obtido por `S_512` coincide com a contagem direta quando ela for executada.

## Alternativas Tentadas

1. **Erro de fator 6:** usar `S_512/512` como se fosse `c_3(Gamma)`.
2. **Erro de incidencia:** usar `p(p-1)c_3(Gamma)/20`.
3. **Erro composto:** usar a soma ordenada no lugar de `c_3(Gamma)` ao calcular `K_5`.

Essas alternativas devem falhar em casos com `c_3(Gamma)>0`.

## Validacao Computacional

- Arquivo: `validacoes/red_team_normalizacao_s512_c3_gamma.py`
- Resultado salvo: `resultados/red_team_normalizacao_s512_c3_gamma.txt`
- Entrada: primos `13,17,29,37,41,53,61,73`
- Status esperado: `PASSOU`

## Criterio de Sucesso

A normalizacao sobrevive se todas as igualdades exatas acima tiverem diferenca zero e se as alternativas erradas forem refutadas em pelo menos um caso nao nulo.

## Criterio de Fracasso

Rebaixar a cadeia se algum dos seguintes ocorrer:

1. `S_512/512` nao coincide com a soma ordenada de indicadores;
2. `S_512/3072` nao coincide com `c_3(Gamma)` direto;
3. `K_5` calculado por `S_512` diverge da contagem direta nos primos pequenos;
4. a alternativa `/20` continuar indistinguivel em casos nao nulos.

## Resultado

A validacao passou nos primos testados. As alternativas `S_512/512 = c_3(Gamma)`, incidencia `/20`, e uso da soma ordenada como triangulos nao orientados foram refutadas nos casos nao nulos.

## Conclusao

A normalizacao local correta para a formula fechada dos 512 masks e:

```txt
c_3(Gamma) =
(p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5)/3072.
```

Portanto,

```txt
K_5(P_p) =
p(p-1)(p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5)/122880.
```

## Limitacoes

Este red team valida normalizacao e compatibilidade computacional local. Ele nao prova originalidade historica, nao substitui a derivacao formal dos blocos internos e herda as dependencias do fechamento `512/512`, em especial os elos que usam `J(p)=2u`.

## Proximo Passo

Buscar precedencia historica direta para a formula normalizada `c_3(Gamma)=S_512/3072`, especialmente em Evans-Pulham-Sheehan, Carlitz, Parnami-Agrawal-Rajwade e Katre-Rajwade.
