function makeCoffee(drink:string): Promise <string>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(drink === 'раф'){
            reject(new Error("молоко закончилось"))
        }else{
            resolve(`${drink} готов`)
        }
        }, 2000)
    })
}

async function order(drink:string){
    console.log(`Заказал ${drink}`)
    try{
        const coffe = await makeCoffee(drink)
        console.log("получил", coffe)
    }catch(error){
        console.log("не вышло", error)
    }finally{
        console.log("Отошел от стойки")
    }
}
order("латте")
console.log("сел за столик")