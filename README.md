# 📚 Bookstore

API REST de uma livraria, desenvolvida com **Django** e **Django REST Framework**. O projeto permite gerenciar produtos (livros) e pedidos por meio de endpoints HTTP.

## 🚀 Tecnologias

- [Python 3.13+](https://www.python.org/)
- [Django 6](https://www.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [PostgreSQL](https://www.postgresql.org/) (via `psycopg2-binary`)
- [Poetry](https://python-poetry.org/) para gerenciamento de dependências
- [pytest](https://docs.pytest.org/) e [factory_boy](https://factoryboy.readthedocs.io/) para testes
- GitHub Actions para integração contínua

## 📁 Estrutura do projeto

```
Bookstore/
├── .github/workflows/   # Pipelines de CI (GitHub Actions)
├── api/                 # Rotas e camada de API
├── bookstore/           # Configurações do projeto Django
├── order/               # App de pedidos
├── product/             # App de produtos
├── manage.py
├── pyproject.toml
└── poetry.lock
```

## ✅ Pré-requisitos

- Python 3.13 ou superior
- [Poetry](https://python-poetry.org/docs/#installation)
- PostgreSQL em execução

## ⚙️ Instalação

1. Clone o repositório:

```bash
git clone https://github.com/silas-souza/Bookstore.git
cd Bookstore
```

2. Instale as dependências:

```bash
poetry install
```

3. Ative o ambiente virtual:

```bash
poetry env activate
```

> Use o comando que o Poetry exibir para ativar o ambiente, ou prefixe os comandos abaixo com `poetry run`.

4. Configure o banco de dados PostgreSQL em `bookstore/settings.py` (ou via variáveis de ambiente, caso o projeto esteja configurado para isso).

5. Aplique as migrações:

```bash
python manage.py migrate
```

6. Inicie o servidor de desenvolvimento:

```bash
python manage.py runserver
```

A aplicação estará disponível em `http://127.0.0.1:8000/`.

## 🧪 Testes

```bash
pytest
```

## 🔄 Integração contínua

O repositório possui workflows do GitHub Actions em `.github/workflows/` para automatizar as verificações do projeto a cada alteração.

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature: `git checkout -b feature/minha-feature`
3. Faça o commit das alterações: `git commit -m "feat: minha feature"`
4. Envie para o repositório remoto: `git push origin feature/minha-feature`
5. Abra um Pull Request

## 👤 Autor

**Silas Souza** — [@silas-souza](https://github.com/silas-souza)
