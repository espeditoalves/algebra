# $F[u]$ vs. $F(u)$ — qual a diferença?

> Nota complementar a `material_estudo/06_Extensao_Finita_de_Corpos.md`. Pré-requisito: `F_espaco_vetorial_exemplo.md` e `Como_saber_o_grau.md`.

---

## A ideia em uma frase

$F[u]$ e $F(u)$ são **os menores conjuntos contendo $F$ e $u$** — mas um exige menos estrutura que o outro:

- $F[u]$ = menor **anel** contendo $F$ e $u$. Você só pode somar, subtrair e multiplicar.
- $F(u)$ = menor **corpo** contendo $F$ e $u$. Além disso, você pode **dividir**.

Como todo corpo já é um anel, e $F(u)$ tem que conter tudo que $F[u]$ contém, vale sempre:
$$F[u] \subseteq F(u).$$

A pergunta interessante é: **quando essa inclusão é uma igualdade, e quando é estrita?**

---

## Definindo cada um com mais precisão

**$F[u]$** = conjunto de todas as expressões polinomiais em $u$ com coeficientes em $F$:
$$F[u] = \{\, a_0+a_1u+a_2u^2+\cdots+a_nu^n \ :\ n\ge0,\ a_i\in F \,\}.$$
É a imagem do "homomorfismo de avaliação" $F[X]\to E$, $X\mapsto u$ (você pega um polinômio abstrato e substitui $X$ por $u$).

**$F(u)$** = conjunto de todas as **frações** de expressões polinomiais em $u$:
$$F(u) = \left\{\, \frac{f(u)}{g(u)} \ :\ f,g\in F[X],\ g(u)\neq 0 \,\right\}.$$
É o menor corpo que contém $F[u]$ — você pega $F[u]$ e joga dentro os inversos que faltarem para virar corpo.

---

## Caso 1: $u$ é algébrico sobre $F$ → $F[u] = F(u)$

Esse é o caso que aparece em quase todo exercício da lista (raízes de polinômios, radicais, etc.). Quando $u$ é algébrico, **os dois coincidem**. A ideia (já vista de relance no exercício 7.4 do arquivo `07`) é: dado qualquer $r\in F[u]$ não-nulo, dá pra construir $r^{-1}$ **dentro** de $F[u]$ — ou seja, o inverso não precisa vir de fora, ele já mora lá.

### Por que isso é sempre verdade — a prova geral

Seja $u$ algébrico sobre $F$, com polinômio mínimo
$$p(X) = X^n+a_{n-1}X^{n-1}+\cdots+a_1X+a_0 \in F[X],$$
que é **irredutível** sobre $F$ (propriedade-chave do polinômio mínimo).

Tome $r\in F[u]$ não-nulo. Por definição de $F[u]$, existe $f(X)\in F[X]$ com $r=f(u)$.

**Passo 1 — $f$ e $p$ são "coprimos".** Como $p$ é irredutível, seus únicos divisores (a menos de constante) são $1$ e o próprio $p$. Se $p$ dividisse $f$, teríamos $f(u)=0$ (pois $p(u)=0$), contradizendo $r=f(u)\neq0$. Logo $p\nmid f$, e portanto
$$\gcd(f,p) = 1 \quad \text{em } F[X].$$

**Passo 2 — identidade de Bézout.** Como $F[X]$ admite algoritmo de Euclides (é domínio euclidiano), $\gcd(f,p)=1$ garante a existência de polinômios $s(X),t(X)\in F[X]$ tais que
$$s(X)f(X) + t(X)p(X) = 1.$$
(Isso vem exatamente do algoritmo de Euclides estendido — a mesma ferramenta usada para achar $\gcd$ de inteiros, aplicada a polinômios.)

**Passo 3 — avaliar em $u$.** Substituindo $X=u$ e usando $p(u)=0$:
$$s(u)\,f(u) + t(u)\cdot 0 = 1 \quad\Longrightarrow\quad s(u)\cdot r = 1.$$

Logo $r^{-1}=s(u)$ — e $s(u)$ é, por construção, uma expressão **polinomial em $u$ com coeficientes em $F$**, ou seja, $r^{-1}\in F[u]$.

Como todo $r\in F[u]$ não-nulo tem inverso em $F[u]$, e $F[u]$ já é anel comutativo, concluímos que $F[u]$ **é corpo** — e sendo o menor corpo contendo $F$ e $u$ (pois nenhum corpo pode ser menor que $F(u)$), $F[u]=F(u)$. $\blacksquare$

*(Esse é exatamente o argumento do exercício 7.4, especializado para $R=F[u]$.)*

### Exemplo concreto: $u=\sqrt[3]2$, $F=\mathbb{Q}$

Sabemos (arquivo `06`, exercício 6.3, e `Como_saber_o_grau.md`) que $u^3=2$ e que a base é $\{1,u,u^2\}$.

Peguemos um elemento qualquer de $F[u]$, por exemplo $r = 1+u$. Ele está claramente em $F[u]$. Será que $r^{-1}=\frac{1}{1+u}$ também está em $F[u]$ (e não só em $F(u)$)?

Divida $p(X)=X^3-2$ por $(X+1)$:
$$X^3-2 = (X+1)(X^2-X+1) - 3.$$
Substituindo $X=u$ e usando $p(u)=0$:
$$(u+1)(u^2-u+1) = 3 \quad\Longrightarrow\quad (u+1)\cdot\frac{u^2-u+1}{3} = 1.$$
Logo
$$\frac{1}{1+u} = \frac{1}{3}u^2-\frac13u+\frac13,$$
que é uma expressão **polinomial** em $u$ com coeficientes racionais — ou seja, **já está em $F[u]$**! Não precisamos de fração nenhuma envolvendo $u$ no denominador.

Isso não foi sorte: **todo** elemento não-nulo de $F[u]$ tem inverso dentro de $F[u]$, exatamente pelo mesmo truque (divisão euclidiana pelo polinômio mínimo) — é o que a prova geral do exercício 7.4 garante. Por isso
$$\mathbb{Q}[\sqrt[3]2] = \mathbb{Q}(\sqrt[3]2).$$

---

## Caso 2: $u$ é transcendente sobre $F$ → $F[u] \subsetneq F(u)$ (estrita!)

Se **não existe** nenhum polinômio não-nulo em $F[X]$ que anule $u$ (isto é, $u$ é transcendente), o truque acima não tem "para onde ir": não existe polinômio mínimo, então não há divisão euclidiana para explorar. Nesse caso $F[u]$ é genuinamente menor que $F(u)$.

### Exemplo concreto: $u=\pi$, $F=\mathbb{Q}$

$\pi$ não satisfaz nenhuma equação polinomial com coeficientes racionais (é transcendente — resultado famoso de Lindemann, 1882). Então:

- $\mathbb{Q}[\pi] = \{a_0+a_1\pi+a_2\pi^2+\cdots+a_n\pi^n : a_i\in\mathbb{Q}\}$ — só **polinômios** em $\pi$. Esse conjunto é isomorfo ao próprio anel de polinômios $\mathbb{Q}[X]$ (nenhuma relação colapsa nada, diferente do caso algébrico).
- $\mathbb{Q}(\pi) = \left\{\dfrac{f(\pi)}{g(\pi)} : f,g\in\mathbb{Q}[X],\ g(\pi)\neq0\right\}$ — **razões** de polinômios em $\pi$ (funções racionais avaliadas em $\pi$).

Agora repare: $\dfrac{1}{\pi} \in \mathbb{Q}(\pi)$ claramente (é um quociente válido). Mas $\dfrac1\pi \notin \mathbb{Q}[\pi]$: se existisse $a_0+a_1\pi+\cdots+a_n\pi^n = \dfrac1\pi$ com $a_i\in\mathbb{Q}$, multiplicando por $\pi$ teríamos
$$a_0\pi+a_1\pi^2+\cdots+a_n\pi^{n+1} - 1 = 0,$$
uma relação polinomial não-trivial satisfeita por $\pi$ — **contradizendo** o fato de $\pi$ ser transcendente (não satisfazer relação polinomial nenhuma). Logo $1/\pi$ genuinamente não está em $\mathbb{Q}[\pi]$, e
$$\mathbb{Q}[\pi] \subsetneq \mathbb{Q}(\pi).$$

---

## Resumindo com uma tabela

| | $u$ algébrico sobre $F$ (ex: $\sqrt[3]2$) | $u$ transcendente sobre $F$ (ex: $\pi$) |
|---|---|---|
| $F[u]$ | $\{a_0+a_1u+\cdots+a_{n-1}u^{n-1}\}$, dimensão finita $n=\deg(\mathrm{Irr}(u,F))$ | polinômios em $u$, isomorfo a $F[X]$, dimensão infinita |
| $F(u)$ | igual a $F[u]$ | frações de polinômios em $u$, estritamente maior que $F[u]$ |
| $F[u]$ vs $F(u)$ | **iguais** | **$F[u]\subsetneq F(u)$** |
| Por quê? | polinômio mínimo permite construir o inverso *dentro* de $F[u]$ (divisão euclidiana) | não há polinômio mínimo — nada força o inverso a "caber" nas potências de $u$ |

**Regra prática para lembrar:** sempre que você vir $u$ satisfazendo alguma equação polinomial (raiz de algo, radical, etc. — praticamente todos os exercícios da lista), pode usar $F[u]$ e $F(u)$ como sinônimos. A distinção só importa de verdade quando $u$ é transcendente, o que é raro aparecer nos exercícios desta lista (mas é bom saber o porquê).
