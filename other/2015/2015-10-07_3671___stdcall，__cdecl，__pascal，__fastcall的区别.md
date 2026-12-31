# \_\_stdcall，\_\_cdecl，\_\_pascal，\_\_fastcall的区别

2015-10-07 · 编程开发 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/3671/)

### \_\_cdecl

\_\_cdecl 是 C Declaration 的缩写，表示 C 语言默认的函数调用方法：所有参数从右到左依次入栈，这些参数由调用者清除，称为手动清栈。被调用函数不会要求调用者传递多少参数，调用者传递过多或者过 少的参数，甚至完全不同的参数都不会产生编译阶段的错误。

### \_\_stdcall

\_\_stdcall 是 Standard Call 的缩写，是 C++ 的标准调用方式：所有参数从右到左依次入栈，如果是调用类成员的话，最后一个入栈的是 this 指针。这些堆栈中的参数由被调用的函数在返回后清除，使用的指令是 retnX，X 表示参数占用的字节数，CPU 在 ret 之后自动弹出 X 个字节的堆栈空间，称为自动清栈。函数在编译的时候就必须确定参数个数，并且调用者必须严格的控制参数的生成，不能多，不能少，否则返回后会出错。

### \_\_pascal

\_\_pascal 是 Pascal 语言（Delphi）的函数调用方式，也可以在 C/C++ 中使用，参数压栈顺序与前两者相反。返回时的清栈方式与 \_\_stdcall 相同。

### \_\_fastcall

\_\_fastcall 是编译器指定的快速调用方式。由于大多数的函数参数个数很少，使用堆栈传递比较费时。因此 \_\_fastcall 通常规定将前两个（或若干个）参数由寄存器传递，其余参数还是通过堆栈传递。不同编译器编译的程序规定的寄存器不同，返回方式和 \_\_stdcall 相当。

### \_\_thiscall

\_\_thiscall 是为了解决类成员调用中 this 指针传递而规定的。\_\_thiscall 要求把 this 指针放在特定寄存器中，该寄存器由编译器决定。VC 使用 ecx，Borland 的 C++ 编译器使用 eax。返回方式和 \_\_stdcall 相当。  
  
\_\_fastcall 和 \_\_thiscall 涉及的寄存器由编译器决定，因此不能用作跨编译器的接口。所以 Windows 上的 COM 对象接口都定义为 \_\_stdcall 调用方式。  
  
C 语言中不加说明默认函数为 \_\_cdecl 方式（C中也只能用这种方式），C++ 也一样，但是默认的调用方式可以在 IDE 环境中设置。  
  
例子：test1(par1, par2, par3);

<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th>__cdecl调用约定</th>
<th>PASCAL调用约定</th>
<th>__stdcall调用约定</th>
</tr>
&#10;<tr class="odd">
<td>push par3; 参数按右到左传递<br />
push par2<br />
push par1<br />
call test1<br />
add esp, OC; 平衡堆找</td>
<td>push par1; 参数按左到右传递<br />
push par2<br />
push par3<br />
call test1; 函数内平衡堆找</td>
<td>push par3; 参数按右到左传递<br />
push par2<br />
push par1<br />
call testl; 函数内平衡堆栈</td>
</tr>
</tbody>
</table>
