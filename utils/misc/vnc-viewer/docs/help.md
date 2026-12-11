


# vnc-viewer help

( nb :  this window can be dragged, right-drag resize )

<br>

To control your Windows laptop from vnc-viewer, a VNC server is required running on Windows (such as TightVNC Server) listening on TCP port 5900,

plus the vnc-proxy translating WebSocket traffic from your browser into VNC traffic on that port.

## Set Up TightVNC and Connect to vnc-viewer on Windows

<br>


1. **Install TightVNC Server and Set a Password**

*remote computer*

Download and run the TightVNC installer on your Windows laptop, choosing Typical installation.

When prompted during setup (or later via Start > TightVNC > TightVNC Server - Configuration),
set a strong Primary password and click OK.

By default, TightVNC listens for VNC connections on TCP port 5900.

From TightVNC allow older style passwords.

Enable Loopback Connections in TightVNC Server Configuration


<br>


2. **download vnc-proxy**

[vnc-proxy [ext-code.com]](code/nodejs/servers/vnc-proxy/vnc-proxy.html)

*remote computer*

From the vnc-viewer, download vnc-proxy server, you will need nodejs installed.  Its a standalone script, no dependencies.

It translates websocket traffic to a tcp socket

<br>


3. **Allow the vnc-proxy Port Through Windows Defender Firewall**

*remote computer : Windows Firewall*

Open Windows Security > Firewall & network protection > Allow an app through firewall (or create an inbound rule in Windows
Defender Firewall with Advanced Security).

Allow incoming TCP connections to the vnc-proxy port (for example, 6080)
if another device is connecting over the network.

**Add an Inbound Firewall Rule for TCP Port 6080 (WebSocket Proxy)**

On remote computer, in Windows Defender Firewall with Advanced Security ` Control Panel \ Windows Defender Firewall \ advanced settings `

- click Inbound Rules > New Rule...

- choose Port, click Next

- select TCP and Specific local ports: 6080, click Next,

- choose Allow the connection, click Next,

- keep Private checked, 

- name it ` vnc-roxy 6080 `, click Finish

The new ` vnc-proxy 6080 ` rule appears as enabled in Inbound Rules

! Ensure allow the connection if it is secure is off, since this refers to the tls certificate being
signed by a root ca,

since the vnc-proxy uses a self-signed certificate, just enable 'allow the connection'.
Your traffic is still encrypted with TLS.

<br>


4. **Enter Connection Details and Connect**
 
*In the vnc-viewer webpage*

set the url to &lt;Host&gt;:&lt;port&gt; to the remote computers IP address and port of the vnc-proxy (or 127.0.0.1 / localhost if on the same machine)

*example* ` wss://192.168.8.139:6080 `

enter your TightVNC password

<br>


5. **Accept the self-signed certificate warning to be able to connect via wss://**

(browsers silently fail wss:// connections to untrusted self-signed certs if you never visit the origin directly).

click the `open url` icon next to thhe url input field

<br>


6. **click Connect**

vnc-viewer shows a connected status and displays your Windows desktop inside the browser window.




## copy and paste 

- copy

highlight text in the remote viewer and press ctrl-c, then click the ` copy remote ` button, the text is now in your clipboard

- paste

highlight text on your computer and press ctrl-c, then click the ' paste remote ' button, then press ctrl-v in the remote viewer







