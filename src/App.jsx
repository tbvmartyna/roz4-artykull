
import './App.css'

//nazwa funkcji: ArticleCard
//opis: komponent reprezentuj¹cy pojedynczy artyku³
//parametry: brak
//zwraca: JSX z tytu³em, kategori¹, opisem i linkiem do dalszego czytania
//autor: Martyna Kontkiewicz


function ArticleCard() {
    return (
        <article className="article-card">
            <h2>Tytul artykulu</h2>
            <span className="category">Kategoria</span>
            <p>Krotki opis artykulu.</p>
            <a href="https://vite.dev/" className="read-more">
                Czytaj dalej
            </a>
        </article>
    )
}
//nazwa funkcji: App
//opis: g³ówny komponent aplikacji, który renderuje sekcjê z artyku³ami
//parametry: brak
//zwraca: JSX z sekcj¹ zawieraj¹c¹ trzy komponenty ArticleCard
//autor: Martyna Kontkiewicz
function App() {
 

    return (
        <>
          
            <section id="articles">
                <ArticleCard />
                <ArticleCard />
                <ArticleCard />
            </section>

           
        </>
    )
}

export default App
