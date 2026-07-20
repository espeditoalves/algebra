# Em que momento eu devo usar o Teorema da Torre?

> Nota complementar a `Grau_de_uma_extensao_exemplo.md` (o que é grau) e `exercicios/7.3_alpha_raiz3_i.md` (onde surgiu essa dúvida, na checagem de consistência do item b).

---

## O gatilho: quando você "vê" a Torre

O Teorema da Torre diz: sempre que você tem uma cadeia de corpos
$$F \subseteq E \subseteq K,$$
vale
$$[K:F] = [K:E]\cdot[E:F].$$

Não é algo que você usa sempre — é uma ferramenta que aparece exatamente **quando você tem uma cadeia de três corpos** e conhece (ou consegue calcular facilmente) duas das três peças, querendo achar a terceira. O gatilho é: **você quer $[K:F]$, mas é mais fácil calcular os dois pedaços separados** ($[K:E]$ e $[E:F]$) do que calcular $[K:F]$ de uma vez só.

Isso acontece de **duas formas diferentes** na prática.

---

## Modo 1 — usar a Torre pra **calcular** um grau desconhecido

Você sabe $[E:F]$ e $[K:E]$, e quer $[K:F]$: multiplica os dois. Foi assim que resolvemos o **exercício 6.1**: você não calcula $[\mathbb{Q}[\sqrt3,i]:\mathbb{Q}]$ direto (seria complicado, teria que achar a base de 4 elementos na mão). Em vez disso, monta a cadeia
$$\mathbb{Q} \subseteq \mathbb{Q}[\sqrt3] \subseteq \mathbb{Q}[\sqrt3,i],$$
calcula cada "degrau" separadamente ($2$ e $2$), e multiplica: $2\times2=4$. Aqui a Torre **é o método de cálculo**, não um extra.

## Modo 2 — usar a Torre pra **conferir** uma resposta já obtida por outro caminho

É o que aparece na checagem de consistência do exercício 7.3(b). Ali, já sabíamos de **outra fonte** (o item (a), calculado direto) que $[\mathbb{Q}[\alpha]:\mathbb{Q}]=4$. Depois, calculando por um caminho **diferente** — achando $[\mathbb{Q}[\sqrt3]:\mathbb{Q}]=2$ e $[F[\alpha]:F]=2$ separadamente — multiplicamos e conferimos que dá o mesmo $4$. Aqui a Torre não estava calculando nada de novo: estava **auditando** se duas contas feitas por caminhos diferentes são consistentes entre si.

---

## Como identificar a cadeia certa (o passo que exige prática)

O trabalho real não é "aplicar a fórmula" — é **enxergar qual corpo do meio** ($E$) faz sentido usar. A regra de bolso: quando você tem uma extensão gerada por **vários elementos** ($u,v,\dots$) ou quando o enunciado já te dá corpos intermediários "de graça" (como $F=\mathbb{Q}[\sqrt3]$ no exercício 7.3b), o corpo do meio natural é:

$$F_{\text{meio}} = \mathbb{Q}(\text{um gerador}) \quad\longrightarrow\quad K = \mathbb{Q}(\text{todos os geradores}).$$

No caso do exercício 7.3(b): o corpo do meio é $\mathbb{Q}[\sqrt3]$ (já dado no enunciado do item), e $K=\mathbb{Q}[\alpha]=\mathbb{Q}[\sqrt3,i]$ (sabemos que são iguais, do exercício 6.1). A cadeia $\mathbb{Q}\subseteq\mathbb{Q}[\sqrt3]\subseteq\mathbb{Q}[\alpha]$ já estava montada pelo próprio enunciado — só faltou multiplicar os graus dos dois degraus.

---

## Resumo prático

| Situação | O que fazer |
|---|---|
| Você quer $[K:F]$ e ele é difícil de calcular direto | Ache um corpo $E$ no meio, calcule $[E:F]$ e $[K:E]$ separadamente, multiplique |
| Você já calculou algo de dois jeitos diferentes | Use a Torre num deles pra conferir se bate com o outro (sanity check) |
| Você tem $[K:F]$ e $[E:F]$, quer $[K:E]$ | Divida: $[K:E]=[K:F]/[E:F]$ |
