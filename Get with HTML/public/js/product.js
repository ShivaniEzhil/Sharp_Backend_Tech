function onclickHandler(event) {
    event.preventDefault()
    const product = event.target.productName.value;

    const obj = {
        "productName" : product
    }

    axios.post('/api/products', obj)
        .then((result)=>{
            console.log(result.data.value)
        })
        .catch((error) => {
            console.log(error);
        })
}