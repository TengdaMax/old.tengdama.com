# C++入门-C++程序设计初步-C++输入scanf()和输出printf()

2015-10-07 · 编程开发 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/3829/)

在C语言中是用printf函数进行输出，用scanf函数进行输入的。C++保留了C语言的这一用法，在此只作很简单的介绍。更多内容请查看：

- C语言格式输出函数printf()
- C语言格式输入函数scanf()

scanf函数一般格式是：  
scanf(格式控制, 输出表列)  
  
printf函数的一般格式是  
printf(格式控制,输出表列)  
  
【例3.4】用scanf和printf函数进行输入和输出。

``` text
#include <iostream>
using namespace std;
int main( )
{
  int a; float b; char c;
  scanf("%d %c %f",&a,&c,&b);  //注意在变量名前要加地址运算符&
  printf("a=%d,b=%f,c=%c\n",a,b,c);
  return 0;
}
```

运行情况如下:  
12 A 67.98↙(本行为输入，输入的3个数据间以空格相间)  
a=12，b=67.980003，c=A(本行为输出)  
  
输入的整数12送给整型变量a，字符'A'送给字符变量c，67.98送给单精度变量b。
