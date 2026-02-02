class Drug{
    constructor(name, type){
        this.name = name;
        this.type = type;
    }
    clone(){
        return new Drug(this.name, this.type);
    }
}
const originalDrug = new Drug("Paracetamol","Tablet");

const cloneDrug = originalDrug.clone();
clonedDrug.name = "Fake Paracetamol";

console.log(originalDrug);
console.log(cloneDrug);