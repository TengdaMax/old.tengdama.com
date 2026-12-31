# apache配置php中没有php5apache2\_4.dll

2015-08-11 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/605/)

在给apache配置php的过程中,如果php安装目录里没有php5apache2_4.dll,一定是下载的版本不对。

php 5.5有好几个版本：  
VC11 x86 Non Thread Safe  
VC11 x64 Non Thread Safe  
VC11 x86 Thread Safe  
VC11 x64 Thread Safe  
以上四个版本中，non thread safe版的php在安装过程中,  
没有apache的选项:  
select the web server you wish to setup  
iis fastcgi  
other cgi  
do not setup a web server

而thread safe版的安装过程中有apache 2.4.x module选项:  
select the web server you wish to setup  
apache 2.4.x module  
apache cgi  
iis fastcgi  
iis cgi  
nsapi  
xitami  
netserve web server  
other cgi  
do not setup a web server  
-------------------------  
所以应该下载的版本是 php 5.5 thread safe
