export default {
  async fetch(request, env) {
    const userID = 'd342d11e-d424-4583-b36e-524ab1f0afa4'; // رمز عبور شما
    const proxyIP = 'zula.ir'; // آی‌پی تمیز برای عبور از فیلترینگ
    const url = new URL(request.url);
    const host = request.headers.get('host');

    if (url.pathname === `/${userID}`) {
      const vlessConfig = `vless://${userID}@${host}:443?encryption=none&security=tls&sni=${host}&fp=randomized&type=ws&host=${host}&path=%2F%3Fed%3D2048#My_Cloudflare_VPN`;
      return new Response(vlessConfig, { status: 200 });
    }

    return new Response('Server is Running via GitHub!', { status: 200 });
  }
};
