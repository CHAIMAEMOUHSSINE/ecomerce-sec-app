"# ecomerce-sec-app" 
create client in the keycloak
For the Angular app, use client ID `ecom-client-ang` and configure:
- Valid Redirect URIs: `http://localhost:4200/*`
- Web Origins: `http://localhost:4200`

![img_1.png](img_1.png)
![img_2.png](img_2.png)
create roles 
![img_3.png](img_3.png)
![img_4.png](img_4.png)
create users and assign roles
![img_5.png](img_5.png)
![img_6.png](img_6.png)
verifier le login 
![img_7.png](img_7.png)

jwt.io
![img_9.png](img_9.png)
![img_10.png](img_10.png)
![img_8.png](img_8.png)
![img_11.png](img_11.png)
http://localhost:8080/realms/glsid-realm/.well-known/openid-configuration
![img_13.png](img_13.png)
http://localhost:8080/realms/glsid-realm/protocol/openid-connect/certs
![img_12.png](img_12.png)