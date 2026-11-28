
import { useState, useEffect } from 'react'
import type { Manga } from '../data/tipos'
import CardManga from './CardManga'

function ListaMangas() {
  const [mangas, setMangas] = useState<Manga[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    fetch('/arquivo-inexistente.json')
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
        <div className="grade-mangas">
          {mangas.map((manga) => (
            <CardManga key={manga.id} manga={manga} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ListaMangas
