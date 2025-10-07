const cat_result = document.getElementById("cat_result");
const dog_result = document.getElementById("dog_result");
const cat_btn = document.getElementById("cat_btn");
const dog_btn = document.getElementById("dog_btn");


const getCat = ()=>{
    fetch('https://api.thecatapi.com/v1/images/search')
    .then(response => response.json())
    .then(data=>{
        cat_result.innerHTML = `<img src=${data[0].url} alt="cat image"> `;
    })
    .catch(error => console.log(error));
}

const getDog = ()=>{
    fetch('https://dog.ceo/api/breeds/image/random')
    .then(response => response.json())
    .then(data=>{
        dog_result.innerHTML = `<img src=${data.message} alt="dog image"> `;
    })
    .catch(error => console.log(error));
}