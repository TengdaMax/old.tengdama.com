# 使用pyinstaller打包python为exe文件

2015-08-15 · 编程开发 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1504/)

最近用python的tkinter写了个windows界面的工具，用来对软件版本发布的自动化，之前发布版本是由PHP的同事完成，又是手动上 传文件到ftp，又是修改数据库，php代码等这么多繁琐的步骤。所以决定用python写了个windows的应用，因为版本发布可能会交给运营的同事 完成，所以用tkinter写了个界面，顺便转换成exe的文件，之前是用py2exe，觉得不好用，搜索到了pyinstaller，还不错，使用简 单，且打包成exe兼容性好，下面记录方法。  
**1、下载pyinstaller**  
目前pyinstaller支持的python版本为2.3-2.7,可以到http://www.pyinstaller.org/官网下载。  
**2、安装**  
下载完成后，解压即可。  
**3、使用方法**  
使用也非常的简单，cmd下进入解压出来的目录，执行如下命令。

``` text
python pyinstaller.py [opts] yourprogram.py
```

主要选项包括：  
-F, --onefile 打包成一个exe文件。  
-D, --onedir 创建一个目录，包含exe文件，但会依赖很多文件（默认选项）。  
-c, --console, --nowindowed 使用控制台，无界面(默认)  
-w, --windowed, --noconsole 使用窗口，无控制台  
  
更详细的使用方法请参考下载包里的doc目录下的Manual.html文件。
