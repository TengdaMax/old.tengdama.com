# Windows 2008配置IIS PHP MySQL

2015-08-15 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1482/)

一、下载软件  
1、php-5.3.18-Win32-VC9-x86.msi  
下载地址：http://windows.php.net/downloads/releases/php-5.3.18-Win32-VC9-x86.msi  
2、mysql-5.5.28-win32.msi  
下载地址：http://cdn.mysql.com/Downloads/MySQL-5.5/mysql-5.5.28-win32.msi  
二、IIS安装  
1、打开开始-管理工具-服务器管理  
2、单击“角色”，在右边点击“添加角色”  
3、勾选“Web 服务器(IIS)”

4、角色服务勾选"CGI"

5、在浏览器中输入http://localhost/，如果出现如下页面，则表示iis正常。

二、MySQL安装  
1、运行mysql-5.5.28-win32.msi程序。  
2、在Choose Setup Type选择Typical。

3、这里选择"standard configuration"

4、勾选“Include Bin Directory in Windows PATH”

5、输入mysql root用户密码。

6、点击Execute开始配置。  
三、测试MySQL  
1、在cmd里输入mysql -uroot -p，输入密码能登录的就表示正常。  
2、启动和停止MySQL的命令是:net start mysql和net stop mysql  
四、安装PHP服务  
1、运行php-5.3.18-Win32-VC9-x86.msi程序。  
2、定义安装的目录。

3、勾选"IIS FastCGI"

4、选择需要安装的模块，一般默认就行。
