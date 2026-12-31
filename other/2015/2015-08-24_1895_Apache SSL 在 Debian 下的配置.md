# Apache SSL 在 Debian 下的配置

2015-08-24 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1895/)

``` text
# Install apache2:
apt-get install apache2

# Generating A Certificate
export RANDFILE=/dev/random
mkdir /etc/apache2/ssl
openssl req $@ -new -x509 -days 365 -nodes -out \
    /etc/apache2/ssl/apache.pem -keyout /etc/apache2/ssl/apache.pem
chown www-data:www-data /etc/apache2/ssl/apache.pem
chmod 600 /etc/apache2/ssl/apache.pem

# Enabling SSL Support
a2enmod ssl
```

NameVirtualHost \*:80  
NameVirtualHost \*:443  
\<VirtualHost \*:80\>  
...  
\</VirtualHost\>  
\<VirtualHost \*:443\>  
\<!-- Copy all contents from \*:80 and paste here --\>  
...  
SSLEngine on  
SSLCertificateFile /etc/apache2/ssl/apache.pem  
\</VirtualHost\>
