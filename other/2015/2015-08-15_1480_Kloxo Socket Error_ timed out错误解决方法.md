# Kloxo Socket Error: timed out错误解决方法

2015-08-15 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1480/)

安装Kloxo有时候会由于网络问题，导致有些rpm包不能正常现在，出现Socket Error: timed out，即下载文件超时错误，这时候我们可以通过下面几种方法解决。  
1、如果你可以设置代理的话，那设置个代理估计能解决问题。  
2、如果无法设置代理，那可以通过从其它服务器下载好，再传到当前服务器，用rmp -ivh xxx.rpm安装，再重新运行安装脚本即可。  
3、如果全部rpm都无法下载，那建议不安装或更换服务器安装，还有一种方法就是下载kloxo对应的源文件，通过<a href="https://www.centos.bz/2011/03/15-example-the-ultimate-guide-to-linux-wget-download/" rel="noopener noreferrer nofollow" target="_blank">wget</a>即可递归下载一个目录的所有文件,然后通过更改/etc/yum.repos.d/lxcenter.repo的源地址来安装。
