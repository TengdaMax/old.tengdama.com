# ubuntu apt-file解决依赖的利器

2015-08-15 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1484/)

刚才安装Spynner模块，使用的是easy_install spynner安装，各种文件缺失啊，无意中发现apt-file命令，从此再也不用担心编译软件缺少某个文件而不知所措了。  
1、首先得安装apt-file命令

``` text
apt-get install apt-file
```

2、接着更新apt-file的缓存

``` text
apt-file update
```

3、现在你可以使用apt-file搜索缺失的文件了，比如编译过程中提示缺少

``` text
root@test:~# apt-file search XTest.h
libbcprov-java-doc: /usr/share/doc/libbcprov-java-doc/api/org/bouncycastle/jce/provider/test/PKIXTest.html
libreoffice-dev-doc: /usr/share/doc/libreoffice-dev/docs/common/ref/com/sun/star/test/XTest.html
libsvgsalamander-java-doc: /usr/share/doc/libsvgsalamander-java-doc/api/com/kitfox/svg/xml/cpx/CPXTest.html
libsvgsalamander-java-doc: /usr/share/doc/libsvgsalamander-java-doc/api/com/kitfox/svg/xml/cpx/class-use/CPXTest.html
libxtst-dev: /usr/include/X11/extensions/XTest.h
```

4、显然libxtst-dev包正是我们需要安装的

``` text
apt-get install libxtst-dev
```
