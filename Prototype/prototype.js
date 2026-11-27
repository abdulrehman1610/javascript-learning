let myHeros = ["Spiderman","Thor"]

let heroPower = {
    thor:"hammer",
    spiderman:"sling",

    getSpideyPower: function(){
        console.log(`My Superpower is:${this.spiderman}`);
        
    }
    
}

heroPower.getSpideyPower();

Object.prototype.ironman = function(){
    console.log("Ironman is present in all objects");
    
}


myHeros.ironman()




