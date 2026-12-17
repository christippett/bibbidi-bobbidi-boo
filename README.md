# Research Archive — `bibbidibobbidi.boo`

Archival digital edition and typesetting source for:

> **On the Vanishing of the Salagadoola–Mechicca–Boola Monomial and Associated Cubic Degeneracies in Commutative Rings**  
> Mr. H. Garrison  
> *Division of Primary Arithmetic and Algebraic Studies, South Park Elementary*  
> *Journal of Mathematical Research*, Vol. 15, No. 3, pp. 123–456 (May 11, 2011)  
> DOI: `10.1234/jmr.2011.0123` · `arXiv:1105.4192v1 [math.AC]` · MSC 2010: `13A15, 13P10, 14R10, 16Y60`

- **Published Edition:** <https://bibbidibobbidi.boo>
- **Author Dossier:** <https://bibbidibobbidi.boo/authors/mr-garrison/>
- **Conference Lecture Recording:** <https://www.youtube.com/watch?v=205y2r0cDjY>

## Scope of the Monograph

This repository preserves the canonical electronic text of the monograph analyzing the overdetermined five-equation system $\mathcal{S}$ over an arbitrary commutative unital ring $R$:

$$
\begin{aligned}
x &= \operatorname{salagadoola}\cdot\operatorname{mechicca}\cdot\operatorname{boola}, & (1) \\
y &= \operatorname{bibbidi} - \operatorname{bobbidi} - \operatorname{boo}, & (2) \\
x + y &= y, & (3) \\
x &= 0, & (4) \\
x &= \operatorname{bibbidi} - \operatorname{bobbidi}^3 - \operatorname{boo}. & (5)
\end{aligned}
$$

### Principal Results Archived

- **Cancellation Axiomatics (§2):** Formal derivation of $(3) \Rightarrow (4)$ in cancellative additive monoids (Lemma 2.1), alongside counterexamples in the tropical min-plus semiring $\mathbb{T}$ and the Boolean semiring $\mathbb{B}$ establishing the independence of $(4)$ in non-cancellative settings (Remark 2.2).
- **Reduced Gröbner Basis & Lexical Decoupling (§3):** Computation of the unique reduced Gröbner basis $G = \{x,\, y - \beta^3 + \beta,\, \alpha - \beta^3 - \gamma,\, \sigma\mu\beta_0\}$ under pure lexicographic ordering (Theorem 3.1), yielding the univariate cubic reduction $y = \operatorname{bobbidi}(\operatorname{bobbidi} - 1)(\operatorname{bobbidi} + 1)$ independent of $\operatorname{bibbidi}$ and $\operatorname{boo}$ (Corollary 3.2), together with the Krull dimension $\dim(A) = 4$, minimal primary decomposition, and singular locus of $\operatorname{Spec}(P/I)$ (Proposition 3.3).
- **Arithmetic & Ring-Theoretic Obstructions (§4):** Universal divisibility $6 \mid y$ over $\mathbb{Z}$ (Theorem 4.1), total collapse $y = 0$ over $\mathbb{F}_q$ if and only if $q \in \{2, 3\}$ (Proposition 4.2), and zero-divisor obstructions illustrated concretely in $\mathbb{Z}/30\mathbb{Z}$ with no vanishing lexical factor (Theorem 4.3).
- **Real-Analytic Stability & Extensions (§5–§6):** Sharp sub-unitary bound $|y| \le \frac{2}{3\sqrt{3}}$ on $|\operatorname{bobbidi}| \le 1$, followed by open problems concerning non-commutative incantatory algebras and odd-prime perturbations $y = \beta^p - \beta$.

## Citation

Scholars referencing the electronic edition or derived computations should cite the published record:

```bibtex
@article{garrison2011salagadoola,
  author  = {Garrison, H.},
  title   = {On the Vanishing of the Salagadoola--Mechicca--Boola Monomial and Associated Cubic Degeneracies in Commutative Rings},
  journal = {Journal of Mathematical Research},
  year    = {2011},
  volume  = {15},
  number  = {3},
  pages   = {123--456},
  doi     = {10.1234/jmr.2011.0123}
}
```

## Archival Structure

```text
.
├── config.toml                   # Zola site metadata and KaTeX 0.19.1 CDN configuration
├── cloudflare.config.ts          # Cloudflare Workers deployment configuration (bibbidibobbidi.boo)
├── content/
│   ├── _index.md                 # Complete monograph manuscript and frontmatter metadata
│   └── authors/
│       └── mr-garrison.md        # Curriculum vitae, appointments, and bibliography
├── templates/                    # HTML templates (base, monograph, author dossier, Open Graph, 404)
└── static/                       # Archival typography, interactive citation/search scripts, and plates
```

## Local Compilation and Publication

The digital edition is compiled statically with [Zola](https://www.getzola.org/) and rendered with KaTeX `0.19.1`. Deployment to `bibbidibobbidi.boo` is managed via Cloudflare Workers (`cf`).

### Prerequisites

- [Zola](https://www.getzola.org/documentation/getting-started/installation/)
- `pnpm` (for deployment scripts)

### Commands

```sh
# Serve a local preview of the archive
pnpm dev

# Compile the static archival build into ./public
pnpm build

# Publish a staging preview build
pnpm preview

# Publish to production (https://bibbidibobbidi.boo)
pnpm deploy
```

## Correspondence

Errata, curriculum inquiries, and correspondence regarding published mathematical work or instructional materials may be directed to `h.garrison@bibbidibobbidi.boo` or addressed to the South Park Elementary faculty office during standard school hours.
