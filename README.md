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
products page
![img_14.png](img_14.png)
but you gotta fix this like this 
![img_15.png](img_15.png)
the customers page
![img_16.png](img_16.png)
user2 login
![img_17.png](img_17.png)
products page
![img_18.png](img_18.png)
login 
![img_19.png](img_19.png)
cuz it has no assigned roles 
![img_20.png](img_20.png)
after assign to him the user role 
![img_23.png](img_23.png)
so they appear
![img_21.png](img_21.png)
configure the otp
![img_24.png](img_24.png)
![img_25.png](img_25.png)
it works
![img_26.png](img_26.png)
![img_27.png](img_27.png)