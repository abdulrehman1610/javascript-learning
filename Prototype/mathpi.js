const pi = Math.PI

console.log(Object.getOwnPropertyDescriptor(Math,"PI"));



Object.defineProperty(Math,'PI',{
    writable:true,
    enumerable:true
})

