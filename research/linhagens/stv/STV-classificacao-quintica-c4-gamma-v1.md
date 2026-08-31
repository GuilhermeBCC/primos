---
id: STV-classificacao-quintica-c4-gamma-v1
tipo_documento: formal.derivacao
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md`
> - **digest da origem:** `a5216999b1d7a2ab…`
> - **o original declara:** *"Status: Resultado experimental estrutural."* · *"Nivel de Rigor: R1/R2 computacional local."* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_classificacao_quintica_c4_gamma.py

---
# Classificacao quintica de `M4` para `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental estrutural.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota registra a classificacao dos termos quinticos da expansao de
`M4 = 24*2^14*c_4(Gamma_e)`. O objetivo e reduzir os
`binom(14,5)=2002` termos sem repeticao a orbitas sob `S4` e a troca global
dos fatores ancora `0<->1`.

## Problema

Os graus `0..4` de `M4` foram fechados como polinomiais, e o residuo `R_ge5`
nao tem fator de borda universal. Antes de procurar `X_k` ou `W_3`, a camada de
grau 5 deve ser organizada por orbitas.

## Hipotese

Se a acao de `S4 x C2` ainda captura as simetrias naturais dos fatores de
`c_4(Gamma_e)`, entao os 2002 termos quinticos devem se particionar em orbitas
com valores constantes por orbita.

## Predicao

Ao executar a auditoria em primos pequenos, cada representante orbital deve ter
o mesmo valor que todos os seus transformados.

## Criterio de Sucesso

- total de termos igual a `2002`;
- soma dos tamanhos das classes igual a `2002`;
- cada classe coincide com a orbita gerada do representante;
- cada classe tem valor unico em `p=5,13`.

## Criterio de Fracasso

Abandonar esta classificacao se alguma orbita calculada sair da classe
canonizada, se algum termo for perdido/duplicado, ou se dois membros da mesma
orbita tiverem valores diferentes em algum primo de teste.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_quintica_c4_gamma.py`
- Comando: `python validacoes/auditoria_classificacao_quintica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_quintica_c4_gamma.txt`
- CSV: `resultados/classificacao_quintica_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `2002` termos quinticos particionados em `68` orbitas.
- Histograma de tamanhos: `{4: 2, 6: 3, 8: 1, 12: 4, 24: 36, 48: 22}`.

## Red Team

- Contraexemplo simples: um termo fora da contagem `2002`, uma orbita
  incompleta ou valores diferentes dentro da mesma orbita.
- Risco de artefato: `p=13` ainda e pequeno; a classificacao e estrutural, nao
  formula fechada.
- Explicacao alternativa: constancia orbital decorre da simetria implementada,
  mas nao decide quais orbitas sao polinomiais.
- Conclusao: usar apenas como mapa de grau 5 antes de derivar formulas.

## Limitacoes

A auditoria nao deriva expressoes em `p`, `u`, `T_5`, `X_k` ou `W_3`; tambem
nao consolida o grau 5.

## Proximos Testes

1. Priorizar orbitas de maior tamanho.
2. Auditar representantes em mais primos antes de propor formulas.
3. Consolidar subtotais de grau 5 antes de comparar novo prefixo.
