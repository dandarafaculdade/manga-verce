
import Cabecalho from './components/Cabecalho'
import ListaMangas from './components/ListaMangas'
import ListaPersonagens from './components/ListaPersonagens'
import Rodape from './components/Rodape'
import './App.css'

function App() {
  return (
    <>
      <Cabecalho />

      <main>
        <section id="inicio" className="destaque">
          <div className="destaque-conteudo">
            <span className="destaque-etiqueta">
              O universo japonês em suas mãos
            </span>

            <h1>
              Explore o universo dos <span>mangás.</span>
            </h1>

            <p>
              Descubra novas histórias, conheça personagens
              incríveis e encontre sua próxima leitura favorita.
            </p>

            <a href="#mangas" className="botao-explorar">
              Explorar mangás →
            </a>
          </div>

          <div className="destaque-imagem">
            <img
              src="/banner-manga.jpg"
              alt="Colagem de mangás japoneses"
            />
          </div>
        </section>

        <ListaMangas />
        <ListaPersonagens />
      </main>

      <Rodape />
    </>
  )
}

export default App
