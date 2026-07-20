# MAT0231 — Álgebra II — Material de Estudo
## 6. Extensão finita de corpos

> Baseado na Lista 2 (`lista_estudos/MAT0231_2026_Lista2.pdf`), seção **6**.
> Parte de uma série de 3 arquivos (veja também `07_Extensao_Algebrica.md` e `08_Corpo_Algebricamente_Fechado.md`).

---

## Teoria

**Extensão de corpos.** Se $F \subseteq E$ são corpos (com as mesmas operações), dizemos que $E/F$ é uma **extensão de corpos**. Nesse caso, $E$ é naturalmente um $F$-espaço vetorial.

**Grau de uma extensão.** $[E:F] := \dim_F E$. A extensão é **finita** se $[E:F] < \infty$.

**Teorema da Torre.** Se $F \subseteq E \subseteq K$ são corpos, então
$$[K:F] = [K:E]\cdot[E:F].$$
(Ideia da prova: se $\{e_i\}$ é base de $E$ sobre $F$ e $\{k_j\}$ é base de $K$ sobre $E$, então $\{e_i k_j\}$ é base de $K$ sobre $F$.) Este é **o** resultado mais usado em toda a lista — praticamente todo exercício de grau de extensão usa a torre.

**$F[u]$ vs. $F(u)$.**
- $F[u]$ = menor **anel** contendo $F$ e $u$ (imagem do homomorfismo de avaliação $F[X] \to E$, $X \mapsto u$).
- $F(u)$ = menor **corpo** contendo $F$ e $u$.
- Sempre $F[u] \subseteq F(u)$.
- Se $u$ é **algébrico** sobre $F$, então $F[u] = F(u)$ (prova: veja o exercício 7.4 no arquivo da seção 7, que é exatamente esse fato generalizado).

**Se $u$ é algébrico sobre $F$ com polinômio mínimo $p(X)$ de grau $n$:**
$$F(u) = F[u] \cong F[X]/(p(X)), \qquad [F(u):F] = n = \deg p,$$
com base $\{1, u, u^2, \dots, u^{n-1}\}$ sobre $F$.

**Interseção de subcorpos.** A interseção de qualquer família de subcorpos de um corpo $E$ é subcorpo de $E$ (critério do subcorpo: fechado em $-$ e em $\cdot^{-1}$).

---

## Exercícios resolvidos

### 6.1 — Prove que $\mathbb{Q}[\sqrt3, i] = \mathbb{Q}[\sqrt3+i]$. Calcule $[\mathbb{Q}[\sqrt3,i]:\mathbb{Q}]$.

**Solução.**

Como $\alpha := \sqrt3 + i \in \mathbb{Q}[\sqrt3,i]$, temos $\mathbb{Q}[\alpha] \subseteq \mathbb{Q}[\sqrt3,i]$.

Para a inclusão reversa, basta mostrar $\sqrt3, i \in \mathbb{Q}[\alpha]$. Calculamos potências de $\alpha$:
$$\alpha^2 = (\sqrt3+i)^2 = 3 + 2\sqrt3\,i - 1 = 2 + 2\sqrt3\,i,$$
$$\alpha^3 = \alpha\cdot\alpha^2 = (\sqrt3+i)(2+2\sqrt3\,i) = 2\sqrt3 + 6i + 2i - 2\sqrt3 = 8i.$$

Logo $i = \alpha^3/8 \in \mathbb{Q}[\alpha]$, e então
$$\sqrt3 = \alpha - i = \alpha - \tfrac{\alpha^3}{8} \in \mathbb{Q}[\alpha].$$

Portanto $\mathbb{Q}[\sqrt3,i] \subseteq \mathbb{Q}[\alpha]$, e concluímos $\mathbb{Q}[\sqrt3,i] = \mathbb{Q}[\sqrt3+i]$.

**Grau.** $[\mathbb{Q}[\sqrt3]:\mathbb{Q}] = 2$ (raiz de $X^2-3$, irredutível por Eisenstein em $p=3$). Como $\mathbb{Q}[\sqrt3]\subseteq\mathbb{R}$ e $i \notin \mathbb{R}$, o polinômio $X^2+1$ (que anula $i$) não tem raiz em $\mathbb{Q}[\sqrt3]$; sendo de grau 2, é irredutível sobre $\mathbb{Q}[\sqrt3]$. Logo $[\mathbb{Q}[\sqrt3,i]:\mathbb{Q}[\sqrt3]] = 2$. Pela torre:
$$[\mathbb{Q}[\sqrt3,i]:\mathbb{Q}] = 2\cdot 2 = 4.$$

---

### 6.2 — A interseção de uma família arbitrária de subcorpos de $E$ é um corpo.

**Solução.** Seja $\{F_i\}_{i\in I}$ família de subcorpos de $E$ e $F = \bigcap_{i\in I} F_i$.

- $0, 1 \in F_i$ para todo $i$ (pois cada $F_i$ é corpo), logo $0,1 \in F$; em particular $F \neq \emptyset$.
- Sejam $a,b \in F$. Então $a,b \in F_i$ para todo $i$. Como $F_i$ é corpo, $a - b \in F_i$ para todo $i$, logo $a-b \in F$.
- Se além disso $b \neq 0$: $b^{-1} \in F_i$ para todo $i$ (pois $F_i$ é corpo), logo $ab^{-1} \in F_i$ para todo $i$, e portanto $ab^{-1}\in F$.

Pelo critério do subcorpo (fechado em subtração e em divisão por não-nulos, contendo $0\neq 1$), $F$ é subcorpo de $E$. $\blacksquare$

---

### 6.3 — $\mathbb{Q}(u)\subseteq\mathbb{C}$, $u^3-u^2+u+2=0$. Expresse $(u^2+u+1)(u^2-u)$ e $(u-1)^{-1}$ na forma $au^2+bu+c$.

**Solução.**

Primeiro, note que $p(X) = X^3-X^2+X+2$ não tem raízes racionais (teste com $\pm1,\pm2$: $p(1)=3$, $p(-1)=-1$, $p(2)=8$, $p(-2)=-12$, todos $\neq 0$); como é cúbico, isso implica que $p$ é **irredutível** sobre $\mathbb{Q}$. Logo $p$ é o polinômio mínimo de $u$, $[\mathbb{Q}(u):\mathbb{Q}]=3$, com base $\{1,u,u^2\}$, e vale a relação
$$u^3 = u^2 - u - 2. \tag{$\ast$}$$

**Cálculo de $(u^2+u+1)(u^2-u)$:**
$$(u^2+u+1)(u^2-u) = u^4 - u^3+u^3-u^2+u^2-u = u^4 - u.$$
Usando $(\ast)$: $u^4 = u\cdot u^3 = u(u^2-u-2) = u^3-u^2-2u \overset{(\ast)}{=} (u^2-u-2)-u^2-2u = -3u-2$.

Logo
$$(u^2+u+1)(u^2-u) = (-3u-2) - u = -4u-2 = 0\cdot u^2 -4u -2.$$

**Cálculo de $(u-1)^{-1}$:** dividimos $p(X)$ por $(X-1)$ (divisão sintética com raiz $1$, coeficientes $1,-1,1,2$):
$$p(X) = (X-1)(X^2+1) + 3.$$
Substituindo $X=u$ e usando $p(u)=0$:
$$(u-1)(u^2+1) = -3 \quad\Longrightarrow\quad (u-1)\cdot\left(-\frac{u^2+1}{3}\right) = 1.$$

Logo
$$(u-1)^{-1} = -\frac13 u^2 + 0\cdot u -\frac13.$$

*(Verificação rápida: $(u-1)(-\frac{u^2+1}{3}) = \frac{-u^3+u^2-u+1}{3}$; usando $-u^3 = -u^2+u+2$, o numerador vira $3$, dando $1$. ✓)*

---

### 6.4 — $E=F(u)$ com $[E:F]$ ímpar. Prove que $E=F(u^2)$.

**Solução.** Temos a torre $F \subseteq F(u^2) \subseteq F(u) = E$, logo
$$[E:F] = [E:F(u^2)]\cdot[F(u^2):F].$$
Como $[E:F]$ é ímpar, $[E:F(u^2)]$ (que divide $[E:F]$) também é ímpar.

Por outro lado, $u$ é raiz do polinômio $X^2 - u^2 \in F(u^2)[X]$, logo $[F(u^2)(u):F(u^2)] \le 2$. Mas $F(u^2)(u) = F(u,u^2) = F(u) = E$ (pois $u^2$ já é obtido de $u$). Então
$$[E:F(u^2)] \le 2.$$

Como $[E:F(u^2)]$ é ímpar **e** $\le 2$, só pode ser $1$. Logo $E = F(u^2)$. $\blacksquare$

---

### 6.5 — $F/\mathbb{Q}$ com $[F:\mathbb{Q}]=2$. Prove que existe $d\in\mathbb{Z}$ com $F=\mathbb{Q}[\sqrt d]$.

**Solução.** Tome $u \in F\setminus\mathbb{Q}$ (existe pois $[F:\mathbb{Q}]=2>1$). Então $\mathbb{Q}\subsetneq \mathbb{Q}(u) \subseteq F$, e $[\mathbb{Q}(u):\mathbb{Q}]$ divide $[F:\mathbb{Q}]=2$ e é $>1$ (pois $u\notin\mathbb{Q}$), logo $[\mathbb{Q}(u):\mathbb{Q}]=2=[F:\mathbb{Q}]$. Pela torre, $[F:\mathbb{Q}(u)]=1$, ou seja $F=\mathbb{Q}(u)$.

O polinômio mínimo de $u$ tem grau 2: $u^2+bu+c=0$ com $b,c\in\mathbb{Q}$. Pela fórmula de Bhaskara,
$$u = \frac{-b\pm\sqrt{b^2-4c}}{2} \quad\Longrightarrow\quad F=\mathbb{Q}(u)=\mathbb{Q}\big(\sqrt{r}\big), \qquad r:=b^2-4c \in \mathbb{Q}.$$

Escreva $r = \dfrac{m}{n}$ com $m,n\in\mathbb{Z}$, $n>0$. Então $\sqrt r = \dfrac{\sqrt{mn}}{n}$, logo $\mathbb{Q}(\sqrt r) = \mathbb{Q}(\sqrt{mn})$. Tomando $d:=mn\in\mathbb{Z}$:
$$F = \mathbb{Q}(\sqrt d) = \mathbb{Q}[\sqrt d]$$
(a última igualdade pois $\sqrt d$ é algébrico, e para elementos algébricos $F[\,\cdot\,]=F(\,\cdot\,)$ — ver seção 7). $\blacksquare$

---

## Checklist de revisão rápida — Seção 6

- [ ] Teorema da torre $[K:F]=[K:E][E:F]$ — sei aplicar em ambas as direções (produto de graus / divisibilidade).
- [ ] $F[u]=F(u)$ quando $u$ algébrico (prova via inverso construído a partir do polinômio mínimo).
- [ ] Interseção de subcorpos é subcorpo (critério do subcorpo).
- [ ] Truque de $F(u)=F(u^2)$ quando $[F(u):F]$ é ímpar (grau $\le 2$ + ímpar $\Rightarrow$ grau $1$).
- [ ] $[F:\mathbb{Q}]=2 \Rightarrow F=\mathbb{Q}(\sqrt d)$ para algum $d\in\mathbb{Z}$ (via fórmula de Bhaskara).

**Próximo arquivo:** `07_Extensao_Algebrica.md`.
