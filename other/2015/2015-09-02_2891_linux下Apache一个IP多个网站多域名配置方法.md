# linux下Apache一个IP多个网站多域名配置方法

2015-09-02 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2891/)

LAMP是linux服务器上常用WEB服务组合，这里探讨如有两个域名，分别是a.com和b.com，需把这两个域名都绑定到IP是x.x.x.x的服务器上,如何配置。

1.首先需在域名服务商管理页面做域名解析，指定域名和IP的对应关系

2.WEB服务器配置好LAMP环境

3.把对应的源码文件夹分别放到apache根目录下，一般web根目录为/usr/local/apache/htdocs，或 /var/www/html，分别命名为a和b.下面设置时注意你主机实际WEB根目录位置。

4.配置apache  
\#vi httpd.conf  
更改成  
ServerName x.x.x.x:80  
然后在文件中添加以下内容：

**NameVirtualHost x.x.x.x**

  
ServerAdmin admin@a.com  
DocumentRoot /usr/local/apache/htdocs  
ServerName x.x.x.x

\#

ServerAdmin admin@a.com  
DocumentRoot /usr/local/apache/htdocs/a  
ServerName a.com

\#

ServerAdmin admin@b.com  
DocumentRoot /usr/local/apache/htdocs/b  
ServerName b.com  

其中：NameVirtualHost x.x.x.x 很重要，没有这个，虚拟主机是不可以建立成功的。  
在这里，建立了两个域名为a.com和b.com的虚拟主机。  
/usr/local/apache/htdocs目录是用来直接输入IP时所设置的页面目录，其他两个，是输入域名时所访问的目录。  
重启apache服务  
即可使用a.com b.com 访问对应不同的网站了。
