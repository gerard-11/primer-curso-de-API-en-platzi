const api= axios.create({
    baseURL: 'https://api.thecatapi.com/v1' 
});
api.defaults.headers.common['x-api-key'] ='live_VHZ0Tontrj2GYBXFvJqHa40A3sSi6Luicd6yVCxITcEktXPVTppVEaeHN8DqBuCa';
const API_URL_RANDOM='https://api.thecatapi.com/v1/images/search?limit=2'; 
const API_URL_FAVORITES='https://api.thecatapi.com/v1/favourites'
const API_URL_FAVORITES_DELETE= (id)=>`https://api.thecatapi.com/v1/favourites/${id}`
const API_URL_UPLOAD='https://api.thecatapi.com/v1/images/upload'
const spanError= document.getElementById('error');

async function traerGatosAleatorios() { 
    const res = await fetch(API_URL_RANDOM); 
    const data = await res.json(); 
    console.log('random')
    console.log(data)

    if (res.status !== 200){ 
        spanError.innerHTML='Hubo un error' + res.status;
    } else{
    const img1 = document.getElementById('img1');
    const img2 = document.getElementById('img2');
    const btn1=document.getElementById('btn1')
    const btn2=document.getElementById('btn2')

    img1.src = data[0].url; 
    img2.src = data[1].url; 

    btn1.onclick= ()=> guardarFavoritos(data[0].id)
    btn2.onclick= ()=> guardarFavoritos(data[1].id)
    }
};


async function crearFavoritos() {
    const res= await fetch(API_URL_FAVORITES,{
        method: 'GET',
        headers: {
            'x-api-key':'live_VHZ0Tontrj2GYBXFvJqHa40A3sSi6Luicd6yVCxITcEktXPVTppVEaeHN8DqBuCa',
        }
    });

    const data= await res.json ()
    console.log('favoritos')
    console.log(data)

    if(res.status !==200){
         spanError.innerHTML='Hubo un error' + res.status + data.message;
    } else{
        const section= document.getElementById('favoritesMichis');
            section.innerHTML= "";

            const h2=document.createElement('h2')
            const h2Text= document.createTextNode('Michis favoritos')
            h2.id='tituloFavs'
            h2.appendChild(h2Text)
            section.appendChild(h2)

        data.forEach(michi=>{
            const article= document.createElement('article');
            const img=document.createElement('img');
            const btn=document.createElement('button');
            const btnText= document.createTextNode('Sacar al gatito de favoritos');

            img.src=michi.image.url
            img.width=150
            btn.onclick= ()=> borrarFavoritos(michi.id)
            btn.appendChild(btnText);
            article.appendChild(img)
            article.appendChild(btn)
            section.appendChild(article)
            
        })
    }
};

async function guardarFavoritos(id){
    const {data, status }= await api.post('/favourites',{
        image_id: id,}
    )
    /* const res= await fetch(API_URL_FAVORITES,{
        method: 'POST', 
        headers:{
            'Content-Type': 'application/json',
            'x-api-key': 'live_VHZ0Tontrj2GYBXFvJqHa40A3sSi6Luicd6yVCxITcEktXPVTppVEaeHN8DqBuCa'
        },
        body: JSON.stringify({
            image_id: id
        }),
    });
    const data= await res.json(); */

    console.log('save')

     if(status !==200){
         spanError.innerHTML='Hubo un error' + res.status + data.message;
    }else {
        console.log('GATO GUARDADO ');
        crearFavoritos()
        traerGatosAleatorios()
    } 
};

async function borrarFavoritos(id){
    const res= await fetch(API_URL_FAVORITES_DELETE(id),{
        method: 'DELETE', 
        headers: {
             'x-api-key': 'live_VHZ0Tontrj2GYBXFvJqHa40A3sSi6Luicd6yVCxITcEktXPVTppVEaeHN8DqBuCa'
        }
       
    });
    const data= await res.json();

    if(res.status !==200){
         spanError.innerHTML='Hubo un error' + res.status + data.message;
    }else {
        console.log('GATO ELIMINADO ok')
        crearFavoritos()
        traerGatosAleatorios()
    } 
}

async function subirFotoGato(){
    const form= document.getElementById('subiendoForm')
    const formData= new FormData(form)
    console.log(formData.get('file'))
    const res= await fetch(API_URL_UPLOAD,{
        method: 'POST',
        headers: {
            'x-api-key':'live_VHZ0Tontrj2GYBXFvJqHa40A3sSi6Luicd6yVCxITcEktXPVTppVEaeHN8DqBuCa',
        },
        body: formData,
    });
    const data= await res.json();
    console.log(data)
     if(res.status !==200){
         spanError.innerHTML='Hubo un error' + res.status;
    }else {
        console.log('GATO SUBIDO CON EXITO')

    } 
}
traerGatosAleatorios()
crearFavoritos()







