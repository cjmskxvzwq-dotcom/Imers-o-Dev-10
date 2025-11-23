# 📚 Base de Conhecimento de Tecnologias

Este é um projeto de front-end que funciona como uma base de conhecimento para diversas tecnologias de programação, frameworks e ferramentas. A aplicação exibe as informações em formato de cards e permite a busca dinâmica para filtrar os resultados.

## ✨ Funcionalidades

- **Visualização de Tecnologias**: Exibe uma lista de tecnologias com nome, descrição, ano de criação e um link para a documentação oficial.
- **Busca Dinâmica**: Filtra os cards com base no termo digitado no campo de busca, pesquisando tanto no nome quanto na descrição da tecnologia.
- **Design Responsivo**: A interface se adapta a diferentes tamanhos de tela, de desktops a dispositivos móveis.
- **Carregamento de Dados via JSON**: As informações são carregadas de um arquivo `data.json`, tornando fácil a manutenção e adição de novos conteúdos.

---

## 🚀 Como Executar o Projeto

Como este projeto utiliza a API `fetch` para carregar um arquivo local (`data.json`), abri-lo diretamente no navegador (`file://...`) pode causar um erro de CORS (Cross-Origin Resource Sharing).

A maneira recomendada é servir os arquivos através de um servidor local.

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/seu-repositorio.git
    ```

2.  **Navegue até a pasta do projeto:**
    ```bash
    cd seu-repositorio
    ```

3.  **Inicie um servidor local:**
    Se você tiver o Python instalado, pode usar o seguinte comando:
    ```bash
    # Para Python 3
    python -m http.server
    ```
    Se você tiver o Node.js e o `npx` instalado, pode usar:
    ```bash
    npx serve
    ```

4.  **Abra no navegador:**
    Acesse o endereço `http://localhost:8000` (ou o endereço indicado pelo servidor) no seu navegador.

---

## 📂 Estrutura do Projeto

```
Base de Conhecimento/
├── 📄 index.html       # Estrutura principal da página
├── 🎨 style.css        # Estilos para a aplicação
├── ⚙️ script.js        # Lógica de busca e renderização dos cards
└── 📦 data.json        # Banco de dados com as informações das tecnologias
```

- **`index.html`**: Contém a estrutura HTML básica, incluindo o cabeçalho, a área de busca e o container onde os cards são inseridos.
- **`style.css`**: Responsável por toda a estilização da página, incluindo o layout responsivo e a aparência dos cards.
- **`script.js`**: Contém a lógica principal da aplicação. Ele busca os dados do `data.json`, renderiza os cards na tela e implementa a funcionalidade de filtro da busca.
- **`data.json`**: Arquivo que armazena os dados de cada tecnologia em formato JSON. É o "banco de dados" da aplicação.

---

## 🤝 Como Contribuir

Contribuições são muito bem-vindas! Se você quiser adicionar uma nova tecnologia ou corrigir alguma informação, basta editar o arquivo `data.json`.

1.  Faça um **Fork** deste repositório.
2.  Crie uma nova **Branch** (`git checkout -b feature/nova-tecnologia`).
3.  Adicione o novo objeto de tecnologia ao array no arquivo `data.json`, seguindo o formato abaixo:
    ```json
    {
      "nome": "Nome da Tecnologia",
      "descricao": "Uma breve descrição sobre o que é e para que serve.",
      "data_criacao": "Ano de criação",
      "link": "https://link-para-documentacao.com/",
      "tags": ["tag1", "tag2"]
    }
    ```
4.  Faça o **Commit** das suas alterações (`git commit -m 'Adiciona a tecnologia X'`).
5.  Faça o **Push** para a sua Branch (`git push origin feature/nova-tecnologia`).
6.  Abra um **Pull Request**.

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

---

Feito com ❤️ por Seu Nome
