# MAT0231 — Álgebra II — Material de Estudo
## 8. Corpo algebricamente fechado

> Baseado na Lista 2 (`lista_estudos/MAT0231_2026_Lista2.pdf`), seção **8**.
> Parte de uma série de 3 arquivos (veja também `06_Extensao_Finita_de_Corpos.md` e `07_Extensao_Algebrica.md`). A prova do exercício 8.2 usa diretamente os conceitos de extensão algébrica e torre de graus desses dois arquivos.

---

## Teoria

**Corpo algebricamente fechado.** $K$ é algebricamente fechado se todo polinômio não-constante $f\in K[X]$ tem uma raiz em $K$.

Equivalências úteis (todas equivalentes à definição acima):
- Todo $f\in K[X]$ não-constante se fatora em produto de fatores lineares em $K[X]$ (por indução: extrai-se a raiz e o quociente também tem raiz, etc.).
- $K$ não possui extensão algébrica própria (i.e., se $E/K$ é algébrica então $E=K$).

---

## Exercícios resolvidos

### 8.1 — Enuncie a definição de "corpo algebricamente fechado".

Um corpo $K$ é **algebricamente fechado** se todo polinômio não-constante $f(X)\in K[X]$ possui pelo menos uma raiz em $K$ (equivalentemente, se fatora completamente em fatores de grau $1$ sobre $K[X]$).

---

### 8.2 — $E/F$ algébrica, e todo $f(X)\in F[X]$ se fatora completamente em fatores de grau 1 em $E[X]$. Prove que $E$ é algebricamente fechado.

**Solução.** Seja $g(X)\in E[X]$ não-constante; queremos mostrar que $g$ tem raiz em $E$.

Seja $\alpha$ uma raiz de $g$ numa extensão de $E$ (existe em algum fecho algébrico). Seja $K=F(\text{coeficientes de } g)\subseteq E$. Como $E/F$ é algébrica, os coeficientes de $g$ são algébricos sobre $F$, e sendo em número finito, $[K:F]<\infty$.

Como $\alpha$ é raiz de $g\in K[X]$, $\alpha$ é algébrico sobre $K$, logo $[K(\alpha):K]<\infty$. Pela torre,
$$[K(\alpha):F] = [K(\alpha):K]\cdot[K:F] < \infty,$$
logo $\alpha$ é algébrico sobre $F$ (está numa extensão finita de $F$).

Seja $p(X)=\mathrm{Irr}(\alpha,F)\in F[X]$. Por hipótese, $p$ se fatora completamente em fatores lineares em $E[X]$:
$$p(X) = c\prod_{i=1}^{k}(X-\beta_i), \qquad \beta_i\in E.$$
Como $p(\alpha)=0$ e o anel de polinômios sobre um corpo (aqui, sobre $E(\alpha)$, que contém tanto $E$ quanto $\alpha$) é domínio de fatoração única, $\alpha$ deve coincidir com algum $\beta_i$. Logo
$$\alpha = \beta_i \in E.$$

Ou seja, toda raiz de todo polinômio não-constante de $E[X]$ está em $E$. Logo $E$ é algebricamente fechado. $\blacksquare$

---

## Checklist de revisão rápida — Seção 8

- [ ] Definição exata (raiz para todo polinômio não-constante).
- [ ] Prova de 8.2: reduzir raiz de polinômio sobre $E$ a raiz de polinômio mínimo sobre $F$ (via torres de graus finitos), depois usar a hipótese de fatoração completa sobre $F[X]$.
- [ ] Ideia central a guardar: numa extensão algébrica $E/F$, se todo polinômio de $F[X]$ já se fatora completamente em $E$, então $E$ "fecha" tudo — não só os polinômios de $F[X]$, mas também os de $E[X]$, porque as raízes destes últimos acabam sendo algébricas sobre $F$ também (via torre finita).

---

## Observação sobre o restante da lista

A Lista 2 também contém as seções **9 (Extensões normais)** e **10 (Grupo de Galois)**, que não foram incluídas neste material por não fazerem parte do conteúdo da sua prova (itens 6, 7 e 8 do programa). Se a prova mudar de escopo, esses exercícios podem ser resolvidos com o mesmo padrão de raciocínio usado nos três arquivos desta série (torres de graus, polinômios mínimos, irredutibilidade).

**Arquivo anterior:** `07_Extensao_Algebrica.md`.
