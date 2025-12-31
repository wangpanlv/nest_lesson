class A {
    name:string;
    constructor(name:string){
        this.name = name;
    }
}

class C {
    name:string;
    constructor(name:string){
        this.name = name;
    }
}


class container {
    module:any;
    constructor(){
        this.module = {};
    }
    provide(key:string,value:any){
        this.module[key] = value;
    }
    get(key:string){
        return this.module[key];
    }
}

const module = new container();
module.provide('A', new A('哈哈哈'));
module.provide('C',new C('哒哒哒')) ;



class B {
    a:any;
    c:any;
    constructor(module:container){
        this.a = module.get('A');
        this.c = module.get('C');
    }  

}