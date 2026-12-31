# 使用grub手动引导linux和windows

2015-08-14 · Windows · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/874/)

### 引导Linux

重启进入到grub菜单界面时，按“c”键进入grub命令模式。  
1、指定/boot所在的分区，比如分区是第一块硬盘第一分区，即hd0,0

``` text
grub> root (hd0,0)
```

2、指定kernel。

``` text
grub> kernel /vmlinuz
```

3、指定initrd。

``` text
grub> initrd /initrd
```

4、开始引导。

``` text
grub> boot
```

### 引导windows

重启进入到grub菜单界面时，按“c”键进入grub命令模式。

``` text
grub> rootnoverify (hd0,0)
grub> chainloader +1
grub> makeactive
grub> boot
```
