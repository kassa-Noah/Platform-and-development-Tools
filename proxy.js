class RealDrugDatabase{
   request(){
      console.log("Accessing Real drug database...");
   }
}
class DrugDatabaseProxy{
    constructor(){
        this.RealDrugDatabase = new RealDrugDatabase();
    }
    request(userRole){
        if(userRole === "admin"){
            this.RealDrugDatabase.request();
        }
        else{
            console.log("Accesse Denied");
        }
    }
}
const proxy = new DrugDatabaseProxy();
proxy.request("user");
proxy.request("admin");