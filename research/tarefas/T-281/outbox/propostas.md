---
id: PROP-T-281
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-31
atualizado_em: 2026-10-31
decidido_por: critico-T281-s1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: [SUPERADA na reentrega: o 7o teste de revisao-critica-indice.test.js agora prende a janela racy; mantida so como registro] a janela racy do indice de pareceres nao tinha teste que a prendesse
- decidido_por: critico-T281-s1
- tipo: defeito
- classe: nao-classificada
- porque: em T-281 a variante E (indice sem a janela de 2500 ms) passa 6 de 6 no teste novo (`outbox/tabelas/teste_contra_variantes.txt`), porque a assinatura inclui `ctime` e nao consegui forcar colisao de tick no NTFS. A defesa fica no codigo sem ancora; quem remover a janela nao quebra nada. Ganho de resolver: um teste com `mtime` e `ctime` controlados (sistema de arquivos com relogio de 2 s, ou injecao do relogio), ou a decisao registrada de que a janela e redundante e sai do codigo.

### oportunidade: o indice so ajuda processo que chama pareceresEm mais de uma vez
- decidido_por: critico-T281-s1
- tipo: pesquisa
- classe: nao-classificada
- porque: `tarefas.js transition` (linhas 1463-1464) e as CLIs de um tiro chamam uma vez por processo e pagam a varredura inteira (medida: ~558 ms por chamada isolada na versao antiga, `outbox/tabelas/medida_t281.json`); o indice nao mexe nisso. Se a latencia de `transition` importa, e outro desenho (cache em disco, ou restringir a varredura a `research/revisoes/`, que T-281 nao fez por E6). Nao medido aqui: quanto da latencia total de `transition` e `pareceresEm`.

### oportunidade: cache frio de leitura multiplica o custo da varredura por duas ordens de grandeza
- decidido_por: critico-T281-s1
- tipo: registro
- classe: nao-classificada
- porque: a primeira chamada isolada da versao antiga sobre o snapshot recem-extraido levou 134525 ms; a segunda, 649 ms (uma amostra cada; fora do protocolo da tarefa). Medicoes de tempo sobre `research/` logo apos extrair snapshot ou fazer checkout medem o SO, nao a ferramenta; vale uma nota no protocolo de benchmark (agente-cientifico.md §5) pedindo aquecimento descartavel.

## Decisão de critico-T281-s1 em 2026-10-31

- **encaminhada** 1 (a janela racy do indice de pareceres nao tem teste que a prenda): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (o indice so ajuda processo que chama pareceresEm mais de uma vez): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'
- **recusada** 3 (cache frio de leitura multiplica o custo da varredura por duas ordens de grandeza): nao selecionada pelo revisor
