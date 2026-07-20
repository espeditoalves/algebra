# MAT0231 — Álgebra II — Material de Estudo
## 7. Extensão algébrica

> Baseado na Lista 2 (`lista_estudos/MAT0231_2026_Lista2.pdf`), seção **7**.
> Parte de uma série de 3 arquivos (veja também `06_Extensao_Finita_de_Corpos.md` e `08_Corpo_Algebricamente_Fechado.md`). Os resultados de torre de graus e $F[u]=F(u)$ usados aqui estão detalhados no arquivo da seção 6.

---

## Teoria

**Elemento algébrico.** $u \in E$ (extensão de $F$) é **algébrico sobre $F$** se existe polinômio não-nulo $f\in F[X]$ com $f(u)=0$. Caso contrário, $u$ é **transcendente** sobre $F$.

**Polinômio mínimo** $\mathrm{Irr}(u,F)$: o único polinômio mônico de menor grau em $F[X]$ que anula $u$. É sempre **irredutível** sobre $F$. Qualquer $f\in F[X]$ com $f(u)=0$ é múltiplo de $\mathrm{Irr}(u,F)$.

**Extensão algébrica.** $E/F$ é algébrica se **todo** $u\in E$ é algébrico sobre $F$.

**Fato fundamental:** toda extensão **finita** é **algébrica** (se $[E:F]=n<\infty$, então $1,u,u^2,\dots,u^n$ são $n+1$ vetores em espaço de dimensão $n$, logo linearmente dependentes sobre $F$ — isso dá um polinômio não-nulo de grau $\le n$ que anula $u$). A recíproca é **falsa** em geral (exercício 7.6 é o contraexemplo clássico: existe extensão algébrica de grau infinito).

**Multiplicatividade de graus / composição de algébricos:** se $u,v$ são algébricos sobre $F$ de graus $m,n$ com $\gcd(m,n)=1$, então $[F(u,v):F]=mn$ (exercício 7.9).

---

## Exercícios resolvidos

### 7.1 — Definições.

- **Elemento algébrico:** dada extensão $E/F$ e $u\in E$, dizemos que $u$ é algébrico sobre $F$ se existe $f\in F[X]\setminus\{0\}$ tal que $f(u)=0$.
- **Extensão algébrica:** $E/F$ é algébrica se todo elemento de $E$ é algébrico sobre $F$.

---

### 7.2 — Polinômio mínimo sobre $\mathbb{Q}$.

**(a) $x = \dfrac{\sqrt5+1}{2}$.**

$2x-1=\sqrt5 \Rightarrow (2x-1)^2=5 \Rightarrow 4x^2-4x+1=5 \Rightarrow x^2-x-1=0$.

$X^2-X-1$ tem discriminante $5$, não é quadrado perfeito em $\mathbb{Q}$, logo é irredutível.
$$\mathrm{Irr}(x,\mathbb{Q}) = X^2-X-1.$$

**(b) $x=\sqrt{3-\sqrt6}$.**

$x^2 = 3-\sqrt6 \Rightarrow x^2-3=-\sqrt6 \Rightarrow (x^2-3)^2=6 \Rightarrow x^4-6x^2+3=0$.

Irredutibilidade de $X^4-6X^2+3$ sobre $\mathbb{Q}$: sem raízes racionais ($\pm1,\pm3$ não anulam). Fatoração em quadráticas $(X^2+aX+b)(X^2-aX+c)$ exige $a(c-b)=0$, $b+c-a^2=-6$, $bc=3$.
- Se $a=0$: $b+c=-6, bc=3 \Rightarrow$ raízes de $t^2+6t+3$, discriminante $24$, $b,c\notin\mathbb{Q}$.
- Se $c=b$: $b^2=3 \Rightarrow b\notin\mathbb{Q}$.

Logo não fatora, é irredutível:
$$\mathrm{Irr}(x,\mathbb{Q}) = X^4-6X^2+3.$$

**(c) $x=\sqrt2+i$.**

$x-i=\sqrt2 \Rightarrow (x-i)^2=2 \Rightarrow x^2-2ix-1=2 \Rightarrow x^2-3=2ix \Rightarrow (x^2-3)^2=-4x^2 \Rightarrow x^4-2x^2+9=0$.

Mesma checagem de irredutibilidade (sem raiz racional; tentativa de fatoração em quadráticas leva a $a^2=8$ ou $a^2=-4$, impossíveis em $\mathbb{Q}$):
$$\mathrm{Irr}(x,\mathbb{Q}) = X^4-2X^2+9.$$

**(d) $x=\sqrt p$, $p$ primo positivo.**

$X^2-p$ é irredutível por **Eisenstein** em $p$ (coeficientes $1,0,-p$; $p\mid -p$, $p\nmid 1$, $p^2\nmid p$). Logo
$$\mathrm{Irr}(\sqrt p,\mathbb{Q}) = X^2-p.$$

---

### 7.3 — $\alpha=\sqrt3+i$. Polinômio mínimo sobre $F$, para $F=\mathbb{Q}, \mathbb{Q}[\sqrt3], \mathbb{Q}[i\sqrt3], \mathbb{Q}[i]$.

Do exercício 6.1 (arquivo da seção 6) já sabemos: $\alpha^2 = 2+2\sqrt3\,i$ e $\alpha^3=8i$.

**(a) $F=\mathbb{Q}$.** $(\alpha^2-2)=2\sqrt3 i \Rightarrow (\alpha^2-2)^2=-12 \Rightarrow \alpha^4-4\alpha^2+16=0$.
Checando irredutibilidade de $X^4-4X^2+16$ (mesmo método de 7.2): sem raiz racional; fatoração em quadráticas leva a $a^2=12$ ou impossibilidade. Irredutível.
$$\mathrm{Irr}(\alpha,\mathbb{Q}) = X^4-4X^2+16, \qquad [\mathbb{Q}[\alpha]:\mathbb{Q}]=4.$$

**(b) $F=\mathbb{Q}[\sqrt3]$.** Como $\alpha-\sqrt3=i$, $(\alpha-\sqrt3)^2=-1 \Rightarrow \alpha^2-2\sqrt3\alpha+3=-1 \Rightarrow \alpha^2-2\sqrt3\alpha+4=0$. Este polinômio tem coeficientes em $F$; e $\alpha\notin F$ (pois $F\subseteq\mathbb{R}$ e $\alpha\notin\mathbb{R}$), logo grau $2$ é mínimo possível:
$$\mathrm{Irr}(\alpha,F) = X^2-2\sqrt3\,X+4.$$

**(c) $F=\mathbb{Q}[i\sqrt3]$.** Note $2\sqrt3\,i = 2\,i\sqrt3 \in F$. Logo $\alpha^2 = 2+2i\sqrt3 \in F$ diretamente! Isto é, $\alpha$ é raiz de $X^2-(2+2i\sqrt3)\in F[X]$. Além disso $\alpha\notin F$: os elementos de $F=\{a+bi\sqrt3: a,b\in\mathbb{Q}\}$ têm parte real racional, mas $\mathrm{Re}(\alpha)=\sqrt3\notin\mathbb{Q}$. Logo grau $2$:
$$\mathrm{Irr}(\alpha,F) = X^2-(2+2i\sqrt3).$$

**(d) $F=\mathbb{Q}[i]$.** $\alpha-i=\sqrt3 \Rightarrow (\alpha-i)^2=3 \Rightarrow \alpha^2-2i\alpha-1=3 \Rightarrow \alpha^2-2i\alpha-4=0$. De novo $\alpha\notin F$ (parte real $\sqrt3\notin\mathbb{Q}$, enquanto $F$ tem parte real racional), logo grau $2$:
$$\mathrm{Irr}(\alpha,F) = X^2-2iX-4.$$

---

### 7.4 — $E/F$ algébrica, $R$ anel com $F\subseteq R\subseteq E$. Prove que $R$ é corpo.

**Solução.** $R$ já é anel comutativo com unidade (subanel de um corpo). Falta mostrar que todo $r\in R\setminus\{0\}$ é invertível **em $R$**.

Como $E/F$ é algébrica, $r$ é algébrico sobre $F$. Seja
$$p(X) = X^n+a_{n-1}X^{n-1}+\cdots+a_1X+a_0 \in F[X]$$
o polinômio mínimo de $r$ sobre $F$ (irredutível). Note $a_0\neq 0$: senão $X\mid p(X)$, e por irredutibilidade $p(X)=X$, ou seja $r=0$, contradição.

De $p(r)=0$:
$$r\big(r^{n-1}+a_{n-1}r^{n-2}+\cdots+a_1\big) = -a_0.$$
Logo
$$r^{-1} = -a_0^{-1}\big(r^{n-1}+a_{n-1}r^{n-2}+\cdots+a_1\big).$$
O lado direito está em $R$: $a_0^{-1}\in F\subseteq R$, os $a_i\in F\subseteq R$, e $R$ é fechado por produtos e somas (é anel) contendo $r$. Logo $r^{-1}\in R$.

Como todo elemento não-nulo de $R$ é invertível em $R$, $R$ é corpo. $\blacksquare$

*(Este é exatamente o argumento que justifica $F[u]=F(u)$ quando $u$ é algébrico: basta $R=F[u]$.)*

---

### 7.5 — $K/E$, $E/F$ extensões, $a\in K$ algébrico sobre $F$. Mostre que $a$ é algébrico sobre $E$ e $[E[a]:E]\le[F[a]:F]$.

**Solução.** Seja $p(X)=\mathrm{Irr}(a,F)\in F[X]$, de grau $n=[F[a]:F]$. Como $F\subseteq E$, também $p\in E[X]$, e $p(a)=0$; logo $a$ é algébrico sobre $E$ (o mesmo polinômio, agora visto em $E[X]$, testemunha isso).

Seja $q(X)=\mathrm{Irr}(a,E)\in E[X]$. Como $p(a)=0$ e $q$ é o polinômio mínimo de $a$ sobre $E$, temos $q\mid p$ em $E[X]$. Logo
$$[E[a]:E] = \deg q \le \deg p = [F[a]:F]. \qquad\blacksquare$$

---

### 7.6 — $F=\mathbb{Q}(\sqrt2,\sqrt3,\sqrt5,\sqrt7,\dots)$ gerado por $\mathbb{Q}$ e as raízes quadradas de todos os primos.

**(a) Prove que $F/\mathbb{Q}$ é algébrica.**

Todo $x\in F$ é combinação finita (somas, produtos, inversos) de racionais e de finitos $\sqrt{p_1},\dots,\sqrt{p_k}$. Logo $x \in K_k:=\mathbb{Q}(\sqrt{p_1},\dots,\sqrt{p_k})$ para algum $k$. Cada adjunção $\sqrt{p_i}$ aumenta o grau por no máximo $2$ (raiz de $X^2-p_i$), logo, pela torre,
$$[K_k:\mathbb{Q}] \le 2^k <\infty.$$
Como $x$ está numa extensão **finita** de $\mathbb{Q}$, $x$ é algébrico sobre $\mathbb{Q}$ (fato fundamental da teoria). Isso vale para todo $x\in F$, logo $F/\mathbb{Q}$ é algébrica. $\blacksquare$

**(b) Mostre que $\mathbb{Q}\subset\mathbb{Q}(\sqrt2)\subset\mathbb{Q}(\sqrt2,\sqrt3)\subset\cdots$ é cadeia própria; conclua que $F/\mathbb{Q}$ é infinita.**

**Lema (independência linear de raízes de primos distintos).** Se $p_1<\cdots<p_k$ são primos distintos, então $[\mathbb{Q}(\sqrt{p_1},\dots,\sqrt{p_k}):\mathbb{Q}]=2^k$, com base $\{\sqrt{\textstyle\prod_{i\in S}p_i} : S\subseteq\{1,\dots,k\}\}$ (produto vazio $=1$).

*Prova por indução em $k$.* Caso $k=1$: $X^2-p_1$ é irredutível (Eisenstein), grau $2$. ✓.

Passo indutivo: suponha o lema válido para $k-1$, com $K_{k-1}=\mathbb{Q}(\sqrt{p_1},\dots,\sqrt{p_{k-1}})$ de grau $2^{k-1}$ e base $\{\sqrt{\prod_{i\in S}p_i}\}_{S\subseteq\{1,\dots,k-1\}}$. Suponha, por absurdo, que $\sqrt{p_k}\in K_{k-1}$. Escreva
$$\sqrt{p_k} = \sum_{S} c_S \sqrt{\textstyle\prod_{i\in S}p_i}, \qquad c_S\in\mathbb{Q}.$$
Elevando ao quadrado e usando $\sqrt m \sqrt n=\sqrt{mn}$, os termos "diagonais" ($S=T$) dão racionais, e os termos cruzados ($S\neq T$) dão múltiplos racionais de $\sqrt{\prod_{i\in S\triangle T}p_i}$ com $S\triangle T\neq\emptyset$. Pela independência linear (hipótese de indução), **todos** os coeficientes dos termos com radical não podem se cancelar a menos que já sejam nulos — obtemos então
$$p_k = \sum_S c_S^2 \prod_{i\in S} p_i,$$
uma igualdade em $\mathbb{Q}$. Como $p_k \notin \{p_1,\dots,p_{k-1}\}$, nenhum $\prod_{i\in S}p_i$ (para $S\subseteq\{1,\dots,k-1\}$) é divisível por $p_k$, exceto o termo $S=\emptyset$; analisando a valorização $p_k$-ádica dos dois lados chega-se a uma contradição (o lado direito só pode ter valorização par em $p_k$, enquanto $p_k$ tem valorização ímpar $=1$). Logo $\sqrt{p_k}\notin K_{k-1}$, e $X^2-p_k$ permanece irredutível sobre $K_{k-1}$, dando $[K_k:K_{k-1}]=2$, i.e. $[K_k:\mathbb{Q}]=2^k$. $\blacksquare$ (lema)

**Conclusão.** O lema dá $\sqrt{p_{k+1}}\notin \mathbb{Q}(\sqrt{p_1},\dots,\sqrt{p_k})$ para todo $k$, logo a cadeia
$$\mathbb{Q}\subsetneq\mathbb{Q}(\sqrt2)\subsetneq\mathbb{Q}(\sqrt2,\sqrt3)\subsetneq\cdots$$
é **estritamente** ascendente. Se $[F:\mathbb{Q}]$ fosse finito, digamos $=N$, então como $[K_k:\mathbb{Q}]=2^k\to\infty$ e $K_k\subseteq F$, tomando $k$ com $2^k>N$ teríamos $[K_k:\mathbb{Q}]>[F:\mathbb{Q}]$, absurdo (pois $K_k\subseteq F$ implica $[K_k:\mathbb{Q}]\le[F:\mathbb{Q}]$ pela torre). Logo $[F:\mathbb{Q}]=\infty$: $F/\mathbb{Q}$ é uma extensão **algébrica, mas infinita**. $\blacksquare$

> **Por que esse exercício importa:** ele é o contraexemplo canônico de "algébrica $\not\Rightarrow$ finita" — guarde-o.

---

### 7.7 — $p\in F[X]$ irredutível, $E/F$ extensão. Se $\deg p \nmid [E:F]$, então $p$ não tem raiz em $E$.

**Solução (contrapositiva).** Suponha que $p$ tenha raiz $\alpha\in E$. Como $p$ é irredutível e $p(\alpha)=0$, $p$ é (a menos de escalar) o polinômio mínimo de $\alpha$ sobre $F$, logo
$$[F(\alpha):F] = \deg p.$$
Pela torre $F\subseteq F(\alpha)\subseteq E$:
$$[E:F] = [E:F(\alpha)]\cdot[F(\alpha):F] = [E:F(\alpha)]\cdot \deg p,$$
logo $\deg p \mid [E:F]$ — contradição. Logo $p$ não tem raiz em $E$. $\blacksquare$

---

### 7.8 — $E/F$ finita, $f\in F[X]$ irredutível, $\gcd([E:F],\deg f)=1$. Mostre que $f$ é irredutível sobre $E$.

**Solução.** Seja $\alpha$ raiz de $f$ numa extensão de $E$. Como $f$ é irredutível sobre $F$ e $f(\alpha)=0$: $n:=\deg f = [F(\alpha):F]$.

Seja $g=\mathrm{Irr}(\alpha,E)$, e $m:=\deg g = [E(\alpha):E]$. Como $g\mid f$ em $E[X]$, $m\le n$.

Calculamos $[E(\alpha):F]$ de duas formas (torre):
$$[E(\alpha):F] = [E(\alpha):E]\cdot[E:F] = m\cdot[E:F],$$
$$[E(\alpha):F] = [E(\alpha):F(\alpha)]\cdot[F(\alpha):F] = [E(\alpha):F(\alpha)]\cdot n.$$
Logo $m\cdot[E:F] = [E(\alpha):F(\alpha)]\cdot n$, ou seja $n \mid m\cdot[E:F]$. Como $\gcd(n,[E:F])=1$, concluímos $n\mid m$. Combinado com $m\le n$ (e $m\ge1$), forçosamente $m=n$.

Logo $\deg g=\deg f$ com $g\mid f$: $f$ e $g$ diferem por constante, isto é, $f$ é irredutível sobre $E$. $\blacksquare$

> **Este resultado é usado repetidamente** nos exercícios 7.9, 7.10 e 7.11 abaixo — vale a pena memorizar o enunciado e a estrutura da prova (dupla contagem de $[E(\alpha):F]$ pela torre).

---

### 7.9 — $E/F$, $u,v\in E$ algébricos, $m=[F[u]:F]$, $n=[F[v]:F]$.

**(a) Se $\gcd(m,n)=1$, então $\mathrm{Irr}(v,F)$ é irredutível sobre $F[u]$, e $[F[u,v]:F]=mn$.**

Aplicando **7.8 diretamente** com $E:=F[u]$ (extensão finita de $F$ de grau $m$) e $f:=\mathrm{Irr}(v,F)$ (irredutível sobre $F$, de grau $n$), como $\gcd(m,n)=1$: $f$ permanece irredutível sobre $F[u]$.

Como $f=\mathrm{Irr}(v,F)$ é irredutível sobre $F[u]$ e ainda anula $v$, é o polinômio mínimo de $v$ sobre $F[u]$:
$$[F[u][v]:F[u]] = \deg f = n.$$
E $F[u][v]=F[u,v]$. Pela torre:
$$[F[u,v]:F] = [F[u,v]:F[u]]\cdot[F[u]:F] = n\cdot m = mn. \qquad\blacksquare$$

**(b) $[\mathbb{Q}[\sqrt2,\sqrt[3]5]:\mathbb{Q}]$.**

$m=[\mathbb{Q}[\sqrt2]:\mathbb{Q}]=2$, $n=[\mathbb{Q}[\sqrt[3]5]:\mathbb{Q}]=3$ ($X^3-5$ irredutível por Eisenstein em $5$), $\gcd(2,3)=1$. Por (a):
$$[\mathbb{Q}[\sqrt2,\sqrt[3]5]:\mathbb{Q}] = 2\cdot3=6.$$

---

### 7.10 — Grau de extensões.

**(a) $F=\mathbb{Q}(\sqrt[3]5,\sqrt{-2})$.**
$[\mathbb{Q}(\sqrt[3]5):\mathbb{Q}]=3$ (Eisenstein, $p=5$), $[\mathbb{Q}(\sqrt{-2}):\mathbb{Q}]=2$ (Eisenstein, $p=2$), $\gcd(3,2)=1$. Por 7.9(a):
$$[F:\mathbb{Q}] = 3\cdot2 = 6.$$

**(b) $F=\mathbb{Q}(\sqrt{18},\sqrt[4]2)$.**
$\sqrt{18}=3\sqrt2$, logo $\mathbb{Q}(\sqrt{18})=\mathbb{Q}(\sqrt2)$. Como $(\sqrt[4]2)^2=\sqrt2$, temos $\sqrt2\in\mathbb{Q}(\sqrt[4]2)$, logo
$$F = \mathbb{Q}(\sqrt2,\sqrt[4]2) = \mathbb{Q}(\sqrt[4]2).$$
$X^4-2$ é irredutível por Eisenstein ($p=2$), logo
$$[F:\mathbb{Q}] = 4.$$

**(c) $F=\mathbb{Q}(\sqrt8, 3+\sqrt{50})$.**
$\sqrt8=2\sqrt2 \Rightarrow \mathbb{Q}(\sqrt8)=\mathbb{Q}(\sqrt2)$. $\sqrt{50}=5\sqrt2 \Rightarrow 3+\sqrt{50}=3+5\sqrt2$. Como $3\in\mathbb{Q}$, $\sqrt2 = \tfrac{(3+5\sqrt2)-3}{5}\in\mathbb{Q}(3+5\sqrt2)$, e claramente $3+5\sqrt2\in\mathbb{Q}(\sqrt2)$; logo $\mathbb{Q}(3+5\sqrt2)=\mathbb{Q}(\sqrt2)$. Assim
$$F = \mathbb{Q}(\sqrt2,\sqrt2) = \mathbb{Q}(\sqrt2), \qquad [F:\mathbb{Q}]=2.$$

**(d) $F=\mathbb{Q}(\sqrt[3]2,u)$, $u^4+6u+2=0$.**
$[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=3$. $X^4+6X+2$: Eisenstein com $p=2$ ($2\mid 6,2,0,0$; $4\nmid 2$; $2\nmid1$) $\Rightarrow$ irredutível, $[\mathbb{Q}(u):\mathbb{Q}]=4$. $\gcd(3,4)=1$, logo por 7.9(a):
$$[F:\mathbb{Q}] = 3\cdot4=12.$$

---

### 7.11 — $f$ é irredutível sobre $F$?

**(a) $f=X^2+3$, $F=\mathbb{Q}[\sqrt5]$.**
$F\subseteq\mathbb{R}$, mas as raízes de $f$ são $\pm i\sqrt3\notin\mathbb{R}$. Logo $f$ não tem raiz em $F$; sendo de grau $2$, isso já basta para ser irredutível (grau 2 redutível $\Leftrightarrow$ tem raiz).
$$f \text{ é irredutível sobre } F.$$

**(b) $f=X^3+8X-2$, $F=\mathbb{Q}[\sqrt2]$.**
Primeiro, $f$ é irredutível sobre $\mathbb{Q}$: sem raízes racionais (testando $\pm1,\pm2$, nenhuma anula), e sendo cúbico isso basta. $[F:\mathbb{Q}]=2$, $\deg f=3$, $\gcd(2,3)=1$. Por **7.8**:
$$f \text{ é irredutível sobre } F.$$

**(c) $f=X^5+3X^3-9X-6$, $F=\mathbb{Q}[\sqrt7,\sqrt5,i]$.**

*Irredutibilidade de $f$ sobre $\mathbb{Q}$:* Eisenstein com $p=3$ (coeficientes $1,0,3,-9,0,-6$: $3$ divide todos exceto o líder; $3^2=9\nmid 6$). Logo $f$ é irredutível sobre $\mathbb{Q}$, grau $5$.

*Grau de $F$ sobre $\mathbb{Q}$:* $[\mathbb{Q}(\sqrt7):\mathbb{Q}]=2$. $\sqrt5\notin\mathbb{Q}(\sqrt7)$ (se $\sqrt5=a+b\sqrt7$, elevando ao quadrado e usando irracionalidade de $\sqrt7$ força $a=0$ ou $b=0$, ambos absurdos), logo $[\mathbb{Q}(\sqrt7,\sqrt5):\mathbb{Q}(\sqrt7)]=2$, e $[\mathbb{Q}(\sqrt7,\sqrt5):\mathbb{Q}]=4$. Como $\mathbb{Q}(\sqrt7,\sqrt5)\subseteq\mathbb{R}$ e $i\notin\mathbb{R}$, $[\mathbb{Q}(\sqrt7,\sqrt5,i):\mathbb{Q}(\sqrt7,\sqrt5)]=2$. Logo
$$[F:\mathbb{Q}] = 4\cdot2 = 8.$$

$\gcd(8,5)=1$, e $f$ é irredutível sobre $\mathbb{Q}$ de grau $5$. Por **7.8**:
$$f \text{ é irredutível sobre } F.$$

---

## Checklist de revisão rápida — Seção 7

- [ ] Definições de elemento algébrico / extensão algébrica, de cor.
- [ ] Técnica geral para achar polinômio mínimo: isolar radicais e elevar ao quadrado (ou cubo) sucessivamente até eliminar irracionalidades; depois **verificar irredutibilidade** (Eisenstein, ausência de raiz racional + teste de fatoração em quadráticas).
- [ ] Finita $\Rightarrow$ algébrica, mas **não** vale a volta (contraexemplo: $\mathbb{Q}(\sqrt2,\sqrt3,\sqrt5,\dots)$, exercício 7.6).
- [ ] $F[u]=F(u)$ e mais geral: anel intermediário numa extensão algébrica é corpo (7.4) — mesma prova.
- [ ] Resultado central de irredutibilidade sob extensão de grau coprimo (7.8): $E/F$ finita, $f$ irredutível sobre $F$, $\gcd([E:F],\deg f)=1$ $\Rightarrow$ $f$ irredutível sobre $E$. **Usado repetidamente em 7.9, 7.10, 7.11.**
- [ ] Multiplicatividade de graus com graus coprimos: $[F(u,v):F]=[F(u):F]\cdot[F(v):F]$ quando os graus são coprimos.
- [ ] Saber calcular grau de $\mathbb{Q}(\sqrt{a_1},\dots,\sqrt{a_k})$ checando, passo a passo na torre, que cada novo radical não está no corpo já construído (via argumento de parte real/imaginária, ou de irracionalidade direta).

**Arquivo anterior:** `06_Extensao_Finita_de_Corpos.md`. **Próximo arquivo:** `08_Corpo_Algebricamente_Fechado.md`.
