
import { useState, useEffect } from 'react'
import type { Manga } from '../data/tipos'
import CardManga from './CardManga'

function ListaMangas() {
  const [mangas, setMangas] = useState<Manga[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [busca, setBusca] = useState('')

  useEffect(() => {
    fetch('/mangas.json')
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error('Falha na requisição')
        }

        return resposta.json()
      })
      .then((dados: Manga[]) => {
        setMangas(dados)
      })
      .catch(() => {
        setErro('Não foi possível carregar os mangás. Tente novamente mais tarde.')
      })
      .finally(() => {
        setCarregando(false)
      })
  }, [])

  const termoBusca = busca.trim().toLowerCase()

  const mangasFiltrados = mangas.filter((manga) =>
    manga.titulo.toLowerCase().includes(termoBusca) ||
    manga.autor.toLowerCase().includes(termoBusca) ||
    manga.genero.toLowerCase().includes(termoBusca)
  )

  return (
    <section id="mangas" className="biblioteca">
      <h2>Biblioteca de Mangás</h2>
      <p>Confira nossas recomendações de leitura.</p>

      {carregando ? (
        <p className="mensagem-carregando" role="status">
          Carregando mangás...
        </p>
      ) : erro ? (
        <p className="mensagem-erro" role="alert">
          {erro}
        </p>
      ) : (
        <>
          <div className="area-busca">
            <label htmlFor="busca-mangas">Buscar mangás</label>

            <input
              id="busca-mangas"
              type="search"
              placeholder="Digite um título, autor ou gênero..."
              value={busca}
              onChange={(evento) => setBusca(evento.target.value)}
            />

            <p className="resultado-busca">
              {mangasFiltrados.length} mangá(s) encontrado(s)
            </p>
          </div>

          {mangasFiltrados.length === 0 ? (
            <p className="mensagem-sem-resultados">
              Nenhum mangá encontrado.
            </p>
          ) : (
            <div className="grade-mangas">
              {mangasFiltrados.map((manga) => (
                <CardManga key={manga.id} manga={manga} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default ListaMangas
