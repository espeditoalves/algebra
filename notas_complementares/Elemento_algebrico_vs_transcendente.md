# O que significa "$u$ é algébrico sobre $F$"?

> Nota complementar. Essa definição já aparece em `material_estudo/07_Extensao_Algebrica.md` (exercício 7.1), mas merece um arquivo próprio porque é a base de tudo o mais: o polinômio mínimo, o grau de $F(u)$, e a igualdade $F[u]=F(u)$ (ver `Como_saber_o_grau.md` e `Fu_anel_vs_corpo.md`) só existem **porque** $u$ é algébrico.

---

## Definição, em português simples

$u$ é **algébrico sobre $F$** se $u$ satisfaz alguma **equação polinomial** com coeficientes em $F$ — ou seja, existe um polinômio $f(X)\in F[X]$, **não-nulo**, tal que
$$f(u) = 0.$$

Em palavras ainda mais soltas: **existe alguma "regra" polinomial, com números de $F$, que $u$ obedece.**

Se **não existe** nenhum polinômio assim, $u$ é chamado de **transcendente** sobre $F$.

---

## Exemplos concretos

- $u=\sqrt[3]2$ é algébrico sobre $\mathbb{Q}$, porque satisfaz $u^3-2=0$ — existe o polinômio $f(X)=X^3-2\in\mathbb{Q}[X]$ com $f(u)=0$.
- $u=\sqrt2+i$ é algébrico sobre $\mathbb{Q}$, porque satisfaz $u^4-2u^2+9=0$ (arquivo `07`, exercício 7.2c).
- $u=\sqrt d$ (raiz quadrada de qualquer racional $d$) é algébrico sobre $\mathbb{Q}$: satisfaz $u^2-d=0$.
- $u=\pi$ **não** é algébrico sobre $\mathbb{Q}$ — é **transcendente**. Não existe **nenhum** polinômio com coeficientes racionais que dê zero quando você substitui $X=\pi$. (Isso é um teorema difícil, de Lindemann, 1882 — não é nada óbvio à primeira vista.)
- $u=e$ (número de Euler) também é transcendente sobre $\mathbb{Q}$ (teorema de Hermite, 1873).

---

## Um jeito de pensar nisso

Pensa assim: os números de $F$ (por exemplo $\mathbb{Q}$) são "os ingredientes permitidos". Um polinômio como $X^3-2$ é uma **receita** feita só com esses ingredientes (coeficientes $1,0,0,-2$, todos racionais). Dizer que $u$ é algébrico sobre $F$ é dizer que **existe alguma receita dessas que, quando você "testa" $u$ nela, dá zero**.

Se $u$ é transcendente (como $\pi$ ou $e$), significa que **nenhuma receita com ingredientes de $F$** consegue zerar em $u$ — $u$ é "livre demais", não obedece regra polinomial nenhuma vinda de $F$.

---

## Observações importantes

**Todo elemento de $F$ é trivialmente algébrico sobre $F$.** Se $u\in F$, basta tomar $f(X)=X-u\in F[X]$: claramente $f(u)=u-u=0$. Isso é meio óbvio, mas é bom não esquecer — "algébrico" não é uma propriedade exclusiva de números "exóticos" como raízes; qualquer racional já é algébrico sobre $\mathbb{Q}$.

**"Algébrico sobre $F$" depende de $F$!** O mesmo número pode ser algébrico sobre um corpo e transcendente sobre outro (bom, na prática isso é raro de acontecer com corpos "normais", mas o ponto conceitual é: a pergunta "$u$ é algébrico?" só faz sentido dizendo **em relação a qual corpo $F$**). Por exemplo, $\pi$ é transcendente sobre $\mathbb{Q}$, mas é (trivialmente) algébrico sobre $\mathbb{R}$ ou sobre $\mathbb{Q}(\pi)$ — porque $X-\pi$ já é um polinômio válido nesses corpos maiores.

---

## Por que essa definição é a base de tudo o resto

- Quando $u$ é algébrico, existe o **polinômio mínimo** $\mathrm{Irr}(u,F)$ — a "receita" de menor grau possível que zera em $u$, e ela é sempre irredutível. É o grau **dessa** receita que vira $[F(u):F]$ (ver `Como_saber_o_grau.md`).
- É exatamente a condição "$u$ é algébrico" que faz o algoritmo de Euclides funcionar na prova de $F[u]=F(u)$ (ver `Fu_anel_vs_corpo.md`) — sem polinômio mínimo, não há como construir o inverso de $r=f(u)$ dentro de $F[u]$. Por isso, quando $u$ é transcendente (como $\pi$), a igualdade **falha**: $\mathbb{Q}[\pi]\subsetneq\mathbb{Q}(\pi)$.
- **Extensão finita $\Rightarrow$ todo elemento é algébrico** (fato central do arquivo `07`): se $[E:F]<\infty$, as potências $1,u,u^2,\dots$ de qualquer $u\in E$ não podem ser todas linearmente independentes (o espaço é pequeno demais), o que força uma relação polinomial — ou seja, $u$ é algébrico. É esse mecanismo que conecta "grau finito" com "algébrico" nos dois sentidos que exploramos nos outros arquivos.
