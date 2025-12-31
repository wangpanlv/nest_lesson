const doc: ClassDecorator = (target:any) => {
    console.log(target);
    target.prototype.name = "GREENPUB";
}

const desc: PropertyDecorator = (target: any, propertyKey: string | symbol) => {
    console.log(target, propertyKey);
}

const method: MethodDecorator = (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    console.log(target, propertyKey, descriptor);
}

const method1: ParameterDecorator = (target: any, propertyKey: string | symbol | undefined, parameterIndex: number) => {
    console.log(target, propertyKey, parameterIndex);
}

@doc
class GREENPUB {
    @desc
    public name: string;
    constructor(){
        this.name = "GREENPUB1";
   }
    @method
    getName(name: string, @method1 age: number){
    return this.name;
   }
}

class BIGPUB {
    constructor(){

}
}
doc(BIGPUB)


const greenpub = new GREENPUB();

console.log((greenpub as any).name);
