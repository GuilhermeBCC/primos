---
id: STV-gamma-srg-red-team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/gamma_srg_red_team.md`
> - **digest da origem:** `42faf0923e114d85…`
> - **o original declara:** *"Status: Red team R1 computacional."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: red_team_gamma_srg.py

---
# Red Team - Gamma=N(0) cap N(1) como Subconstituinte Fortemente Regular

## Autor

Guilherme Farias Lima

## Status

Red team R1 computacional.

## Nivel de Rigor

R1.

## Hipotese Avaliada

`Gamma=N(0) cap N(1)` em `P_p` poderia ser fortemente regular de modo persistente, permitindo explicar `c_3(Gamma)` por teoria classica de subconstituintes fortemente regulares.

## Predicao

Se a rota "subconstituinte SRG" for direta, entao para primos pequenos `p == 1 mod 4`:

1. todos os vertices de `Gamma` devem ter o mesmo grau dentro de `Gamma`;
2. pares adjacentes em `Gamma` devem ter numero constante de vizinhos comuns dentro de `Gamma`;
3. pares nao-adjacentes em `Gamma` devem ter numero constante de vizinhos comuns dentro de `Gamma`.

## Validacao Computacional

- Arquivo: `validacoes/red_team_gamma_srg.py`
- Resultado: `resultados/red_team_gamma_srg.txt`
- Entrada: primos fixos `p == 1 mod 4` ate `193`
- Status: `PASSOU`

Resumo:

```txt
primos_testados: 20
gammas_srg: 3
falhas_srg: [29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193]
falhas_regularidade: [37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193]
```

Casos diagnosticos:

- `p=29`: `Gamma` e regular, mas nao e SRG; pares nao-adjacentes tem contagens comuns distintas.
- `p=37`: `Gamma` ja nao e regular; graus internos `2` e `4` aparecem.
- `p=41`: `Gamma` nao e regular e ja tem triangulos internos, `c_3(Gamma)=5`.

## Conclusao

A rota direta

```txt
Gamma e fortemente regular -> c_3(Gamma) vem de parametros SRG/subconstituinte
```

foi refutada em R1.

Isso nao invalida a formula do lab. Pelo contrario, explica por que `c_3(Gamma)` precisa de informacao aritmetica adicional: `Gamma` nao tem regularidade forte suficiente para que `c_3` seja determinado por parametros SRG locais simples.

## Risco de Artefato

Baixo para a refutacao basica:

- a lista de primos foi fixa, sem crivo;
- `Gamma` foi definido diretamente por simbolos de Legendre;
- a falha aparece em dois niveis independentes: regularidade e constancia de vizinhos comuns.

Limite:

- O teste nao prova uma classificacao completa dos primos onde `Gamma` pode ser SRG;
- O teste nao relaciona quantitativamente a falha de SRG com `T_5(p)`;
- O teste nao substitui leitura completa de CGS 1978.

## Proximo Teste

Medir invariantes de irregularidade de `Gamma`:

```txt
var_grau(Gamma)
distribuicao de vizinhos comuns em pares adjacentes
distribuicao de vizinhos comuns em pares nao-adjacentes
```

e testar se alguma combinacao simples se correlaciona exatamente com `T_5(p)` ou com os tres parametros livres de Kovacikova.

