# O que significa "Grau de uma extensão" — exemplo prático

> Nota complementar ao arquivo `material_estudo/06_Extensao_Finita_de_Corpos.md`, referente à definição:
> $$[E:F] := \dim_F E, \qquad \text{a extensão é finita se } [E:F]<\infty.$$
> Pré-requisito: ver `F_espaco_vetorial_exemplo.md` — aqui usamos exatamente a ideia de "$E$ como $F$-espaço vetorial, com base e dimensão".

---

## A ideia em uma frase

$[E:F]$ é **o tamanho da base** que você precisa para descrever qualquer elemento de $E$ usando apenas coeficientes de $F$. Não é "quantos elementos $E$ tem" (ambos $E$ e $F$ costumam ser infinitos) — é **quantas coordenadas** você gasta.

---

## Exemplo 1 (grau 2): $E=\mathbb{Q}(\sqrt2)$, $F=\mathbb{Q}$

Já vimos que todo elemento de $E$ se escreve de forma única como $a+b\sqrt2$, $a,b\in\mathbb{Q}$. Base $\{1,\sqrt2\}$: **2 vetores**. Logo
$$[\mathbb{Q}(\sqrt2):\mathbb{Q}] = 2.$$

Compare com um vetor do $\mathbb{R}^2$ de verdade: $(a,b) = a\cdot(1,0)+b\cdot(0,1)$. É a mesma contagem — só que aqui os "eixos" são $1$ e $\sqrt2$, e os "pontos" são números reais como $3+2\sqrt2$.

## Exemplo 2 (grau 3): $E=\mathbb{Q}(\sqrt[3]2)$, $F=\mathbb{Q}$

Base $\{1,\sqrt[3]2,\sqrt[3]4\}$: **3 vetores**. Todo elemento é $a+b\sqrt[3]2+c\sqrt[3]4$, $a,b,c\in\mathbb{Q}$, de forma única.
$$[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}] = 3.$$

Repare: $\sqrt[3]8 = 2$ já está em $\mathbb{Q}$, não precisa de "eixo" novo — é por isso que a base para no expoente $2$ (grau do polinômio mínimo $X^3-2$ é $3$, e a base vai de $u^0$ até $u^{3-1}=u^2$).

## Exemplo 3 (grau 1, o caso trivial): $E=F$

Se $E=F$, todo elemento de $E$ é só "$a\cdot 1$" com $a\in F$. Base $\{1\}$, um único vetor.
$$[F:F] = 1.$$
Isso serve de "sanity check": grau $1$ significa que a extensão não acrescentou nada de novo.

## Exemplo 4 (extensão infinita): $E=\mathbb{R}$, $F=\mathbb{Q}$

Aqui a história muda. **Não existe** um conjunto finito $\{v_1,\dots,v_n\}\subseteq\mathbb{R}$ tal que todo real se escreva como combinação $\mathbb{Q}$-linear desses $v_i$'s. Intuitivamente: com finitos $v_i$'s você só consegue produzir uma quantidade **enumerável** de combinações (finitas somas de racionais vezes $v_i$), mas $\mathbb{R}$ é **não-enumerável**. Logo não há base finita, e
$$[\mathbb{R}:\mathbb{Q}] = \infty.$$
$\mathbb{R}/\mathbb{Q}$ é uma **extensão infinita** (na verdade nem é algébrica — é bem mais "selvagem" que isso, mas o ponto aqui é só ilustrar o que "grau infinito" quer dizer).

## Exemplo 5 (infinita, mas algébrica): $F=\mathbb{Q}(\sqrt2,\sqrt3,\sqrt5,\sqrt7,\dots)$

Este é o exercício **7.6** do arquivo `07_Extensao_Algebrica.md` — vale a pena revisitar agora com essa lente. Cada corpo intermediário
$$\mathbb{Q} \subsetneq \mathbb{Q}(\sqrt2) \subsetneq \mathbb{Q}(\sqrt2,\sqrt3) \subsetneq \mathbb{Q}(\sqrt2,\sqrt3,\sqrt5) \subsetneq \cdots$$
tem grau finito sobre $\mathbb{Q}$ ($2, 4, 8, 16,\dots$, dobrando a cada primo novo), mas a cadeia nunca para. Então $F$ (a união de tudo isso) tem grau **infinito** sobre $\mathbb{Q}$ — mesmo cada elemento individual de $F$ sendo algébrico (raiz de algum polinômio racional). É o contraexemplo clássico de "algébrica $\neq$ finita".

---

## Por que "finita" é a hipótese que você quer ter

Quando $[E:F]<\infty$, você ganha ferramentas poderosas que **não existem** em geral:

1. **Todo elemento de $E$ é algébrico sobre $F$.** Se $[E:F]=n$, os $n+1$ elementos $1,u,u^2,\dots,u^n$ não podem ser linearmente independentes (a dimensão é só $n$), então existe uma combinação racional não-trivial que dá zero — ou seja, um polinômio não-nulo de grau $\le n$ que anula $u$. Isso **falha** quando o grau é infinito (é exatamente por isso que $\mathbb{R}/\mathbb{Q}$ tem elementos transcendentes, como $\pi$ e $e$).
2. **Teorema da torre vira aritmética de inteiros:** $[K:F]=[K:E][E:F]$ — números finitos que se multiplicam, permitindo calcular graus grandes a partir de graus pequenos (é a técnica usada o tempo todo nos exercícios 7.9–7.11).

---

## Resumindo com números

| Extensão $E/F$ | Base | $[E:F]$ | Finita? |
|---|---|---|---|
| $\mathbb{Q}(\sqrt2)/\mathbb{Q}$ | $\{1,\sqrt2\}$ | $2$ | sim |
| $\mathbb{Q}(\sqrt[3]2)/\mathbb{Q}$ | $\{1,\sqrt[3]2,\sqrt[3]4\}$ | $3$ | sim |
| $\mathbb{C}/\mathbb{R}$ | $\{1,i\}$ | $2$ | sim |
| $F/F$ | $\{1\}$ | $1$ | sim |
| $\mathbb{R}/\mathbb{Q}$ | não existe base finita | $\infty$ | não |
| $\mathbb{Q}(\sqrt2,\sqrt3,\sqrt5,\dots)/\mathbb{Q}$ | não existe base finita | $\infty$ | não (mas é algébrica!) |
