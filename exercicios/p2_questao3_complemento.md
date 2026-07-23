# Complemento — Questão 3: quantos corpos estão em jogo?

> Nota complementar a `provas_resolvidas/p2_minha_resolucao.md` (Questão 3). Ver também `exercicios/6.1_Q_raiz3_i.md`, que discute exatamente o mesmo fenômeno com $\sqrt3+i$ no lugar de $\sqrt2+\sqrt3$.

---

## A pergunta: "$\mathbb{Q}[\sqrt2,\sqrt3]=\mathbb{Q}[\sqrt2+\sqrt3]$" — isso são 2 corpos?

**Sim — antes de provar qualquer coisa, são duas construções separadas**, cada uma gerando, em princípio, seu próprio corpo:

1. $\mathbb{Q}[\sqrt2,\sqrt3]$ — o corpo gerado adjuntando **dois** números a $\mathbb{Q}$: $\sqrt2$ e $\sqrt3$, simultaneamente.
2. $\mathbb{Q}[\sqrt2+\sqrt3]$ — o corpo gerado adjuntando **um único** número a $\mathbb{Q}$: a soma $\beta=\sqrt2+\sqrt3$.

Essas duas "receitas" de construção são genuinamente diferentes, e **não é óbvio de cara** que os resultados coincidam. O exercício inteiro consiste em provar que sim — que, apesar de partirem de "quantidades de informação" diferentes (dois geradores vs. um gerador), os dois processos produzem **exatamente o mesmo conjunto** de números.

Pense assim: antes da prova, você tem dois **candidatos** a corpo, que poderiam a princípio ser diferentes (um poderia ser maior que o outro, por exemplo). A prova é o que resolve essa dúvida, mostrando que os candidatos colapsam num único corpo.

---

## Olhando cada corpo de perto, com uma base concreta

### $\mathbb{Q}[\sqrt2,\sqrt3]$: gerado por dois números

Como $\sqrt2$ e $\sqrt3$ são algébricos, $\mathbb{Q}[\sqrt2,\sqrt3]=\mathbb{Q}(\sqrt2,\sqrt3)$ (anel = corpo, ver `notas_complementares/Fu_anel_vs_corpo.md`). Concretamente, todo elemento desse corpo se escreve como
$$a + b\sqrt2 + c\sqrt3 + d\sqrt6, \qquad a,b,c,d\in\mathbb{Q}.$$
(O $\sqrt6$ aparece porque $\sqrt2\cdot\sqrt3=\sqrt6$ — ao multiplicar dois elementos do corpo, você é obrigado a incluir esse produto também.) A base é $\{1,\sqrt2,\sqrt3,\sqrt6\}$, e a dimensão é $4$ — bate com o grau $[\mathbb{Q}[\sqrt2,\sqrt3]:\mathbb{Q}]=4$ calculado na solução.

### $\mathbb{Q}[\sqrt2+\sqrt3]$: gerado por um único número

Aqui, $\beta=\sqrt2+\sqrt3$ tem grau $4$ sobre $\mathbb{Q}$ (o polinômio mínimo é $X^4-10X^2+1$, calculado na "Conferência" da solução). Então, pela regra geral de `Como_saber_o_grau.md`, todo elemento desse corpo se escreve como
$$a_0 + a_1\beta + a_2\beta^2 + a_3\beta^3, \qquad a_0,a_1,a_2,a_3\in\mathbb{Q}.$$
A base é $\{1,\beta,\beta^2,\beta^3\}$, também dimensão $4$.

---

## Por que "mesma dimensão" ainda não prova "mesmo corpo"

Aqui mora o ponto sutil que vale destacar: os dois corpos têm a **mesma dimensão** ($4$) sobre $\mathbb{Q}$ — mas isso, sozinho, **não implica** que são o mesmo conjunto de números! Poderiam, em princípio, ser dois subconjuntos diferentes de $\mathbb{R}$, cada um com dimensão $4$ sobre $\mathbb{Q}$, sem terem nenhuma relação um com o outro (imagine, por exemplo, $\mathbb{Q}[\sqrt2,\sqrt3]$ vs. $\mathbb{Q}[\sqrt5,\sqrt7]$ — ambos dimensão 4, mas claramente conjuntos diferentes).

**O que realmente prova a igualdade** não é a contagem de dimensão — é mostrar, explicitamente, que os **geradores de um** conseguem ser escritos em função dos **geradores do outro**:
- $\beta=\sqrt2+\sqrt3$ é trivialmente uma combinação de $\sqrt2$ e $\sqrt3$ $\Rightarrow$ $\mathbb{Q}[\beta]\subseteq\mathbb{Q}[\sqrt2,\sqrt3]$.
- $\sqrt2=\dfrac{\beta^3-9\beta}{2}$ e $\sqrt3=\dfrac{11\beta-\beta^3}{2}$ (calculado na solução) $\Rightarrow$ $\sqrt2,\sqrt3\in\mathbb{Q}[\beta]$, logo $\mathbb{Q}[\sqrt2,\sqrt3]\subseteq\mathbb{Q}[\beta]$.

Só com as **duas inclusões** provadas — não com a dimensão batendo — é que se conclui a igualdade de conjuntos. A dimensão bater é, na melhor das hipóteses, uma **conferência a posteriori** de que a resposta é plausível; nunca é, sozinha, a prova.

---

## O nome desse fenômeno

O fato de um corpo gerado por vários elementos poder sempre ser "resumido" num único gerador é conhecido como fenômeno do **elemento primitivo** (para extensões finitas separáveis, o que é sempre o caso em característica $0$, como aqui). $\beta=\sqrt2+\sqrt3$ é um **elemento primitivo** de $\mathbb{Q}[\sqrt2,\sqrt3]$ sobre $\mathbb{Q}$. O mesmo fenômeno aparece em `exercicios/6.1_Q_raiz3_i.md`, com $\alpha=\sqrt3+i$ sendo elemento primitivo de $\mathbb{Q}[\sqrt3,i]$.

---

## $\mathbb{Q}[\sqrt2,\sqrt3]$ gera um anel ou um corpo?

Mesma lógica do exercício 6.1 (`exercicios/6.1_Q_raiz3_i.md`): **por definição, gera um anel; mas na prática, aqui, também é um corpo — e são o mesmo conjunto.**

**Por que a notação $\mathbb{Q}[\,\cdot\,]$ é "anel" por padrão.** Colchetes ($\mathbb{Q}[\sqrt2,\sqrt3]$) tecnicamente denotam o **anel** gerado: só soma, subtração e multiplicação — sem garantia de divisão. Se você quisesse garantir um corpo por definição, usaria parênteses: $\mathbb{Q}(\sqrt2,\sqrt3)$.

**Por que, aqui, não faz diferença.** Como vimos em `notas_complementares/Fu_anel_vs_corpo.md`: **sempre que $u$ é algébrico sobre $F$, vale $F[u]=F(u)$** — o anel gerado já é automaticamente um corpo, porque o inverso de qualquer elemento não-nulo pode ser construído *dentro* do próprio anel (via o polinômio mínimo + algoritmo de Euclides).

$\sqrt2$ e $\sqrt3$ são ambos algébricos sobre $\mathbb{Q}$ ($\sqrt2$ raiz de $X^2-2$, $\sqrt3$ raiz de $X^2-3$). Logo:
$$\mathbb{Q}[\sqrt2,\sqrt3] = \mathbb{Q}(\sqrt2,\sqrt3)$$
— o anel gerado **é** o corpo gerado, o mesmo conjunto exato. Por isso, na prova da Questão 3, não precisamos nos preocupar em "qual dos dois" estamos construindo — os colchetes já entregam um corpo de graça.

**Conferindo concretamente.** Se fosse só anel (sem garantia de inverso), você teria só combinações do tipo $a+b\sqrt2+c\sqrt3+d\sqrt6$ com $a,b,c,d\in\mathbb{Z}$ ou $\mathbb{Q}$, sem certeza de conseguir dividir. Mas como é corpo, por exemplo $(1+\sqrt2)^{-1}$ também está garantidamente lá dentro, escrito nessa mesma forma — exatamente como fizemos com $(u-1)^{-1}$ no exercício 6.3, usando o polinômio mínimo pra "destrinchar" o inverso.

---

## Resumindo

- Antes da prova: **dois candidatos a corpo**, construídos por receitas diferentes (2 geradores vs. 1 gerador).
- A prova mostra as **duas inclusões** — cada gerador de um lado é expressável em função dos geradores do outro lado.
- Só assim se conclui que são, de fato, **o mesmo corpo único**, apesar das duas descrições diferentes.
- A coincidência de dimensão ($4=4$) é um bom sinal e uma boa conferência, mas **não substitui** a prova das duas inclusões.
