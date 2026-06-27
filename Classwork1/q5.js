const arr=[12,212,21,13]
const b=arr.map((arr)=>{
        return arr**2
    })
console.log(b)

const c=arr.filter((arr)=>{
    return arr%2==0
})
console.log(c)

const d=arr.reduce((arr,sum)=>{
    return sum+=arr
})
console.log(d)