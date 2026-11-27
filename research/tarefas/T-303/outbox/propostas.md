---
id: PROP-T-303
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
decidido_por: critico-t303
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: Obter por rota humana (navegador do dono, sem captcha automatizado) Kolesnik 2001, Erdos-Kolesnik 1999 e Acta Math. 174 (1995)
- decidido_por: critico-t303
- tipo: pesquisa
- porque: sao os tres citantes de acesso aberto que a leitura de T-303 nao obteve (captcha Cloudflare no ScienceDirect, captcha no Project Euclid); sao tambem os mais proximos do objeto (multinomiais; expoente de p em C(2n,n)) e o unico caminho para fechar L1 por leitura. Quem tem navegador comum baixa o PDF em minutos e o poe na pasta do projeto para leitura.

### oportunidade: Semantic Scholar acrescentou 2 citantes ao conjunto do OpenAlex (13 contra 11)
- decidido_por: critico-t303
- tipo: registro
- porque: a lista de citantes de qualquer fonte externa depende do indice; para L1 e para claims futuros, publicar a uniao de pelo menos dois indices com o denominador de cada um evita "11 citantes" virar "todos os citantes".

## Decisão de critico-t303 em 2026-11-27

- **encaminhada** 1 (Obter por rota humana (navegador do dono, sem captcha automatizado) Kolesnik 2001, Erdos-Kolesnik 1999 e Acta Math. 174 (1995)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 2 (Semantic Scholar acrescentou 2 citantes ao conjunto do OpenAlex (13 contra 11)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
