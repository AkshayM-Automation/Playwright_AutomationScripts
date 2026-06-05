console.log("Welcome Akshay to Playwright study");
console.log("All the best");
console.log("you can do it !")


function calc(a,b,addcallback)
{
   return addcallback(a,b)
}

function add(x,y)
{
    return x+y
}

console.log(calc(5,3,add))


let a=[]

console.log(a)
console.log(typeof(a))

/*let b=[]
b[0]=*/    

let b=[10,20,30]
console.log(b)
console.log(b.length)

//method 2 declaring an array using 'new' keyword and Array() - constructor

let arr=new Array(10,20,50,5055,635)
console.log(arr)
console.log(arr.length)
console.log(typeof(arr))

let empName=["aks","fsfs",'sdfs',"fsfd"]

for(let i=0; i<empName.length; i++)
{
    console.log(empName[i])
}

//search an element in an array 

function search(ele,arr)
{
    let flag=false
    for(let i=0;i<arr.length;i++)
    {
        if((arr[i])===ele)
        {
            console.log("element found")
            flag=true
            break;
        }
    }
    if(flag===false)
    {
        console.log("element not found")
    }
    
}

let myarr=[10,30,50,60];
let search_element=3333
search(search_element,myarr)