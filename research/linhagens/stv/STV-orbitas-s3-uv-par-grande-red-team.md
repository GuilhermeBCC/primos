---
id: STV-orbitas-s3-uv-par-grande-red-team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/orbitas_s3_uv_par_grande_red_team.md`
> - **digest da origem:** `409236b0b18c4777…`
> - **o original declara:** *"Status: Estrategia local refutada."* · *"Nivel de Rigor: R1."*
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
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Red Team das Orbitas `S_3` em `(u,v)` para o Par Grande

## Autor

Guilherme Farias Lima

## Status

Estrategia local refutada.

## Nivel de Rigor

R1.

## Hipotese Avaliada

Apos a parametrizacao:

```txt
u = y/x,   v = z/x,
```

as fibras do par residual grande poderiam cancelar localmente por orbitas da
acao de permutacao dos tres vertices moveis `(x,y,z)`.

## Possivel Contraexemplo

Para cada primo testado, foram calculadas as somas das fibras sobre as orbitas
da acao `S_3` em `(u,v)`.

Se a hipotese local fosse correta, toda orbita teria soma zero.

## Resultado

O teste refutou essa estrategia:

```txt
p= 13 orbitas=  19 total=0 nonzero_orbits= 17 max_abs_orbit= 384
p= 17 orbitas=  35 total=0 nonzero_orbits= 35 max_abs_orbit= 480
p= 29 orbitas= 117 total=0 nonzero_orbits=107 max_abs_orbit= 720
p= 37 orbitas= 199 total=0 nonzero_orbits=175 max_abs_orbit=1728
```

A soma total continua zerando, mas a maioria das orbitas `S_3` tem soma nao
nula.

## Risco de Artefato

Baixo para a conclusao negativa, porque:

- a parametrizacao `u,v,x` ja foi validada contra a soma afim direta;
- as transformacoes `S_3` usadas sao as seis permutacoes de `(x,y,z)`;
- o total por orbitas recompõe a soma global zero.

O risco remanescente e erro na escolha da acao correta: a simetria que cancela
pode envolver mais do que permutar os tres vertices moveis.

## Metrica Mede o Avanco Real?

Sim, para refutar a prova local por `S_3`. Nao mede ainda a existencia de uma
prova por classe anharmonica maior.

## Explicacao Alternativa

O cancelamento pode depender de uma acao projetiva maior, de uma razao cruzada
que mistura `0,1,x,y,z`, ou de uma identidade de soma dupla que so aparece apos
somar varias orbitas `S_3`.

## Conclusao

Nao insistir na estrategia "fibra `(u,v)` + orbita `S_3`". O proximo teste deve
agrupar por invariantes anharmonicos/razao cruzada ou tentar uma troca de ordem
da soma em `x` antes de procurar Legendre univariado.

