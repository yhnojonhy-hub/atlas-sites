# atlas-sites

[Catálogo público no GitHub Pages](https://yhnojonhy-hub.github.io/atlas-sites/) · [Painel oficial do AtlasMeme](https://atlasmeme.opcore.com.br/)

O Pages é um índice estático: a raiz encaminha ao catálogo do motor e preserva o [ensaio legado Prova Farol](./sites/prova-farol/). Esse ensaio não emitiu token. O repositório não contém um espelho dos projetos nem recebe os dados de execução.

A fonte para cada projeto atual é a página `/p/<slug>` do motor ou o domínio canônico informado por ela. Não copie para o Pages mints, pools, carteiras, estados de lock, cotações ou kits sociais: eles podem mudar. Um checkout local ou homologação usa sua própria configuração e não constitui evidência de lançamento em produção.

Para validar os links internos e a separação entre arquivo e aplicação sem acessar a rede nem publicar:

```sh
node --test tests/catalogo.test.cjs
```
