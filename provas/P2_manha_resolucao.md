# MAT0231 — Álgebra II — Prova 2 (resolução)

> A prova pede para **escolher 3 das 5 questões**. Resolvo as 5 aqui, para cobertura completa — na hora da prova, escolha as 3 que você dominar com mais segurança.
>
> Essas questões coincidem, quase palavra por palavra, com exercícios já resolvidos em `material_estudo/` e `exercicios/`. Aqui a resolução é reescrita em formato de prova (direta, sem os desvios pedagógicos das notas de estudo) — para a versão "com todos os porquês detalhados", ver os links indicados em cada questão.

---

## Questão 1

> Prove que $\mathbb{Q}[\sqrt3,i]=\mathbb{Q}[\sqrt3+i]$. Calcule $[\mathbb{Q}[\sqrt3+i]:\mathbb{Q}]$.

*(Ver discussão completa em `exercicios/6.1_Q_raiz3_i.md`.)*

**Solução.** Seja $\alpha:=\sqrt3+i$.

Como $\alpha\in\mathbb{Q}[\sqrt3,i]$ (é soma de dois elementos desse corpo), $\mathbb{Q}[\alpha]\subseteq\mathbb{Q}[\sqrt3,i]$.

Para a inclusão reversa, calculamos potências de $\alpha$:
$$\alpha^2=(\sqrt3+i)^2=3+2\sqrt3\,i-1=2+2\sqrt3\,i,$$
$$\alpha^3=\alpha\cdot\alpha^2=(\sqrt3+i)(2+2\sqrt3\,i)=2\sqrt3+6i+2i-2\sqrt3=8i.$$

Logo $i=\alpha^3/8\in\mathbb{Q}[\alpha]$, e $\sqrt3=\alpha-i=\alpha-\alpha^3/8\in\mathbb{Q}[\alpha]$. Portanto $\mathbb{Q}[\sqrt3,i]\subseteq\mathbb{Q}[\alpha]$, e concluímos
$$\mathbb{Q}[\sqrt3,i]=\mathbb{Q}[\sqrt3+i]. \qquad\blacksquare$$

**Grau.** $[\mathbb{Q}[\sqrt3]:\mathbb{Q}]=2$ ($X^2-3$ irredutível por Eisenstein, $p=3$). Como $\mathbb{Q}[\sqrt3]\subseteq\mathbb{R}$ e $i\notin\mathbb{R}$, o polinômio $X^2+1$ não tem raiz em $\mathbb{Q}[\sqrt3]$; sendo grau 2, é irredutível sobre $\mathbb{Q}[\sqrt3]$. Logo $[\mathbb{Q}[\sqrt3,i]:\mathbb{Q}[\sqrt3]]=2$, e pela Torre:
$$[\mathbb{Q}[\sqrt3+i]:\mathbb{Q}] = [\mathbb{Q}[\sqrt3,i]:\mathbb{Q}] = 2\cdot2=4.$$

---

## Questão 2

> Encontre o polinômio mínimo sobre $\mathbb{Q}$ do elemento $\sqrt{3-\sqrt6}$.

*(Ver método geral em `notas_complementares/Como_achar_o_polinomio_minimo.md`.)*

**Solução.** Seja $x=\sqrt{3-\sqrt6}$. Então
$$x^2=3-\sqrt6 \ \Longrightarrow\ x^2-3=-\sqrt6 \ \Longrightarrow\ (x^2-3)^2=6 \ \Longrightarrow\ x^4-6x^2+3=0.$$

**Irredutibilidade de $X^4-6X^2+3$ sobre $\mathbb{Q}$:**
- *Raiz racional:* candidatos $\pm1,\pm3$ (divisores de 3); nenhum anula o polinômio.
- *Fatoração em quadráticas* $(X^2+aX+b)(X^2-aX+c)$: exige $a(c-b)=0$, $b+c-a^2=-6$, $bc=3$.
  - Se $a=0$: $b+c=-6$, $bc=3$ $\Rightarrow$ $b,c$ raízes de $t^2+6t+3=0$, discriminante $24$ (não é quadrado perfeito) $\Rightarrow$ $b,c\notin\mathbb{Q}$.
  - Se $c=b$: $b^2=3\Rightarrow b\notin\mathbb{Q}$.

Nenhum caso dá coeficientes racionais — não fatora. Logo $X^4-6X^2+3$ é irredutível, e
$$\mathrm{Irr}(x,\mathbb{Q}) = X^4-6X^2+3. \qquad\blacksquare$$

---

## Questão 3

> Considere o subcorpo $\mathbb{Q}(u)\subseteq\mathbb{C}$, em que $u^3-u^2+u+2=0$. Expresse $(u^2+u+1)(u^2-u)$ e $(u-1)^{-1}$ na forma $au^2+bu+c$, com $a,b,c\in\mathbb{Q}$.

*(Ver discussão completa em `material_estudo/06_Extensao_Finita_de_Corpos.md`, exercício 6.3.)*

**Solução.** Seja $p(X)=X^3-X^2+X+2$. Testando $\pm1,\pm2$ (candidatos a raiz racional): $p(1)=3$, $p(-1)=-1$, $p(2)=8$, $p(-2)=-12$ — nenhum anula. Sendo cúbico, isso implica $p$ **irredutível** sobre $\mathbb{Q}$; logo $p$ é o polinômio mínimo de $u$, com
$$u^3 = u^2-u-2. \tag{$\ast$}$$

**Cálculo de $(u^2+u+1)(u^2-u)$:**
$$(u^2+u+1)(u^2-u) = u^4-u^3+u^3-u^2+u^2-u = u^4-u.$$
Usando $(\ast)$: $u^4=u\cdot u^3=u(u^2-u-2)=u^3-u^2-2u\overset{(\ast)}{=}(u^2-u-2)-u^2-2u=-3u-2$. Logo
$$(u^2+u+1)(u^2-u) = (-3u-2)-u = -4u-2 = 0\cdot u^2-4u-2.$$

**Cálculo de $(u-1)^{-1}$:** dividindo $p(X)$ por $(X-1)$:
$$p(X)=(X-1)(X^2+1)+3.$$
Substituindo $X=u$ e usando $p(u)=0$: $(u-1)(u^2+1)=-3$, logo
$$(u-1)^{-1} = -\frac{u^2+1}{3} = -\frac13u^2+0\cdot u-\frac13. \qquad\blacksquare$$

---

## Questão 4

> Enuncie a definição de: (a) Extensão de corpos; (b) elemento algébrico sobre um corpo; (c) extensão de corpos algébrica.

**(a) Extensão de corpos.** Se $F\subseteq E$ são corpos, com as mesmas operações, dizemos que $E/F$ é uma **extensão de corpos**.

**(b) Elemento algébrico sobre um corpo.** Dada uma extensão $E/F$ e $u\in E$, dizemos que $u$ é **algébrico sobre $F$** se existe um polinômio não-nulo $f(X)\in F[X]$ tal que $f(u)=0$.

**(c) Extensão de corpos algébrica.** Uma extensão $E/F$ é **algébrica** se todo elemento de $E$ é algébrico sobre $F$.

---

## Questão 5

> Seja $\mathbb{E}/\mathbb{F}$ uma extensão algébrica de corpos, e assuma que todo polinômio $f(X)\in\mathbb{F}[X]$ se fatora completamente em polinômios de grau 1 em $\mathbb{E}[X]$. Prove que $\mathbb{E}$ é algebricamente fechado.

*(Ver discussão completa em `material_estudo/08_Corpo_Algebricamente_Fechado.md`, exercício 8.2.)*

**Solução.** Seja $g(X)\in\mathbb{E}[X]$ não-constante; mostramos que $g$ tem raiz em $\mathbb{E}$.

Seja $\alpha$ uma raiz de $g$ em alguma extensão de $\mathbb{E}$. Seja $K=\mathbb{F}(\text{coeficientes de }g)\subseteq\mathbb{E}$. Como $\mathbb{E}/\mathbb{F}$ é algébrica, os coeficientes de $g$ são algébricos sobre $\mathbb{F}$, e sendo finitos em número, $[K:\mathbb{F}]<\infty$.

Como $\alpha$ é raiz de $g\in K[X]$, $\alpha$ é algébrico sobre $K$, logo $[K(\alpha):K]<\infty$. Pela Torre,
$$[K(\alpha):\mathbb{F}] = [K(\alpha):K]\cdot[K:\mathbb{F}] < \infty,$$
logo $\alpha$ é algébrico sobre $\mathbb{F}$.

Seja $p(X)=\mathrm{Irr}(\alpha,\mathbb{F})\in\mathbb{F}[X]$. Por hipótese, $p$ se fatora completamente em fatores lineares em $\mathbb{E}[X]$:
$$p(X) = c\prod_{i=1}^k(X-\beta_i), \qquad \beta_i\in\mathbb{E}.$$
Como $p(\alpha)=0$, e o anel de polinômios sobre um corpo é domínio de fatoração única, $\alpha$ deve coincidir com algum $\beta_i$. Logo $\alpha=\beta_i\in\mathbb{E}$.

Ou seja, toda raiz de todo polinômio não-constante de $\mathbb{E}[X]$ está em $\mathbb{E}$ — $\mathbb{E}$ é algebricamente fechado. $\blacksquare$

---

## Nota sobre "escolher 3 das 5"

Se você tiver que escolher na hora da prova, uma estratégia razoável:
- **Questões 1 e 3** são as mais "mecânicas" (contas diretas, sem precisar lembrar prova abstrata) — boas apostas se você está com pouco tempo.
- **Questão 4** é pura definição — rápida, desde que você tenha decorado os enunciados exatos.
- **Questões 2 e 5** exigem mais raciocínio (teste de irredutibilidade em 2; argumento de torre + fatoração em 5) — reserve mais tempo se escolher alguma delas.
