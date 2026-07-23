# Conceitos-chave para as provas (MAT0231 — Álgebra II)

> Glossário de revisão rápida: todas as definições e resultados usados nas resoluções de `P1_resolucao.md`, `P2_manha_resolucao.md` e `p2_minha_resolucao.md`. Para as provas em detalhe (com todos os porquês), ver os arquivos linkados em cada item — aqui o objetivo é ter tudo num só lugar, pronto pra revisar antes da prova.

---

## Parte A — Teoria de Anéis (conteúdo da Prova 1)

### A.1 Anel

Um conjunto $\mathcal{R}$ com duas operações, $+$ e $\times$, é um **anel** se:
- $(\mathcal{R},+)$ é grupo abeliano (associativa, comutativa, tem neutro $0_\mathcal{R}$, todo elemento tem inverso aditivo $-r$);
- $\times$ é associativa;
- valem as **distributivas**: $a(b+c)=ab+ac$ e $(a+b)c=ac+bc$.

**Anel com unidade:** existe $1_\mathcal{R}$ neutro do produto. **Anel comutativo:** $ab=ba$ para todos $a,b$.

**Fatos que saem de graça da definição** (via unicidade do inverso aditivo em $(\mathcal{R},+)$ — o mesmo truque reaparece em quase toda prova de anel):
- $-(-r)=r$;
- $0_\mathcal{R}\cdot r = 0_\mathcal{R}$ (prova: $0\cdot r=(0+0)r=0\cdot r+0\cdot r$, cancele);
- $-(a+b)=-a+(-b)$.

*(Ver `P1_resolucao.md`, Questão 1, para as provas completas.)*

### A.2 Subanel

$S\subseteq\mathcal{R}$ é subanel se é fechado sob $+,-,\times$ e contém $0_\mathcal{R}$ (e $1_\mathcal{R}$, se o anel maior tiver unidade) — ou seja, $S$ já é anel por si só, usando as operações herdadas de $\mathcal{R}$.

### A.3 Homomorfismo de anéis

$\varphi:\mathcal{R}\to\mathcal{S}$ é **homomorfismo de anéis** se, para todos $a,b\in\mathcal{R}$:
$$\varphi(a+b)=\varphi(a)+\varphi(b), \qquad \varphi(ab)=\varphi(a)\varphi(b), \qquad \varphi(1_\mathcal{R})=1_\mathcal{S}.$$

**Propriedades automáticas:** $\varphi(0_\mathcal{R})=0_\mathcal{S}$ e $\varphi(-a)=-\varphi(a)$ (mesmo truque de unicidade do inverso, agora do lado de $\mathcal{S}$). A **composta de dois homomorfismos é homomorfismo** (verificação direta, item por item da definição).

**Núcleo:** $\ker\varphi=\{r\in\mathcal{R}:\varphi(r)=0_\mathcal{S}\}$ — é sempre um **ideal** de $\mathcal{R}$.

*(Ver `P1_resolucao.md`, Questão 2.)*

### A.4 Ideal

$I\subseteq\mathcal{R}$ é **ideal** se:
1. $(I,+)$ é subgrupo de $(\mathcal{R},+)$;
2. **Absorção:** $r\in\mathcal{R}$, $i\in I$ $\Rightarrow$ $ri\in I$ e $ir\in I$.

Diferença chave para subanel: ideal não precisa conter $1_\mathcal{R}$ (na verdade, só contém $1_\mathcal{R}$ se $I=\mathcal{R}$) — em troca, ganha a absorção, que subanel não tem.

### A.5 Ideal maximal, ideal primo

- **Ideal próprio:** $I\ne\mathcal{R}$.
- **Ideal maximal:** $I$ é próprio, e não existe ideal $J$ com $I\subsetneq J\subsetneq\mathcal{R}$ (ou seja, $I$ é o "maior possível" sem ser o anel todo).
- **Ideal primo:** $I\ne\mathcal{R}$, e para todos $a,b\in\mathcal{R}$: $ab\in I \Rightarrow a\in I$ ou $b\in I$.

**Teorema:** em anel comutativo com $1$, todo ideal maximal é primo. *(Prova em `P1_resolucao.md`, Questão 3 — a ideia central: se $ab\in I$ e $a\notin I$, então $I+(a)=\mathcal{R}$ por maximalidade, então $1=i+ra$ para algum $i\in I,r\in\mathcal{R}$; multiplicando por $b$ e usando absorção, conclui-se $b\in I$.)*

### A.6 Ideais comaximais e Teorema Chinês dos Restos

$I,J$ são **comaximais** se $I+J=\mathcal{R}$ (equivalentemente, existem $i\in I,j\in J$ com $i+j=1$). Isso vale automaticamente se $I,J$ são **maximais e distintos**.

**Teorema (CRT para anéis):** se $I,J$ comaximais, então
$$\mathcal{R}/(I\cap J) \ \cong\ \mathcal{R}/I \times \mathcal{R}/J.$$
*Ideia da prova:* $I\cap J$ já é ideal (intersecção de ideais sempre é). Define-se $\varphi(r)=(r+I,r+J)$; o núcleo é exatamente $I\cap J$; a sobrejetividade usa $i+j=1$ para construir, dado qualquer par-alvo $(a+I,b+J)$, o elemento $r=aj+bi$ que mapeia nele. Pelo Teorema do Isomorfismo, $\mathcal{R}/\ker\varphi\cong\mathrm{Im}\,\varphi$. *(Prova completa em `P1_resolucao.md`, Questão Extra.)*

### A.7 Multiplicidade de raiz

$\alpha$ é raiz de $f\in\mathbb{F}[X]$ de **multiplicidade $n$** se $(X-\alpha)^n\mid f(X)$ mas $(X-\alpha)^{n+1}\nmid f(X)$ — equivalentemente, existe $h\in\mathbb{F}[X]$ com
$$f(X)=(X-\alpha)^nh(X), \qquad h(\alpha)\ne0.$$
*(Prova da equivalência em `P1_resolucao.md`, Questão 4 — usa o Teorema do Fator numa direção, e cancelamento em domínio de integridade na outra.)*

### A.8 Testes de irredutibilidade sobre $\mathbb{Q}$

| Técnica | Quando usar | Ver |
|---|---|---|
| **Raiz racional** (candidatos = divisores do termo constante, sobre divisores do líder) | Descarta fatores de grau 1 | — |
| **Critério de Eisenstein** | Existe primo $p$ que divide todos os coeficientes exceto o líder, e $p^2\nmid$ constante | `notas_complementares/Criterio_de_Eisenstein.md` |
| **Redução módulo $p$** | Eisenstein não se aplica direto; reduzir os coeficientes mod $p$ e checar irredutibilidade lá (mais fácil, corpo finito) — se irredutível mod $p$ e o grau não cai (líder não é múltiplo de $p$), então irredutível sobre $\mathbb{Q}$ | `P1_resolucao.md`, Questão 5(a) |
| **Deslocamento $X\mapsto X+1$** | Quando Eisenstein não se aplica ao polinômio original, mas se aplica a uma versão deslocada (clássico para o polinômio ciclotômico $X^{p-1}+\cdots+1$, usando que $\binom pk$ é divisível por $p$ para $1\le k\le p-1$) | `P1_resolucao.md`, Questão 5(c) |
| **Fatoração em quadráticas** $(X^2+aX+b)(X^2-aX+c)$ | Para descartar fatoração de quárticos sem raiz racional | `p2_minha_resolucao.md`, Questão 3 |

---

## Parte B — Teoria de Corpos (conteúdo da Prova 2)

### B.1 Corpo, extensão de corpos

**Corpo:** anel comutativo com $1\ne0$ onde todo elemento não-nulo tem inverso multiplicativo. **Extensão de corpos $E/F$:** $F\subseteq E$, ambos corpos, mesmas operações.

### B.2 Grau de uma extensão

$[E:F] := \dim_F(E)$ — a dimensão de $E$ como espaço vetorial sobre $F$. Grau finito $n$ $\Leftrightarrow$ toda base de $E$ sobre $F$ tem exatamente $n$ elementos. *(Detalhes e exemplos: `notas_complementares/Grau_de_uma_extensao_exemplo.md`, `notas_complementares/Como_saber_o_grau.md`.)*

### B.3 Elemento algébrico vs. transcendente

$u\in E$ é **algébrico sobre $F$** se existe polinômio não-nulo $f\in F[X]$ com $f(u)=0$; senão é **transcendente**. Extensão **algébrica**: todo elemento é algébrico sobre a base. *(`notas_complementares/Elemento_algebrico_vs_transcendente.md`.)*

### B.4 Polinômio mínimo

Para $u$ algébrico sobre $F$: $\mathrm{Irr}(u,F)$ é o polinômio mônico de menor grau em $F[X]$ que anula $u$ — é **único** e **irredutível**. Fato central:
$$[F(u):F] = \deg\big(\mathrm{Irr}(u,F)\big),$$
com base $\{1,u,u^2,\dots,u^{n-1}\}$ ($n=$ grau do polinômio mínimo). *(`notas_complementares/Como_achar_o_polinomio_minimo.md`.)*

### B.5 $F[u]$ vs. $F(u)$

$F[u]$ (anel gerado — só soma/produto) e $F(u)$ (corpo gerado — com divisão) coincidem sempre que $u$ é **algébrico** sobre $F$. *(Prova geral, com $R=F[u]$: `exercicios/7.4_R_anel_vira_corpo.md`; discussão inicial: `notas_complementares/Fu_anel_vs_corpo.md`.)*

### B.6 Teorema da Torre

Para $F\subseteq E\subseteq K$: $[K:F]=[K:E]\cdot[E:F]$. Usos principais: (1) calcular grau de extensões compostas via corpo intermediário; (2) forçar $[K:E]=1$ (ou seja $K=E$) quando já se sabe $[K:F]$ e $[E:F]$ com um deles $\ge$ o outro. *(`notas_complementares/Quando_usar_a_torre.md`.)*

### B.7 $[F:\mathbb{Q}]=2 \Rightarrow F=\mathbb{Q}[\sqrt d]$ para algum $d\in\mathbb{Z}$

Resultado clássico (duas provas independentes, mesmo resultado): tome $u\in F\setminus\mathbb{Q}$; complete o quadrado no polinômio mínimo de grau 2 de $u$ (via Bhaskara, ou via base $\{1,u\}$ direto); limpe o denominador do racional que sobra. *(`exercicios/6.5_F_grau2_raiz_inteiro.md` — versão via base; `exercicios/6.5_F_grau2_raiz_inteiro_bhaskara.md` — versão via Bhaskara.)*

### B.8 Corpo algebricamente fechado

$K$ é **algebricamente fechado** se todo polinômio não-constante em $K[X]$ tem raiz em $K$ — equivalentemente, fatora completamente em fatores de grau 1. $\mathbb{Q}$ e $\mathbb{R}$ **não** são (faltam raízes de $X^2-2$ e $X^2+1$, respectivamente); $\mathbb{C}$ **é** (Teorema Fundamental da Álgebra).
