# linux下用Apache一个IP多个网站多域名配置方法

2015-09-02 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2889/)

如有两个域名，分别是sos.aspku.com和down.aspku.com，需把这两个域名都绑定到  
IP是219.13.34.32的<a href="http://www.aspku.com/fuwuqi/" rel="noopener noreferrer nofollow" target="_blank"><u>服务器</u></a>上  
1.首先需在域名供应商管理页面指定域名和IP的对应关系  
2.WEB服务器配置好LAMP环境  
3.把对应的源码分别放到/usr/local/apache/htdocs目录下，分别命名为upload和upload2  
4.配置apache  
\#vi httpd.conf  
更改成  
ServerName 219.13.34.32:80  
然后在文件中添加以下内容：  
NameVirtualHost 219.13.34.32  
\<VirtualHost 219.13.34.32\>  
ServerAdmin 〔邮箱已隐藏〕  
DocumentRoot /usr/local/apache/htdocs  
ServerName 219.13.34.32  
\</VirtualHost\>  
\#  
\<VirtualHost 219.13.34.32\>  
ServerAdmin 〔邮箱已隐藏〕  
DocumentRoot /usr/local/apache/htdocs/upload  
ServerName sos.aspku.com  
\</VirtualHost\>  
\#  
\<VirtualHost 219.13.34.32\>  
ServerAdmin 〔邮箱已隐藏〕  
DocumentRoot /usr/local/apache/htdocs/upload2  
ServerName down.aspku.com  
\</VirtualHost\>

其中：NameVirtualHost 219.13.34.32很重要，没有这个，虚拟主机是不可以建立成功的。  
在这里，建立了两个域名为sos.aspku.com和down.aspku.com的虚拟主机。  
/usr/local/apache/htdocs目录是用来直接输入IP时所设置的页面目录，其他两个，是输入域  
名时所访问的目录。  
重启apache服务，在浏览器中输入  
http://sos.aspku.com  
和  
http://down.aspku.com  
即可访问对应不同的网站。
