---
id: STV-diagnostico-nucleos-residuais-grau34-v1-beta
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md`
> - **digest da origem:** `6a7aa964aa710cc1…`
> - **o original declara:** *"Status: Diagnostico experimental; rota de transporte simples refutada."* · *"Nivel de Rigor: R1 diagnostico."* · *"Status: `INCONCLUSIVO` para prova; negativo para transporte fibra a fibra"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `refutado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: diagnostico_nucleos_residuais_grau34.py

---
# Diagnostico dos Nucleos Residuais de Grau 3/4

## Autor

Guilherme Farias Lima

## Status

Diagnostico experimental; rota de transporte simples refutada.

## Nivel de Rigor

R1 diagnostico.

## Resumo

Depois de fechar `kernel x` e os tres nucleos residuais de grau 2, restam
quatro nucleos da classe residual comum:

```txt
x*1-ux*1-vx,
x*1-x*1-ux,
x*1-x*1-vx,
x*1-x*1-ux*1-vx.
```

Todos continuam tendo total global:

```txt
A_x(p)=-6u_p-12.
```

Este diagnostico testou se essa igualdade vem de um transporte fibra a fibra
simples do representante `kernel x` por transformacoes anharmonicas aplicadas
simultaneamente a `(u,v)`.

## Hipotese Testada

Se os nucleos de grau 3/4 forem apenas reparametrizacoes simples de `kernel x`,
entao deve existir uma transformacao em:

```txt
z, 1-z, 1/z, 1/(1-z), z/(z-1), (z-1)/z
```

aplicada a `u` e `v`, talvez com troca `u <-> v`, que torne as fibras iguais
ou opostas a fibra de `kernel x`.

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_nucleos_residuais_grau34.py`
- Resultado: `resultados/diagnostico_nucleos_residuais_grau34.txt`
- Status: `INCONCLUSIVO` para prova; negativo para transporte fibra a fibra
- Escala: `p=13,17,29,37`

O teste compara, para cada par `(u,v)`, a fibra de cada nucleo alvo contra a
fibra de `kernel x` apos as transformacoes:

```txt
id,
swap,
comp,
inv,
one_over_1_minus,
z_over_z_minus_1,
z_minus_1_over_z.
```

## Resultado

Nenhuma transformacao testada produziu igualdade ou anti-igualdade fibra a
fibra.

Exemplo de leitura do resultado:

```txt
p=37
kernel=x*1-ux*1-vx total=198 base_total=198
transform=id mismatch_eq=988
transform=z_over_z_minus_1 mismatch_eq=980
```

Os totais globais coincidem com `A_x`, mas a igualdade nao e local nas fibras
para estas transformacoes simples.

## Red Team

- **Contraexemplo simples a transporte local:** ja aparece nos primos pequenos;
  ha centenas de fibras que nao batem.
- **Isso refuta a igualdade global?** Nao. Refuta apenas a explicacao por
  transporte fibra a fibra simples.
- **Risco de falso negativo:** medio. O teste nao cobre transformacoes de
  `x,u,v` acopladas, nem fatores externos dependentes de caracteres que
  corrijam fibra a fibra.

## Conclusao

Nao insistir, por enquanto, em simetria anharmonica simples nas fibras `(u,v)`.
O proximo ataque deve reduzir diretamente as somas internas cubicas/quarticas
ou buscar uma transformacao acoplada em `x,u,v`.

## Proximo Passo

Para cada nucleo de grau 3/4, calcular a soma interna:

```txt
sum_x chi(x * produto_de_2_ou_3_fatores)
```

como traco de curva dependente de `(u,v)`, e procurar cancelamento somente
apos somar contra os termos externos.
