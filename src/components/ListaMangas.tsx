
import { useState, useEffect } from 'react'
import type { Manga } from '../data/tipos'
import CardManga from './CardManga'

function ListaMangas() {
  const [mangas, setMangas] = useState<Manga[]>([])

  useEffect(() => {
    fetch('/mangas.json')
      .then((resposta) => resposta.json())
      .then((dados: Manga[]) => {
        setMangas(dados)
      })
  }, [])

  return (
    <section id="mangas" className="biblioteca">
      <h2>Biblioteca de Mangás</h2>
      <p>Confira nossas recomendações de leitura.</p>

      <div className="grade-mangas">
        {mangas.map((manga) => (
          <CardManga key={manga.id} manga={manga} />
        ))}
      </div>
    </section>
  )
}

export default ListaMangas
