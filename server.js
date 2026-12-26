// cteaying our product
const express = require('express');
const app = express();

// ;reads incoming json data
app.use(express.json());

// products
let products = [
    {
        id:1,
        name:"laptop",
        price: 45000,
        quantity: 5
    },
    {
        id:2,
        name:"phone",
        price:150000,
        quantity:10
    },
    {
        id:3,
        name:"bed",
        price:70000,
        quantity:15
    }
]


// all our product
app.get('/products', (req, res)=>{
    res.json(products);
})

app.get('/products/:id', (req, res)=>{
    const product = products.find((item) => {
        return item.id === parseInt(req.params.id);
    });

    if (!product){
        return res.status(404).json({
            message: "product not found"
        })
    }

    res.json(product);
});

app.post('/products', (req, res)=>{
    const newProduct = {
        id:products.length + 1,
        name:req.body.name,
        price:req.body.price,
        quantity:req.body.quantity
    };

    products.push(newProduct);

    res.status(201).json(newProduct);
})

app.put('/products/:id', (req, res)=>{
    const product = products.find((item) => {
        return item.id === parseInt(req.params.id);
    });

    if (!product){
        return res.status(404).json({
            message: "product not found"
        })
    }

    product.name = req.body.name;
    product.price = req.body.price;
    product.quantity = req.body.quantity;

    res.json({
        message: "product updated successfully",
        product: product    
    });
});


app.delete('/products/:id', (req, res) => {
    const product = products.find((item) =>{
        return item.id === parseInt(req.params.id);
    })

    if (!product) {
        return res.status(404).json({
            message:"product not found"
        })
    }

    products = products.filter((item) =>{
        return item.id !== parseInt(req.params.id);  
    })

    res.json({
        message: "product deleted successfully"
    });
})
// starts our server
const PORT = 3000;
app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`)
})

