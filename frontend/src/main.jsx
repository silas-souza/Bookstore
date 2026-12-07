
import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'

const API_URL = import.meta.env.VITE_API_URL || '/api'

function App() {
  const [livros, setLivros] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)
  const [busca, setBusca] = useState('')
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('')
  const [livroSelecionado, setLivroSelecionado] = useState(null)
  const [comprando, setComprando] = useState(false)
  const [mensagemCompra, setMensagemCompra] = useState('')

  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [token, setToken] = useState(
    localStorage.getItem('bookstoreToken') || ''
  )
  const [erroLogin, setErroLogin] = useState('')
  const [fazendoLogin, setFazendoLogin] = useState(false)

  // LOGIN
  const fazerLogin = async (event) => {
    event.preventDefault()

    setFazendoLogin(true)
    setErroLogin('')

    try {
      const resposta = await fetch(`${API_URL}/api-token-auth/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: usuario,
          password: senha,
        }),
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error('Usuário ou senha inválidos.')
      }

      localStorage.setItem('bookstoreToken', dados.token)
      setToken(dados.token)
      setSenha('')
      setErroLogin('')
      setMensagemCompra('')
    } catch (error) {
      setErroLogin(error.message)
    } finally {
      setFazendoLogin(false)
    }
  }

  // SAIR DA CONTA
  const sair = () => {
    localStorage.removeItem('bookstoreToken')
    setToken('')
    setMensagemCompra('')
    setErroLogin('')
    setUsuario('')
    setSenha('')
  }

  // REALIZAR COMPRA
  const comprarLivro = async () => {
    if (!livroSelecionado || comprando) return

    if (!token) {
      setMensagemCompra('Faça login para realizar a compra.')
      return
    }

    setComprando(true)
    setMensagemCompra('')

    try {
      const resposta = await fetch(`${API_URL}/orders/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${token}`,
        },
        body: JSON.stringify({
          product: livroSelecionado.id,
          quantity: 1,
          total_price: Number(livroSelecionado.price).toFixed(2),
        }),
      })

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(
          dados.detail || 'Não foi possível registrar o pedido.'
        )
      }

      setMensagemCompra(
        `Compra realizada! Pedido #${dados.id} registrado com sucesso.`
      )
    } catch (error) {
      setMensagemCompra(error.message)
    } finally {
      setComprando(false)
    }
  }

  // FECHAR MODAL COM ESC
  useEffect(() => {
    if (!livroSelecionado) return

    document.body.style.overflow = 'hidden'

    const fecharComEsc = (event) => {
      if (event.key === 'Escape') {
        setLivroSelecionado(null)
      }
    }

    document.addEventListener('keydown', fecharComEsc)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', fecharComEsc)
    }
  }, [livroSelecionado])

  // NORMALIZAR TEXTO DA BUSCA
  const normalizarTexto = (texto) =>
    texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()

  // CARREGAR LIVROS
  useEffect(() => {
    fetch(`${API_URL}/products/`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Erro ao consultar a API')
        }
        return response.json()
      })
      .then(data => {
        setLivros(data.results)
        setCarregando(false)
      })
      .catch(error => {
        console.error('Erro ao buscar livros:', error)
        setErro(true)
        setCarregando(false)
      })
  }, [])

  // BUSCA E FILTRO
  const termoBusca = normalizarTexto(busca)

  const livrosFiltrados = livros.filter(livro =>
    (
      normalizarTexto(livro.name).includes(termoBusca) ||
      normalizarTexto(livro.category_name).includes(termoBusca)
    ) &&
    (
      categoriaSelecionada === '' ||
      livro.category_name === categoriaSelecionada
    )
  )

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <a href="/" className="logo">
            Book<span>store</span>
          </a>

          <nav className="navigation">
            <a href="/">Início</a>
            <a href="#catalogo">Livros</a>
            <a href="#categorias">Categorias</a>
          </nav>

          <input
            className="search"
            type="search"
            placeholder="Buscar livros..."
            value={busca}
            onChange={event => setBusca(event.target.value)}
          />
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <span className="hero-label">
            Seu próximo capítulo começa aqui
          </span>

          <h1>Histórias que inspiram. Conhecimento que transforma.</h1>

          <p>
            Explore nosso catálogo e descubra livros para aprender,
            imaginar e transformar sua maneira de ver o mundo.
          </p>

          <a href="#catalogo" className="primary-button">
            Explorar catálogo
          </a>
        </section>

        <section className="section" id="categorias">
          <div className="section-heading">
            <div>
              <h2>Explore nossas categorias</h2>
              <p>Encontre sua próxima leitura.</p>
            </div>
          </div>

          <div className="catalog">
            {[...new Set(livros.map(livro => livro.category_name))].map(
              categoria => (
                <article
                  className={`book-card categoria-card ${
                    categoriaSelecionada === categoria ? 'categoria-ativa' : ''
                  }`}
                  key={categoria}
                  onClick={() => {
                    setCategoriaSelecionada(
                      categoriaSelecionada === categoria ? '' : categoria
                    )
                    document.getElementById('catalogo')?.scrollIntoView({
                      behavior: 'smooth'
                    })
                  }}
                >
                  <div className="book-info">
                    <span className="book-category">Categoria</span>
                    <h3>{categoria}</h3>
                  </div>
                </article>
              )
            )}
          </div>
        </section>

        <section className="section" id="catalogo">
          <div className="section-heading">
            <div>
              <h2>Nosso catálogo</h2>
              <p>Descubra os livros disponíveis em nossa livraria.</p>
            </div>

            {(categoriaSelecionada || busca) && (
              <button
                className="clear-filter"
                onClick={() => {
                  setCategoriaSelecionada('')
                  setBusca('')
                }}
              >
                Ver todos os livros
              </button>
            )}
          </div>

          {carregando && <p>Carregando livros...</p>}

          {erro && (
            <p>Não foi possível carregar os livros. Tente novamente.</p>
          )}

          {!carregando && !erro && livrosFiltrados.length === 0 && (
            <p>Nenhum livro encontrado.</p>
          )}

          <div className="catalog">
            {livrosFiltrados.map(livro => (
              <article className="book-card" key={livro.id}>
                <div className={`book-cover ${
                  livro.category_name === 'Tecnologia'
                    ? 'cover-tech'
                    : livro.category_name === 'Desenvolvimento Pessoal'
                    ? 'cover-growth'
                    : 'cover-literature'
                }`}>
                  <span>{livro.name}</span>
                </div>

                <div className="book-info">
                  <span className="book-category">
                    {livro.category_name}
                  </span>

                  <h3>{livro.name}</h3>

                  <p>{livro.description}</p>

                  <div className="book-price">
                    R$ {Number(livro.price).toFixed(2).replace('.', ',')}
                  </div>

                  <p className="book-stock">
                    {livro.stock > 0
                      ? `${livro.stock} unidades disponíveis`
                      : 'Produto indisponível'}
                  </p>

                  <button
                    className="details-button"
                    onClick={() => {
                      setMensagemCompra('')
                      setLivroSelecionado(livro)
                    }}
                  >
                    Ver detalhes
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {livroSelecionado && (
          <div
            className="modal-overlay"
            onClick={() => setLivroSelecionado(null)}
          >
            <div
              className="modal-content"
              onClick={event => event.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setLivroSelecionado(null)}
              >
                &times;
              </button>

              <div className={`modal-book-cover ${
                livroSelecionado.category_name === 'Tecnologia'
                  ? 'cover-tech'
                  : livroSelecionado.category_name === 'Desenvolvimento Pessoal'
                  ? 'cover-growth'
                  : 'cover-literature'
              }`}>
                <span>{livroSelecionado.name}</span>
              </div>

              <span className="book-category">
                {livroSelecionado.category_name}
              </span>

              <h2>{livroSelecionado.name}</h2>

              <p>{livroSelecionado.description}</p>

              <div className="book-price">
                R$ {Number(livroSelecionado.price).toFixed(2).replace('.', ',')}
              </div>

              <p className="book-stock">
                {livroSelecionado.stock > 0
                  ? `${livroSelecionado.stock} unidades disponíveis`
                  : 'Produto indisponível'}
              </p>

              {!token ? (
                <form className="login-form" onSubmit={fazerLogin}>
                  <h3>Entre para comprar</h3>

                  <input
                    type="text"
                    placeholder="Usuário"
                    value={usuario}
                    onChange={event => setUsuario(event.target.value)}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={event => setSenha(event.target.value)}
                    required
                  />

                  <button
                    type="submit"
                    className="buy-button"
                    disabled={fazendoLogin}
                  >
                    {fazendoLogin ? 'Entrando...' : 'Entrar'}
                  </button>

                  {erroLogin && (
                    <p className="purchase-message">{erroLogin}</p>
                  )}
                </form>
              ) : (
                <>
                  <p className="purchase-message">
                    Você está conectado!
                  </p>

                  <button
                    type="button"
                    className="logout-button"
                    onClick={sair}
                  >
                    Sair da conta
                  </button>

                  <button
                    className="buy-button"
                    onClick={comprarLivro}
                    disabled={comprando || livroSelecionado.stock <= 0}
                  >
                    {comprando
                      ? 'Processando...'
                      : livroSelecionado.stock > 0
                      ? 'Comprar agora'
                      : 'Produto indisponível'}
                  </button>

                  {mensagemCompra && (
                    <p className="purchase-message">
                      {mensagemCompra}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="container">
          Bookstore — Sua próxima leitura começa aqui.
        </div>
      </footer>
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
