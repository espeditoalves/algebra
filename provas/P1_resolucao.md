# MAT0231 — Álgebra II — Prova 1 (resolução)

> Resolução completa de `02_provas/p1.jpeg`. Numeração igual à da prova.

---

## Questão 1 — Propriedades básicas de anel

> Seja $\mathcal{R}$ um anel. Prove: (a) $-(-r)=r$; (b) $0_\mathcal{R}\cdot r=0_\mathcal{R}$; (c) $-(a+b)=-a+(-b)$.

Em todos os itens, a ferramenta central é: **em um grupo (aqui, $(\mathcal{R},+)$), o inverso aditivo de um elemento é único.** Ou seja, para provar que um certo elemento $x$ é o inverso de $y$, basta checar $y+x=0$ (ou $x+y=0$) — não precisa "adivinhar" $x$ por outro caminho.

**(a) $-(-r)=r$.** Por definição, $-r$ é o (único) elemento tal que $r+(-r)=0_\mathcal{R}$. Isso, lido da direita para a esquerda, diz exatamente que $r$ é o inverso aditivo de $-r$. Por unicidade do inverso aditivo, $-(-r)=r$.

**(b) $0_\mathcal{R}\cdot r=0_\mathcal{R}$.** Como $0_\mathcal{R}=0_\mathcal{R}+0_\mathcal{R}$ (elemento neutro somado consigo mesmo), pela distributividade:
$$0_\mathcal{R}\cdot r = (0_\mathcal{R}+0_\mathcal{R})\cdot r = 0_\mathcal{R}\cdot r+0_\mathcal{R}\cdot r.$$
Seja $x:=0_\mathcal{R}\cdot r$. A equação diz $x=x+x$. Somando $-x$ aos dois lados:
$$x+(-x) = (x+x)+(-x) \ \Longrightarrow\ 0_\mathcal{R} = x+\big(x+(-x)\big) = x+0_\mathcal{R} = x.$$
Logo $x=0_\mathcal{R}$, ou seja $0_\mathcal{R}\cdot r=0_\mathcal{R}$.

**(c) $-(a+b)=-a+(-b)$.** Basta mostrar que $-a+(-b)$ é o inverso aditivo de $a+b$, isto é, $(a+b)+\big((-a)+(-b)\big)=0_\mathcal{R}$. Usando comutatividade e associatividade de $(\mathcal{R},+)$ para reagrupar os termos:
$$(a+b)+\big((-a)+(-b)\big) = \big(a+(-a)\big)+\big(b+(-b)\big) = 0_\mathcal{R}+0_\mathcal{R} = 0_\mathcal{R}.$$
Por unicidade do inverso aditivo, $-(a+b)=-a+(-b)$. $\blacksquare$

---

## Questão 2 — Homomorfismos de anéis

### (a) Definição

Sejam $\mathcal{R},\mathcal{S}$ anéis. Uma função $\varphi:\mathcal{R}\to\mathcal{S}$ é um **homomorfismo de anéis** se, para todos $a,b\in\mathcal{R}$:
$$\varphi(a+b)=\varphi(a)+\varphi(b), \qquad \varphi(ab)=\varphi(a)\varphi(b), \qquad \varphi(1_\mathcal{R})=1_\mathcal{S}$$
(a última condição entra quando os anéis têm unidade — caso contrário, exige-se só as duas primeiras).

### (b) A composta $\varphi\circ\psi$ é homomorfismo

Sejam $\varphi:\mathcal{R}\to\mathcal{R}$ e $\psi:\mathcal{R}\to\mathcal{R}$ homomorfismos. Para quaisquer $a,b\in\mathcal{R}$:
$$(\varphi\circ\psi)(a+b) = \varphi\big(\psi(a+b)\big) \overset{\psi\text{ hom.}}{=} \varphi\big(\psi(a)+\psi(b)\big) \overset{\varphi\text{ hom.}}{=} \varphi(\psi(a))+\varphi(\psi(b)) = (\varphi\circ\psi)(a)+(\varphi\circ\psi)(b).$$
Analogamente para o produto:
$$(\varphi\circ\psi)(ab) = \varphi\big(\psi(ab)\big) \overset{\psi\text{ hom.}}{=} \varphi\big(\psi(a)\psi(b)\big) \overset{\varphi\text{ hom.}}{=} \varphi(\psi(a))\varphi(\psi(b)) = (\varphi\circ\psi)(a)\cdot(\varphi\circ\psi)(b).$$
E $(\varphi\circ\psi)(1_\mathcal{R}) = \varphi(\psi(1_\mathcal{R})) = \varphi(1_\mathcal{R}) = 1_\mathcal{R}$. Logo $\varphi\circ\psi$ satisfaz as três condições da definição, sendo homomorfismo. $\blacksquare$

### (c) Propriedades de $\varphi:\mathcal{R}\to\mathcal{S}$ homomorfismo

**(i) $\varphi(0_\mathcal{R})=0_\mathcal{S}$.** Mesmo truque da Questão 1(b), agora aplicado via $\varphi$:
$$\varphi(0_\mathcal{R}) = \varphi(0_\mathcal{R}+0_\mathcal{R}) = \varphi(0_\mathcal{R})+\varphi(0_\mathcal{R}).$$
Seja $y:=\varphi(0_\mathcal{R})$. Então $y=y+y$, e somando $-y$ aos dois lados (em $\mathcal{S}$): $y=0_\mathcal{S}$.

**(ii) $\varphi(-a)=-\varphi(a)$.** Basta mostrar que $\varphi(-a)$ é o inverso aditivo de $\varphi(a)$ em $\mathcal{S}$:
$$\varphi(a)+\varphi(-a) = \varphi\big(a+(-a)\big) = \varphi(0_\mathcal{R}) \overset{\text{(i)}}{=} 0_\mathcal{S}.$$
Por unicidade do inverso aditivo em $\mathcal{S}$, $\varphi(-a)=-\varphi(a)$. $\blacksquare$

---

## Questão 3 — Ideais

### (a) Definição

Um subconjunto $I\subseteq\mathcal{R}$ de um anel $\mathcal{R}$ é um **ideal** se:
1. $(I,+)$ é subgrupo de $(\mathcal{R},+)$ (em particular $0_\mathcal{R}\in I$, e $I$ é fechado sob soma e sob inverso aditivo);
2. **Absorção:** para todo $r\in\mathcal{R}$ e todo $i\in I$, $ri\in I$ e $ir\in I$.

### (b) Ideal maximal $\Rightarrow$ ideal primo (em anel comutativo com 1)

Seja $\mathcal{R}$ comutativo com $1$, e $I\subseteq\mathcal{R}$ um ideal **maximal**. Queremos mostrar que $I$ é **primo**, isto é: $I\ne\mathcal{R}$, e para todos $a,b\in\mathcal{R}$, se $ab\in I$ então $a\in I$ ou $b\in I$.

$I\ne\mathcal{R}$ vale porque ideal maximal é, por definição, um ideal **próprio** (diferente de $\mathcal{R}$) que é máximo entre os ideais próprios.

Suponha $ab\in I$ e suponha $a\notin I$ (queremos concluir $b\in I$). Considere o ideal $I+(a) := \{i+ra : i\in I,\ r\in\mathcal{R}\}$ (o menor ideal contendo $I$ e $a$). Como $a\notin I$, temos $I\subsetneq I+(a)$ (inclusão estrita). Pela **maximalidade** de $I$, isso força
$$I+(a) = \mathcal{R}.$$
Em particular $1\in I+(a)$: existem $i\in I$ e $r\in\mathcal{R}$ com
$$1 = i+ra.$$
Multiplicando os dois lados por $b$ (usando comutatividade de $\mathcal{R}$):
$$b = ib+rab.$$
Agora: $ib\in I$ (absorção, $i\in I$); e $rab = r(ab)\in I$ (absorção, pois $ab\in I$ por hipótese). Logo $b$ é soma de dois elementos de $I$, portanto $b\in I$.

Concluímos: $ab\in I \Rightarrow a\in I$ ou $b\in I$. Logo $I$ é primo. $\blacksquare$

---

## Questão 4 — Multiplicidade de raiz $\Leftrightarrow$ fatoração $(X-\alpha)^nh(X)$, $h(\alpha)\ne0$

> $\mathbb{F}$ corpo, $f\in\mathbb{F}[X]$, $\alpha\in\mathbb{F}$. (I) $\alpha$ raiz de $f$ de multiplicidade $n$ $\Leftrightarrow$ (II) existe $h\in\mathbb{F}[X]$ com $f(X)=(X-\alpha)^nh(X)$ e $h(\alpha)\ne0$.

Lembrando a definição: $\alpha$ é raiz de multiplicidade $n$ de $f$ significa que $(X-\alpha)^n\mid f(X)$ mas $(X-\alpha)^{n+1}\nmid f(X)$ (ou seja, $n$ é o maior expoente possível).

**(I) $\Rightarrow$ (II).** Como $(X-\alpha)^n\mid f(X)$, existe $h\in\mathbb{F}[X]$ com $f(X)=(X-\alpha)^nh(X)$. Falta só $h(\alpha)\ne0$. Suponha, por contradição, $h(\alpha)=0$. Pelo Teorema do Fator (consequência do algoritmo da divisão em $\mathbb{F}[X]$, $\mathbb{F}$ corpo), $(X-\alpha)\mid h(X)$: existe $h_1\in\mathbb{F}[X]$ com $h(X)=(X-\alpha)h_1(X)$. Substituindo:
$$f(X) = (X-\alpha)^n(X-\alpha)h_1(X) = (X-\alpha)^{n+1}h_1(X),$$
ou seja $(X-\alpha)^{n+1}\mid f(X)$ — contradizendo que $n$ é a multiplicidade (máximo expoente). Logo $h(\alpha)\ne0$.

**(II) $\Rightarrow$ (I).** Dado $f(X)=(X-\alpha)^nh(X)$ com $h(\alpha)\ne0$. Já temos $(X-\alpha)^n\mid f(X)$ diretamente dessa fatoração. Falta mostrar $(X-\alpha)^{n+1}\nmid f(X)$. Suponha, por contradição, que sim: $f(X)=(X-\alpha)^{n+1}g(X)$ para algum $g\in\mathbb{F}[X]$. Igualando as duas expressões de $f$:
$$(X-\alpha)^nh(X) = (X-\alpha)^{n+1}g(X).$$
Como $\mathbb{F}[X]$ é domínio de integridade ($\mathbb{F}$ é corpo) e $(X-\alpha)^n\ne0$, podemos cancelar $(X-\alpha)^n$ dos dois lados:
$$h(X) = (X-\alpha)g(X).$$
Avaliando em $X=\alpha$: $h(\alpha) = (\alpha-\alpha)g(\alpha) = 0$ — contradizendo a hipótese $h(\alpha)\ne0$. Logo $(X-\alpha)^{n+1}\nmid f(X)$, e $\alpha$ tem multiplicidade exatamente $n$. $\blacksquare$

---

## Questão 5 — Irredutibilidade em $\mathbb{Q}[X]$

### (a) $X^5+2X^4+4X^3+X^2+2X+1$

Eisenstein não se aplica diretamente (nenhum primo divide todos os coeficientes $2,4,1,2,1$ — em particular $1$ nunca é divisível por primo nenhum). Estratégia: **redução módulo um primo**. Se um polinômio mônico com coeficientes inteiros é irredutível módulo algum primo $p$, ele é irredutível sobre $\mathbb{Q}$ (a redução preserva o grau, já que o coeficiente líder $1$ não é afetado por nenhum primo).

Reduzindo módulo $2$ (coeficientes pares viram $0$): $2\equiv0$, $4\equiv0$, $1\equiv1$, $2\equiv0$, $1\equiv1$:
$$\bar f(X) = X^5+X^2+1 \in \mathbb{F}_2[X].$$

*Sem raiz em $\mathbb{F}_2$:* $\bar f(0)=1\ne0$; $\bar f(1)=1+1+1=1\ne0$ (mod 2). Sem fator de grau 1.

*Sem fator irredutível de grau 2:* o único polinômio irredutível de grau 2 sobre $\mathbb{F}_2$ é $X^2+X+1$ (os outros, $X^2$, $X^2+1=(X+1)^2$ e $X^2+X=X(X+1)$, já são redutíveis). Dividindo $\bar f(X)$ por $X^2+X+1$ em $\mathbb{F}_2[X]$:
$$X^5+X^2+1 = (X^2+X+1)(X^3+X^2) + 1$$
(resto $1\ne0$ — confira: $(X^2+X+1)(X^3+X^2) = X^5+X^4+X^3+X^4+X^3+X^2 = X^5+X^2$ em $\mathbb{F}_2$, pois $X^4+X^4=0$ e $X^3+X^3=0$; somando o resto $1$ dá $X^5+X^2+1$ ✓).

Como $\bar f$ tem grau 5 e não tem fator de grau 1 nem de grau 2 (o único candidato irredutível de grau 2 não divide), a única fatoração restante possível (grau $2+3$) está descartada — e fatorações com fator linear (graus $1+4$, $1+1+3$, etc.) já foram descartadas por não ter raiz. Logo $\bar f$ é irredutível sobre $\mathbb{F}_2$, e portanto
$$f(X) = X^5+2X^4+4X^3+X^2+2X+1 \text{ é irredutível sobre } \mathbb{Q}. \qquad\blacksquare$$

### (b) $X^{19}-18X^{18}-9X^{10}+27X^3-3X^2+3$

Direto por **Eisenstein com $p=3$**. Coeficientes: líder $1$ (em $X^{19}$, não divisível por $3$ — correto, não deve ser); os demais são $-18,0,\dots,0,-9,0,\dots,0,27,-3,0,3$ (da posição $X^{18}$ até a constante). Verificando:
- $3\mid18$, $3\mid9$, $3\mid27$, $3\mid3$ — e todos os coeficientes nulos são trivialmente divisíveis por $3$. Logo $3$ divide todo coeficiente exceto o líder. ✓
- $3^2=9$ não divide o termo constante $3$ (pois $3/9\notin\mathbb{Z}$). ✓

Todas as condições de Eisenstein são satisfeitas com $p=3$. Logo o polinômio é irredutível sobre $\mathbb{Q}$. $\blacksquare$

### (c) $f(X) = X^{p-1}+X^{p-2}+\cdots+X+1$, $p$ primo (o $p$-ésimo polinômio ciclotômico)

Eisenstein não se aplica direto a $f(X)$ (todos os coeficientes são $1$, nenhum primo divide todos exceto o líder — só funcionaria trivialmente se pudéssemos achar $p\mid1$, impossível). O truque clássico: **fazer a substituição $X\mapsto X+1$** e aplicar Eisenstein no polinômio deslocado. Isso não muda a irredutibilidade (substituir $X$ por $X+1$ é uma bijeção de $\mathbb{Q}[X]$ nele mesmo — qualquer fatoração de $f(X+1)$ dá, substituindo de volta $X\mapsto X-1$, uma fatoração de $f(X)$, e vice-versa).

Primeiro, note que $f(X)=\dfrac{X^p-1}{X-1}$ (soma de PG: $(X-1)(X^{p-1}+\cdots+1)=X^p-1$). Então
$$f(X+1) = \frac{(X+1)^p-1}{(X+1)-1} = \frac{(X+1)^p-1}{X}.$$
Expandindo $(X+1)^p$ pelo binômio de Newton:
$$(X+1)^p = X^p+\binom p1X^{p-1}+\binom p2X^{p-2}+\cdots+\binom p{p-1}X+1.$$
Subtraindo $1$ e dividindo por $X$:
$$f(X+1) = X^{p-1}+\binom p1X^{p-2}+\binom p2X^{p-3}+\cdots+\binom p{p-2}X+\binom p{p-1}.$$

**Fato-chave:** para $p$ primo e $1\le k\le p-1$, o coeficiente binomial $\binom pk = \dfrac{p!}{k!(p-k)!}$ é **divisível por $p$**. Isso porque $p$ divide o numerador $p!$ exatamente uma vez a mais do que consegue ser cancelado pelo denominador $k!(p-k)!$ — como $k<p$ e $p-k<p$, nem $k!$ nem $(p-k)!$ têm fator $p$ (pois são produtos de números menores que $p$, e $p$ é primo), então o único fator $p$ do numerador sobrevive na fração.

Aplicando isso: **todos** os coeficientes de $f(X+1)$, exceto o líder (coeficiente de $X^{p-1}$, que é $1$), são da forma $\binom pk$ com $1\le k\le p-1$ — logo todos divisíveis por $p$. Em particular, o termo constante é $\binom p{p-1}=p$, que é divisível por $p$ mas **não** por $p^2$ (já que $p^2>p$ não divide $p$).

Todas as condições de Eisenstein (com o mesmo primo $p$ do enunciado) são satisfeitas para $f(X+1)$. Logo $f(X+1)$ é irredutível sobre $\mathbb{Q}$, e portanto $f(X)$ também é irredutível sobre $\mathbb{Q}$. $\blacksquare$

---

## Questão Extra — $I\cap J$ e o Teorema Chinês dos Restos

> $\mathcal{R}$ comutativo com $1$, $I,J$ ideais **distintos e maximais**. Mostre (a) $I\cap J$ é ideal; (b) $\mathcal{R}/(I\cap J)\cong\mathcal{R}/I\times\mathcal{R}/J$.

### (a) $I\cap J$ é ideal

(Esse item vale para quaisquer dois ideais, não precisa de maximalidade nem de serem distintos.)

- $0_\mathcal{R}\in I\cap J$ (pois $0_\mathcal{R}\in I$ e $0_\mathcal{R}\in J$, já que ambos são ideais).
- Fechado sob soma/subtração: se $x,y\in I\cap J$, então $x,y\in I$ (logo $x-y\in I$, pois $I$ é subgrupo aditivo) e $x,y\in J$ (logo $x-y\in J$). Portanto $x-y\in I\cap J$.
- Absorção: se $r\in\mathcal{R}$ e $x\in I\cap J$, então $x\in I\Rightarrow rx\in I$ (absorção em $I$), e $x\in J\Rightarrow rx\in J$ (absorção em $J$). Logo $rx\in I\cap J$.

Logo $I\cap J$ é ideal de $\mathcal{R}$. $\blacksquare$

### (b) $\mathcal{R}/(I\cap J)\cong\mathcal{R}/I\times\mathcal{R}/J$

**Passo 1 — $I$ e $J$ são comaximais: $I+J=\mathcal{R}$.** O ideal $I+J$ contém $I$ (tomando o elemento $0$ de $J$), então $I\subseteq I+J\subseteq\mathcal{R}$. Como $I$ é **maximal**, só há duas opções: $I+J=I$ ou $I+J=\mathcal{R}$.
- Se $I+J=I$, então $J\subseteq I$ (pois $J\subseteq I+J=I$). Mas $J$ também é maximal, e $I\ne\mathcal{R}$ (ideal próprio) — então $J\subseteq I\subsetneq\mathcal{R}$ com $J$ maximal força $I=J$ (não pode haver ideal *entre* $J$ e $\mathcal{R}$, e $I$ não é $\mathcal{R}$). Isso contradiz $I\ne J$ (hipótese de serem distintos).

Logo a única opção é $I+J=\mathcal{R}$. Em particular, existem $i\in I$, $j\in J$ com $i+j=1_\mathcal{R}$. *(Note: $i=1-j\equiv1\pmod J$ e $i\equiv0\pmod I$; simetricamente $j\equiv1\pmod I$ e $j\equiv0\pmod J$ — essas congruências são a peça-chave do Passo 3.)*

**Passo 2 — construir o homomorfismo e achar o núcleo.** Defina
$$\varphi:\mathcal{R}\to\mathcal{R}/I\times\mathcal{R}/J, \qquad \varphi(r) = (r+I,\ r+J).$$
$\varphi$ é homomorfismo de anéis: $\varphi(r+s)=(r+s+I,r+s+J)=(r+I,r+J)+(s+I,s+J)=\varphi(r)+\varphi(s)$, e analogamente $\varphi(rs)=\varphi(r)\varphi(s)$ (produto coordenada a coordenada), e $\varphi(1_\mathcal{R})=(1+I,1+J)$ é a unidade de $\mathcal{R}/I\times\mathcal{R}/J$.

O núcleo: $\varphi(r)=(0,0)$ significa $r\in I$ **e** $r\in J$, ou seja $r\in I\cap J$. Logo
$$\ker\varphi = I\cap J.$$

**Passo 3 — $\varphi$ é sobrejetora.** Tome qualquer $(a+I,\,b+J)\in\mathcal{R}/I\times\mathcal{R}/J$ (com $a,b\in\mathcal{R}$ quaisquer). Usando $i\in I$, $j\in J$ com $i+j=1$ do Passo 1, defina
$$r := aj+bi.$$
Módulo $I$: como $i\in I$, $i\equiv0\pmod I$; e como $j=1-i$, $j\equiv1\pmod I$. Logo $r=aj+bi\equiv a\cdot1+b\cdot0=a\pmod I$.
Módulo $J$: como $j\in J$, $j\equiv0\pmod J$; e $i=1-j\equiv1\pmod J$. Logo $r=aj+bi\equiv a\cdot0+b\cdot1=b\pmod J$.

Ou seja, $r+I=a+I$ e $r+J=b+J$, isto é, $\varphi(r)=(a+I,b+J)$. Como $(a+I,b+J)$ era um elemento **arbitrário** de $\mathcal{R}/I\times\mathcal{R}/J$, isso mostra que $\varphi$ é sobrejetora.

**Passo 4 — Teorema do Isomorfismo.** Pelo Primeiro Teorema do Isomorfismo para anéis, $\mathcal{R}/\ker\varphi \cong \mathrm{Im}(\varphi)$. Combinando com o Passo 2 ($\ker\varphi=I\cap J$) e o Passo 3 ($\mathrm{Im}(\varphi)=\mathcal{R}/I\times\mathcal{R}/J$, por sobrejetividade):
$$\mathcal{R}/(I\cap J) \ \cong\ \mathcal{R}/I\times\mathcal{R}/J. \qquad\blacksquare$$
