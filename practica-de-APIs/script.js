const URL_LIMIT= 'https://pokeapi.co/api/v2/pokemon?limit=10&offset=11'

async function llamarPokemon(){
    const res= await fetch(URL_LIMIT);
    const data= await res.json();
    const lista= data.results // lista son los 10 objetos que hay dentro del array result
    console.log(data)  

       lista.forEach(pokemon => { //tambien se puede hacer esto= data.results.forEach(), sacamos el valor de la url de cada pokemon 
        const url= pokemon.url //por cada elemento del array accede a su valor url y guardalo en la const url
            fetch(url) // aqui vamos a traer los datos que haya en cada una de las url pedidas 
            .then(res=> res.json()) //despues conviertelas a texto para poder leerlas aqui en el js
            .then((detalle) => { // vamos a buscar en detalle la imagen de cada pokemon y por cada una haz lo siguiente
                const imagen= detalle.sprites.other['official-artwork'].front_default;
                const section= document.getElementById('listaPokemones')
                const article=document.createElement('article') // se crea un article por cada pokemon iterado 
                const h2=document.createElement('h2')
                const h2Text=document.createTextNode (pokemon.name.toUpperCase())
                const img= document.createElement('img')
                img.src=imagen
                img.width=150
                h2.id='tituloTarjetas'
                section.appendChild(article)
                article.appendChild(h2)
                h2.appendChild(h2Text)
                article.appendChild(img) 
                
              console.log(detalle)
            })  
        
       }); //hasta aqui llega el foreach

}

llamarPokemon()
