# C语言入门-流和缓冲区-结合缓冲区谈谈C语言getchar()、getche()、getch()的区别

2015-10-07 · 编程开发 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/3573/)

本文将用到C语言缓冲区的概念，如果您不了解缓冲区，请查看：C语言缓冲（缓存）

三个函数的对比

|           |          |         |        |
|-----------|----------|---------|--------|
| --        | 缓冲区   | 头文件  | 回显   |
| getchar() | 有缓冲区 | stdio.h | 有回显 |
| getch()   | 无缓冲区 | conio.h | 无回显 |
| getche()  | 无缓冲区 | conio.h | 有回显 |

## getchar()函数

getchar() 的原型为：

``` text
int getchar(void);
```

getchar() 函数的特点是：如果缓冲区中没有内容，那么等待用户输入；如果有内容，哪怕一个字符，也会直接从缓冲区中读取数据，不会等待用户输入。  
  
第一次调用 getchar() 时，会等待用户输入，用户输入的所有字符都被放到标准输入（stdin）缓冲区，直到用户按下回车键为止（回车符也被放入缓冲区）。用户按下回车键，getchar() 函数才开始从缓冲区中读取数据，每次读取一个字符。  
  
下边的一个实例，会让你有深刻的体会：

``` text
#include <stdio.h>
int main(){
    char c1, c2;
    char str[20];

    c1 = getchar();
    c2 = getchar();
    printf("%c, %c\n", c1, c2);
    //从标准输入缓冲区中读取剩下的字符
    fscanf(stdin, "%s", str);
    printf("%s\n", str);
    return 0;
}
```

运行结果：  
abcdefghigk↙  
a, b  
cdefghigk  
  
程序运行后，输入一个字符串`abcdefghigk`，这些字符都会被放入缓冲区。因为 getchar 是行缓冲的，所以按下回车键后 getchar 就开始从缓冲区中读取数据。需要注意的是，getchar 读取数据后并不会清空缓冲区，后面的字符依然有效。getchar 第一次读出字符' a'，赋值给变量 c1，第二次读出字符 'b'，赋值给变量 c2，并将它们输出。这时缓冲区中剩下的内容是`cdefghigk`，使用 fscanf 函数将缓冲区中的内容读取到字符串 str，最后输出。  
  
从缓冲区中读取字符就好像开闸放水，把水放到水库里以后，开一次闸就放掉一点，开一次就放掉一点，直到放光了为止，这里开闸动作就相当于调用一次getchar()函数。  
  
正是因为有了行缓冲区，按下回车键才会结束读取，即使程度有多个输入函数，我们也只输入了一次。

## getch()函数

getch 和 getchar 的作用类似，都是从键盘读取一个字符，但是：

- getch 不带回显，也就是说，你输入的字符不会在屏幕上显示出来。
- getch 没有缓冲区，也就是说，输入一个字符就立即读取。

【示例①】getch 使用举例。

``` text
#include <stdio.h>
#include <conio.h>
int main(){
    char c1, c2;
    c1 = getch();
    printf("%c\n", c1);
    c2 = getch();
    printf("%c\n", c2);
    return 0;
}
```

先输入 'a'，再输入 'b'，运行结果为：  
a  
b  
  
输入一个字符，getch 会立即获取，不会给你多输入一个字符的机会。并且输入的字符只由 printf 语句显示一次，getch 不会显示。

> 注意要包含头文件`conio.h`，getch 和 getche 都在该头文件中声明。

一般情况下，程序运行结束后要暂停一下才能看到输出结果，否则只能看到一个“黑影”一闪而过，所以要在程序最后添加`system(“PAUSE”);`语句，如果使用C-Free或VC 6.0运行程序，会自动添加该语句。`system("PAUSE");`语句会输出一行多余的文字，如果你不会喜欢这样，也可以用getch函数来实现“暂停”的效果。请看下面的代码：

``` text
#include <stdio.h>
#include <conio.h>
int main(){
    printf("%s", "getch is great!");
    getch();
    return 0;
}
```

运行程序，输出字符串`getch is great!`后，按任意键程序就会结束。  
  
使用 getch 的好处是，不管你按什么键，都不会在屏幕上留下痕迹，使你的界面达到美观效果。

## getche()函数

getche()和getch()很相似，也没有缓冲区，区别在于：getch()无回显，getche()有回显。  
  
更改示例①的代码：

``` text
#include <stdio.h>
#include <conio.h>
int main(){
    char c1, c2;
    c1 = getche();
    printf("%c\n", c1);
    c2 = getche();
    printf("%c\n", c2);
    return 0;
}
```

先输入 'a'，再输入 'b'，运行结果为：  
aa  
bb
