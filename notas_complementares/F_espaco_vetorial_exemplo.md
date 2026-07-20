# O que significa "$E$ é um $F$-espaço vetorial" — exemplo prático

> Nota complementar ao arquivo `material_estudo/06_Extensao_Finita_de_Corpos.md`, referente à afirmação:
> "Se $F \subseteq E$ são corpos, $E/F$ é uma extensão de corpos, e $E$ é naturalmente um $F$-espaço vetorial."

---

## O exemplo: $E = \mathbb{Q}(\sqrt2)$, $F = \mathbb{Q}$

$E = \mathbb{Q}(\sqrt2) = \{a + b\sqrt2 : a,b \in \mathbb{Q}\}$ é um corpo (soma, produto e inverso de elementos dessa forma continuam dessa forma).

Agora, **esqueça por um momento que $E$ é um corpo** (esqueça que dá pra multiplicar dois elementos de $E$ entre si) e olhe só pra estrutura de "soma de elementos de $E$" + "multiplicar um elemento de $E$ por um escalar de $F=\mathbb{Q}$". É exatamente a estrutura de um espaço vetorial:

- **Vetores** = elementos de $E$, por exemplo $u = 3+2\sqrt2$, $v = -1+5\sqrt2$.
- **Escalares** = elementos de $F=\mathbb{Q}$, por exemplo $\lambda = \tfrac{1}{2}$.
- **Soma de vetores:** $u+v = (3+2\sqrt2)+(-1+5\sqrt2) = 2+7\sqrt2 \in E$. ✓ fecha em $E$.
- **Multiplicação por escalar:** $\lambda \cdot u = \tfrac12(3+2\sqrt2) = \tfrac32+\sqrt2 \in E$. ✓ fecha em $E$.

Repare que **não** multiplicamos $u$ por $v$ (isso usaria a estrutura de corpo de $E$, não de espaço vetorial). O que importa aqui é só: dá pra somar vetores e dá pra "esticar/encolher" um vetor por um número racional — exatamente os dois ingredientes de um espaço vetorial.

## Base e dimensão

Todo elemento de $E$ se escreve de forma **única** como
$$a\cdot 1 + b\cdot\sqrt2, \qquad a,b\in\mathbb{Q}.$$

Isso é literalmente dizer que $\{1,\sqrt2\}$ é uma **base** de $E$ como $\mathbb{Q}$-espaço vetorial — cada vetor de $E$ é combinação linear desses dois "vetores base", com coeficientes racionais. Como a base tem 2 elementos:
$$\dim_\mathbb{Q} E = 2 = [\mathbb{Q}(\sqrt2):\mathbb{Q}].$$

É exatamente isso que a definição $[E:F]:=\dim_F E$ está capturando: **o grau da extensão é o número de "coordenadas" que você precisa pra descrever qualquer elemento de $E$ usando escalares de $F$.**

## Segundo exemplo, pra fixar: $E=\mathbb{C}$, $F=\mathbb{R}$

Todo número complexo se escreve como $a+bi$ com $a,b\in\mathbb{R}$, de forma única. Base $\{1,i\}$, $\dim_\mathbb{R}\mathbb{C}=2$. É o mesmo fenômeno de $\mathbb{R}^2$ com base canônica — só que aqui os "vetores" também sabem se multiplicar entre si (porque $\mathbb{C}$ é corpo), o espaço vetorial é só uma "camada" de estrutura que ele carrega.

## Um exemplo de grau maior: $E=\mathbb{Q}(\sqrt[3]2)$, $F=\mathbb{Q}$

Base $\{1,\sqrt[3]2,\sqrt[3]4\}$ ($\sqrt[3]4=(\sqrt[3]2)^2$), $\dim_\mathbb{Q}E=3$. Todo elemento se escreve, de forma única, como
$$a + b\sqrt[3]2 + c\sqrt[3]4, \qquad a,b,c\in\mathbb{Q}.$$

Aqui fica claro por que $F(u)\cong F[X]/(p(X))$ com base $\{1,u,\dots,u^{n-1}\}$ (ver `06_Extensao_Finita_de_Corpos.md`): o polinômio mínimo tem grau 3, e as potências de $u$ até grau $n-1$ formam a base.
