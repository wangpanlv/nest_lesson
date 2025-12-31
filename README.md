tsc --init
zsh: command not found: tsc

experimentalDecorators: true,


TypeScript 装饰器代码解析
核心概述
这段代码是 TypeScript 装饰器（Decorator） 的完整示例，覆盖了 4 种核心装饰器类型（类、属性、方法、参数），演示了装饰器对类、类属性、类方法、方法参数的拦截 / 修改能力，同时还手动调用了类装饰器，验证装饰器的本质是 “可执行函数”。
一、装饰器类型与代码逐行解析
1. 类装饰器（ClassDecorator）：doc
typescript
运行
const doc: ClassDecorator = (target:any) => {
    console.log(target); // 打印被装饰的类本身（GREENPUB类/ BIGPUB类）
    target.prototype.name = "GREENPUB"; // 给类的原型添加/修改name属性
}
类型定义：ClassDecorator 是 TS 内置类型，专用于类装饰器，入参target是被装饰的类（构造函数）；
核心逻辑：
打印被装饰的类；
给类的原型（prototype）添加name属性，值为GREENPUB；
调用场景：
装饰器语法：@doc 加在GREENPUB类上，类定义时自动执行；
手动调用：doc(BIGPUB) 主动给BIGPUB类应用该装饰器逻辑。
2. 属性装饰器（PropertyDecorator）：desc
typescript
运行
const desc: PropertyDecorator = (target: any, propertyKey: string | symbol) => {
    console.log(target, propertyKey); // 打印类原型 + 被装饰的属性名
}
类型定义：PropertyDecorator 用于类的属性装饰，入参：
target：类的原型（实例属性）/ 类本身（静态属性）；
propertyKey：被装饰的属性名（如name）；
核心逻辑：打印属性所属的类原型和属性名，无修改操作。
3. 方法装饰器（MethodDecorator）：method
typescript
运行
const method: MethodDecorator = (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    console.log(target, propertyKey, descriptor); // 打印类原型 + 方法名 + 方法描述符
}
类型定义：MethodDecorator 用于类的方法装饰，入参：
target：类的原型（实例方法）/ 类本身（静态方法）；
propertyKey：被装饰的方法名（如getName）；
descriptor：方法的属性描述符（包含value（方法体）、writable、enumerable等）；
核心逻辑：打印方法所属的类原型、方法名、方法描述符，无修改操作。
4. 参数装饰器（ParameterDecorator）：method1
typescript
运行
const method1: ParameterDecorator = (target: any, propertyKey: string | symbol | undefined, parameterIndex: number) => {
    console.log(target, propertyKey, parameterIndex); // 打印类原型 + 方法名 + 参数索引
}
类型定义：ParameterDecorator 用于方法参数装饰，入参：
target：类的原型（实例方法参数）/ 类本身（静态方法参数）；
propertyKey：参数所属的方法名（如getName）；
parameterIndex：参数在方法参数列表中的索引（从 0 开始）；
核心逻辑：打印参数所属的类原型、方法名、参数索引，无修改操作。
5. 装饰器应用与类定义
typescript
运行
@doc // 类装饰器：定义GREENPUB类时自动执行doc函数
class GREENPUB {
    @desc // 属性装饰器：装饰name属性，定义时执行desc函数
    public name: string;
    constructor(){
        this.name = "GREENPUB1"; // 实例化时给name赋值
   }
    @method // 方法装饰器：装饰getName方法，定义时执行method函数
    getName(name: string, @method1 age: number){ // @method1：参数装饰器，装饰age参数
    return this.name;
   }
}

class BIGPUB {
    constructor(){}
}
doc(BIGPUB) // 手动调用类装饰器，给BIGPUB类应用doc逻辑

// 实例化GREENPUB并打印name属性
const greenpub = new GREENPUB();
console.log((greenpub as any).name);
二、执行顺序与输出结果
1. 装饰器执行时机
装饰器的核心特性：在类 / 属性 / 方法 / 参数 “定义时” 执行（而非实例化时），执行顺序为：
plaintext
类装饰器(doc) → 属性装饰器(desc) → 方法装饰器(method) → 参数装饰器(method1) → 手动调用doc(BIGPUB) → 实例化GREENPUB → 打印name
2. 关键输出解析
执行步骤	输出内容（核心）	说明
@doc 装饰 GREENPUB	打印 [Function: GREENPUB]	target是 GREENPUB 类本身，同时给GREENPUB.prototype.name赋值为GREENPUB
@desc 装饰 name 属性	打印 GREENPUB.prototype + name	target是类原型，propertyKey是属性名name
@method 装饰 getName	打印 GREENPUB.prototype + getName + 方法描述符（包含value为 getName 方法体）	descriptor包含方法的可写、可枚举等配置
@method1 装饰 age 参数	打印 GREENPUB.prototype + getName + 1	parameterIndex是参数索引（age 是第二个参数，索引为 1）
doc(BIGPUB)	打印 [Function: BIGPUB]	手动调用类装饰器，给BIGPUB.prototype.name赋值为GREENPUB
实例化 GREENPUB	构造函数中this.name = "GREENPUB1"	覆盖原型上的name属性
console.log(greenpub.name)	输出 GREENPUB1	实例属性优先级高于原型属性
三、核心知识点总结
装饰器类型	作用对象	入参核心	执行时机	核心能力
ClassDecorator（类装饰器）	类本身	target = 类构造函数	类定义时	修改类的原型、添加静态属性 / 方法、拦截类的实例化
PropertyDecorator（属性装饰器）	类的属性	target = 类原型；propertyKey = 属性名	属性定义时	监听 / 修改属性、添加属性描述符
MethodDecorator（方法装饰器）	类的方法	target = 类原型；propertyKey = 方法名；descriptor = 方法描述符	方法定义时	修改方法体、拦截方法调用、修改方法的可写 / 可枚举性
ParameterDecorator（参数装饰器）	方法的参数	target = 类原型；propertyKey = 方法名；parameterIndex = 参数索引	参数定义时	标记参数、验证参数类型、记录参数信息
四、关键细节
原型与实例属性优先级：
类装饰器给prototype.name赋值为GREENPUB，但构造函数中this.name = "GREENPUB1"是实例属性，优先级更高，因此最终打印GREENPUB1。
装饰器的本质：
装饰器是 “可执行函数”，既可以用@装饰器名语法自动执行，也可以像普通函数一样手动调用（如doc(BIGPUB)）。
TS 配置要求：
要运行这段代码，需在tsconfig.json中开启装饰器相关配置：
json
{
  "compilerOptions": {
    "experimentalDecorators": true, // 启用装饰器
    "emitDecoratorMetadata": true // 可选，生成装饰器元数据
  }
}
target 的取值规则：
实例属性 / 方法 / 参数：target是类的原型（类名.prototype）；
静态属性 / 方法 / 参数：target是类本身。
五、代码核心价值
这段代码完整演示了 TS 装饰器的 4 种基础类型，是理解装饰器模式的典型案例，装饰器广泛应用于框架（如 NestJS、Angular）中，用于实现：
依赖注入（DI）；
日志 / 性能监控；
权限校验；
数据校验；
类 / 方法的扩展。

git branch --show-current && git checkout -b lesson002 || git checkout lesson002 && git add -A && git commit -m "lesson002: 提交全部代码" && git push -u origin lesson002

git checkout lesson002 && git add -A && git commit -m "lesson002: 提交全部代码" && git push -u origin lesson002