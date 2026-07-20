# Como eu sei o grau de uma extensão, na prática?

> Nota complementar a `Grau_de_uma_extensao_exemplo.md`. Ali vimos **o que** $[E:F]$ significa (dimensão como $F$-espaço vetorial); aqui vemos **como calcular** esse número sem precisar exibir uma base à mão toda vez.

---

## O método, em poucas palavras

Você raramente "conta a base à mão". Existe um método de poucos passos que cobre quase todo exercício da lista.

### Caso mais comum: $E = F(u)$ para um único elemento $u$

$$[F(u):F] = \deg\big(\mathrm{Irr}(u,F)\big)$$

ou seja, **o grau da extensão é o grau do polinômio mínimo de $u$**. Então o problema "qual o grau?" vira o problema "qual o polinômio mínimo, e ele é irredutível?". Passos:

1. **Ache uma equação polinomial que $u$ satisfaz.** Se $u$ já é dado como raiz de algo (ex: "$u^3+6u+2=0$"), pronto, já tem o polinômio. Se $u$ é uma expressão com radicais (ex: $u=\sqrt2+i$), isole os radicais e eleve ao quadrado/cubo até sumirem — é a técnica usada em `07_Extensao_Algebrica.md` (exercícios 7.2 e 7.3).

2. **Verifique se esse polinômio é irredutível sobre $F$.** Isso é essencial: o grau do polinômio que você achou só é o grau da extensão **se ele for irredutível** (senão o polinômio mínimo de verdade é um fator dele, de grau menor). Ferramentas para checar irredutibilidade:
   - **Critério de Eisenstein** (existe primo $p$ dividindo todos os coeficientes menos o líder, e $p^2$ não divide o termo constante) → mais rápido quando aplicável.
   - **Teste de raiz racional** (para descartar fatores lineares) — só decide sozinho se o grau for $\le 3$.
   - **Tentativa de fatoração em fatores de grau menor** com coeficientes indeterminados (feito em 7.2(b) e 7.2(c) do arquivo 07) — funciona sempre, mas dá mais trabalho.

3. **O grau da extensão é o grau desse polinômio irredutível.**

**Exemplo rápido:** $u=\sqrt[3]5$. $u^3-5=0$, e $X^3-5$ é irredutível por Eisenstein ($p=5$). Logo $[\mathbb{Q}(\sqrt[3]5):\mathbb{Q}]=3$. Não precisou pensar em base nenhuma — só achar o polinômio e confirmar irredutibilidade.

### Caso de vários elementos: $E=F(u,v,\dots)$

Aqui você **nunca** calcula a base direto — usa o **Teorema da Torre** junto com o grau de cada elemento:

$$[F(u,v):F] = [F(u,v):F(u)]\cdot[F(u):F]$$

Duas situações típicas:

- **Se você já sabe $[F(u,v):F(u)]$** (por exemplo, o polinômio mínimo de $v$ sobre $F$ continua irredutível sobre $F(u)$): multiplique os graus da torre.
- **Atalho quando os graus são coprimos** (exercício 7.9 do arquivo 07): se $m=[F(u):F]$ e $n=[F(v):F]$ com $\gcd(m,n)=1$, então automaticamente
$$[F(u,v):F] = mn,$$
sem precisar checar nada sobre $F(u)$. Foi esse atalho que resolveu quase todo o 7.10.

**Exemplo:** $F=\mathbb{Q}(\sqrt2,\sqrt[3]5)$. $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$, $[\mathbb{Q}(\sqrt[3]5):\mathbb{Q}]=3$, $\gcd(2,3)=1$ → $[F:\mathbb{Q}]=6$, direto.

### O "algoritmo mental" resumido

```
Quero [F(u):F]?
 → ache polinômio que u satisfaz
 → é irredutível sobre F?
     sim → grau da extensão = grau do polinômio. Fim.
     não → fatore, ache o fator do qual u é raiz, repita a checagem nesse fator.

Quero [F(u,v):F]?
 → calcule m=[F(u):F] e n=[F(v):F]
 → gcd(m,n)=1?
     sim → resposta = mn. Fim.
     não → monte a torre F ⊆ F(u) ⊆ F(u,v) e ache [F(u,v):F(u)]
           checando se Irr(v,F) continua irredutível sobre F(u)
           (às vezes precisa achar o Irr(v,F(u)) na mão, de grau menor).
```

---

## Exemplo trabalhado passo a passo: por que $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=3$?

Aqui $u=\sqrt[3]2$ e $F=\mathbb{Q}$. Vamos aplicar o algoritmo acima literalmente.

**Passo 1 — ache uma equação polinomial que $u$ satisfaz.**

Por definição $u=\sqrt[3]2$ significa $u^3=2$. Então $u$ é raiz de
$$p(X) = X^3-2 \in \mathbb{Q}[X].$$
Isso já é imediato aqui — não precisamos isolar radical nenhum, porque $u$ já *é* o radical.

**Passo 2 — $p(X)=X^3-2$ é irredutível sobre $\mathbb{Q}$?**

Use o **Critério de Eisenstein** com o primo $p=2$:
- $2$ divide todos os coeficientes exceto o líder: coeficientes são $1$ (de $X^3$), $0$ (de $X^2$), $0$ (de $X$), $-2$ (constante). De fato $2\mid 0$, $2\mid 0$, $2\mid(-2)$. ✓
- $2$ **não** divide o coeficiente líder ($1$). ✓
- $2^2=4$ **não** divide o termo constante $-2$. ✓

As três condições valem → por Eisenstein, $X^3-2$ é irredutível sobre $\mathbb{Q}$.

*(Alternativa sem Eisenstein, caso você esqueça o critério: teste de raiz racional. Toda raiz racional de $X^3-2$ teria que ser da forma $\pm1,\pm2$ — únicos candidatos possíveis pelas regras de raízes racionais. Nenhum deles satisfaz $X^3=2$ ($1^3=1$, $2^3=8$, etc.), logo não há raiz racional. Como o polinômio é de grau 3, "sem raiz racional" já implica irredutível — se fatorasse, um dos fatores teria que ser linear, ou seja, daria uma raiz racional.)*

**Passo 3 — concluir.**

Como $X^3-2$ é irredutível sobre $\mathbb{Q}$ e $u=\sqrt[3]2$ é raiz dele, $X^3-2$ **é** o polinômio mínimo de $u$ sobre $\mathbb{Q}$ (não existe candidato de grau menor, já que qualquer polinômio não-nulo que anule $u$ deve ser múltiplo do mínimo, e não há fator próprio). Logo
$$[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}] = \deg(X^3-2) = 3.$$

**Conferindo com a definição de espaço vetorial (a "prova de consistência"):** o isomorfismo geral $F(u)\cong F[X]/(p(X))$ com base $\{1,u,\dots,u^{n-1}\}$ diz que a base aqui é
$$\{1,\ u,\ u^2\} = \{1,\ \sqrt[3]2,\ \sqrt[3]4\},$$
exatamente os 3 vetores do exemplo em `Grau_de_uma_extensao_exemplo.md`. Ou seja: **achar o grau do polinômio mínimo** e **contar o tamanho da base** são a mesma conta, vista de dois ângulos — o primeiro é o jeito rápido de calcular, o segundo é o porquê ele funciona.

---

## Por que são exatamente 3 elementos, e como eu acho eles?

Essa é a pergunta certa: até agora só dissemos *que* a base é $\{1,u,u^2\}$, sem justificar por que é exatamente essa e não outra. Vamos abrir isso.

### A receita (sempre a mesma, para qualquer $u$ algébrico)

Se $p(X)=\mathrm{Irr}(u,F)$ tem grau $n$, a base de $F(u)$ sobre $F$ **é sempre**
$$\{1,\ u,\ u^2,\ \dots,\ u^{n-1}\}$$
— ou seja, **as potências de $u$, do expoente $0$ até $n-1$**. Você não precisa "descobrir" quem são os vetores da base: eles são literalmente as primeiras $n$ potências de $u$. O único trabalho de verdade é achar $n$ (o grau do polinômio mínimo) — o resto é mecânico.

No nosso caso, $n=3$ (grau de $X^3-2$), então a base é $\{u^0,u^1,u^2\} = \{1,\sqrt[3]2,\sqrt[3]4\}$. Três elementos porque $n=3$, ponto.

### Por que não pode ter *menos* de 3 (por que precisa ir até $u^{n-1}$)?

Suponha, por contradição, que $\{1,u,u^2\}$ fossem **linearmente dependentes** sobre $\mathbb{Q}$, isto é, que existissem $c_0,c_1,c_2\in\mathbb{Q}$, nem todos nulos, com
$$c_0 + c_1 u + c_2 u^2 = 0.$$
Isso seria exatamente um polinômio **não-nulo de grau $\le 2$** que anula $u$ — ou seja, um polinômio de grau menor que $3$ satisfeito por $u$. Mas por hipótese $X^3-2$ (grau $3$) já é o polinômio de **menor grau** que anula $u$ (é o mínimo!). Contradição.

Logo $\{1,u,u^2\}$ são linearmente independentes — **precisamos** dos 3, nenhum é redundante.

### Por que não precisa de *mais* de 3 (por que $u^3, u^4,\dots$ não entram na base)?

Porque a própria relação $u^3=2$ (vinda de $p(u)=0$) permite **reduzir** qualquer potência maior de volta a uma combinação de $1,u,u^2$ — ela nunca aponta para uma "direção nova":

$$u^3 = 2 = 2\cdot 1 \quad(\text{já é combinação de } 1,u,u^2)$$
$$u^4 = u\cdot u^3 = u\cdot 2 = 2u$$
$$u^5 = u\cdot u^4 = u\cdot 2u = 2u^2$$
$$u^6 = u\cdot u^5 = u\cdot 2u^2 = 2u^3 = 2\cdot 2 = 4$$

e assim por diante — toda potência $u^k$ com $k\ge 3$ se reduz, passo a passo, a uma combinação de $1,u,u^2$. Isso é exatamente o mesmo mecanismo usado no exercício 6.3 (arquivo `06`) para reduzir $u^4$ e para calcular $(u-1)^{-1}$: qualquer expressão polinomial em $u$ — incluindo produtos e inversos — sempre "cabe" dentro do span de $\{1,u,\dots,u^{n-1}\}$.

### Resumo da receita geral

1. Ache $p(X)=\mathrm{Irr}(u,F)$ e seu grau $n$ (é o Passo 1–2 de antes).
2. A base é, **sem mais trabalho**, $\{1,u,u^2,\dots,u^{n-1}\}$ — as potências de $u$ de $0$ a $n-1$.
3. *(Opcional, só para conferir que faz sentido)*: use $p(u)=0$ (isolando o termo de maior grau, já que $p$ é mônico) para escrever
$$u^n = -\big(a_{n-1}u^{n-1}+\cdots+a_1u+a_0\big),$$
o que mostra por que **nenhuma potência $u^n,u^{n+1},\dots$ precisa entrar na base** — todas colapsam de volta para combinações de $1,\dots,u^{n-1}$.
