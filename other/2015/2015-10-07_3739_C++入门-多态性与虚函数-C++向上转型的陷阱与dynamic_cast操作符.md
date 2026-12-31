# C++入门-多态性与虚函数-C++向上转型的陷阱与dynamic\_cast操作符

2015-10-07 · 编程开发 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/3739/)

在《C++基类和派生类的赋值》和《C++多态的概念及前提条件》两节中讲到：不管是否存在多态，都可以将基类指针指向派生类对象，这称为向下转型（Down Cast）。而反过来，用派生类指针指向基类对象，称为向上转型（Up Cast）。

## 向上转型的陷阱

向下转型不会有任何问题，而向上转型默认情况下是不允许的，请看代码：

``` text
#include <iostream>
using namespace std;

class Base{ };
class Derived: public Base{ };

int main(){
    Base *p1 = new Derived;  //向下转型
    Derived *p2 = new Base;  //Compile Error，向上转型
    return 0;
}
```

如果你一定要向上转型，可以“勉强”使用强制类型转换：

``` text
Derived *p2 = (Derived*)new Base;
```

将基类指针强制转换为派生类指针，就不会发生编译错误。  
  
但这有时会带来其他问题，请看下面的代码：

``` text
#include <iostream>
using namespace std;

class A{
protected:
    int a1;
    int a2;
public:
    A(int a1, int a2): a1(a1), a2(a2){ }
    void display(){ cout<<a1<<", "<<a2<<endl; }
} ;

class B: public A{
protected:
    int b;
public:
    B(int a1, int a2, int b): A(a1, a2), b(b){ }
    void display(){ cout<<a1<<", "<<a2<<", "<<b<<endl; }
};+

int main(){
    B *p = (B*)new A(1, 2);
    p->display();
    return 0;
}
```

运行结果：  
1, 2, -33686019  
  
很明显，`p->display()`调用的是 B 类的函数，最后一个输出值是垃圾值，这是为什么呢？  
  
先来看一下 A 的对象模型：  
原图未存档  
  
当调用 display() 函数时，需要访问成员变量 b。此时 this 指针指向 A 类的对象，A 类不包含成员变量 b，而编译器不管这些，也不知道这个对象是 A 的还是 B 的，它只管 this，this 指向哪里就从哪里取值。取 b 的值时，可以根据 B 类的信息计算出偏移是 8，那么 b 的地址就是`(int)this + 8`，显然是到 A 类对象的范围之外取值，而这个值一般是垃圾值，没有什么意义。

## dynamic_cast操作符

从上例可以看出，向上转型是不安全的，不建议这样做。当继承关系比较复杂，或者搞不清继承关系时，可以使用 dynamic_cast 操作符来保证转型的安全。  
  
dynamic_cast 只允许向下转型，而不允许向上转型。dynamic_cast 只能用在多态中（也就是有虚函数的类），因为它要遍历继承链，确定两个类的“父子关系“。  
  
请看下面的例子：

``` text
#include <iostream>
using namespace std;

class A{
public:
    virtual void display(){ cout<<"A::display()"<<endl; }
};

class B: public A{
public:
    void display(){ cout<<"B::display()"<<endl; }
};

int main(){
    B *p1 = dynamic_cast<B *>(new A);
    if(p1){
        p1->display();
    }else{
        cout<<"Base to Derived is error!"<<endl;
    }

    A *p2 = dynamic_cast<A*>(new B);
    if(p2){
        p2->display();
    }else{
        cout<<"Base to Derived is error!"<<endl;
    }

    return 0;
}
```

运行结果：  
Base to Derived is error!  
B::display()  
  
dynamic_cast 的使用语法为：

dynamic_cast\<目标类型\>(变量或表达式);

目标类型只能是指针或引用，下面的用法是错误的：

``` text
B obj;
dynamic_cast<A>(obj);
```

dynamic_cast 转换成功后会返回对象的指针或引用，失败则返回 null，所以可以通过 if 来判断是否转型成功。  
  
读者注意：dynamic_cast 的内部实现要依赖于 RTTI，并且会通过 for 循环来遍历继承链，非常低效，能不用则不用。
