# CentOS 5安装Froxlor控制面板(支持Nginx Lighttpd Apache)

2015-08-15 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1469/)

对于Apache服务器，有众多控制面板可供选择，例如最流行的cPanel、Direct Admin和Plesk，免费的也有webmin和kloxo，可是对于高性能的Nginx服务器却暂时没有发现有一个比较好的解决方案。Froxlor 是一个网页版本的服务器后台控制面板，支持Apache， Lighttpd和Nginx等多服务器。界面清爽，而且操作后台的面板还支持中文,需要快速配置请使用<a href="https://www.centos.bz/froxlor/" rel="noopener noreferrer nofollow" target="_blank">froxlor一键安装包</a>安装。  
  
下面我们主要介绍在已经安装有LNMP（Linux Nginx MySQL PHP）环境的主机安装Froxlor控制面板，如果你还没有安装有，可以根据这篇文章安装<a href="https://www.centos.bz/2011/03/use-lnmp-configuration-centos/" rel="noopener noreferrer nofollow" target="_blank">https://www.centos.bz/2011/03/use-lnmp-configuration-centos/</a>。  
1、下载Froxlor软件

``` text
wget -c http://files.froxlor.org/releases/froxlor-latest.tar.gz
```

2、解压压缩包

``` text
tar xvfz froxlor-latest.tar.gz
```

3、移动解压出来的目录到你的网站根目录（比如我的根目录是/home/wwwroot）:

``` text
mv /root/froxlor /home/wwwroot/
```

4、用浏览器打开链接www.domain.com/froxlor  
  
5、点击“configure froxlor”，程序将会自动检测你的服务器环境是否符合要求：  
  
6、如果一切顺利，你只需点击“Continue installation”之后会出现如下画面：  
按照要求输入相关信息。  
  
7、在底部你将看到服务器相关的设置  
  
8、一旦你完成输入信息之后，Froxlor的安装就完成了。  
  
9、如果你仔细看，你将会看到需要移动userdata.inc.php到指定位置的提示。所以需要执行以下移动命令。

``` text
mv /tmp/userdata.inc.php /home/wwwroot/froxlor/lib/
```

10、浏览器打开www.centos.bz/froxlor，你将会看到登录页面，你可以输入第六步设置的帐号登录后台。  
面板演示地址：<a href="http://demo.froxlor.org/" rel="noopener noreferrer nofollow" target="_blank">http://demo.froxlor.org/</a>  
Froxlor官方网站：<a href="http://www.froxlor.org" rel="noopener noreferrer nofollow" target="_blank">www.froxlor.org</a>
