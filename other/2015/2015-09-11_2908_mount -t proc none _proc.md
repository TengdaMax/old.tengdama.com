# mount -t proc none /proc

2015-09-11 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2908/)

linux initrd里的init脚本中的第一句为：

``` text
mount -t proc /proc /proc
```

作用是把proc这个虚拟文件系统挂载到/proc目录。这说明initrd需要用到/proc，进而说明initrd也是一个系统（只是不够完整），没有/proc，initrd不能工作。  
  
这种写法很让人误会。  
如果在initrd中，应该写为

``` text
mount -t proc proc /proc
```

第二个proc将被显示在mount的输出中：

``` text
·proc on /proc type proc (rw,noexec,nosuid,nodev)
```

若写成：

``` text
mount -t proc /proc /proc
```

则显示为

``` text
·/proc on /proc type proc (rw,noexec,nosuid,nodev)
```

也可以这样写：

``` text
mount -t proc none /proc
```

甚至可以把none换成任意字母的组合，如：

``` text
mount -t proc lkdsfadflkjlkj /proc
```

但显然没有人会这么做。因为谁都不希望在运行mount命令时看到令人不解的输出，所以说还是none最合适

**initrd**

### initial RAM disk

<a href="http://baike.baidu.com/view/1634.htm" rel="noopener noreferrer nofollow" target="_blank"><strong>Linux</strong></a>**初始**<a href="http://baike.baidu.com/view/3558.htm" rel="noopener noreferrer nofollow" target="_blank"><strong>RAM</strong></a><a href="http://baike.baidu.com/view/157418.htm" rel="noopener noreferrer nofollow" target="_blank"><strong>磁盘</strong></a>**（initrd）是在系统引导过程中挂载的一个临时根**<a href="http://baike.baidu.com/view/266589.htm" rel="noopener noreferrer nofollow" target="_blank"><strong>文件系统</strong></a>，用来支持两阶段的引导过程。initrd文件中包含了各种可执行程序和<a href="http://baike.baidu.com/view/1048.htm" rel="noopener noreferrer nofollow" target="_blank">驱动程序</a>，它们可以用来挂载实际的<a href="http://baike.baidu.com/view/5356267.htm" rel="noopener noreferrer nofollow" target="_blank">根文件系统</a>，然后再将这个 initrd RAM磁盘卸载，并释放内存。在很多嵌入式Linux系统中，initrd 就是最终的根文件系统。本文将探索 Linux 2.6 的初始 RAM磁盘，包括如何创建以及如何在Linux<a href="http://baike.baidu.com/view/1366.htm" rel="noopener noreferrer nofollow" target="_blank">内核</a>中使用。
