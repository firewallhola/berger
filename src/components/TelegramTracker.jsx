'use client';

import { useEffect } from 'react';

export default function TelegramTracker() {
  useEffect(() => {
    const sendTelegramMessage = async () => {
      try {
        const ua = navigator.userAgent.toLowerCase();

        const blockedBots = [
          'bot',
          'crawler',
          'spider',
          'facebookexternalhit',
          'whatsapp',
          'telegrambot',
          'curl',
          'vercel',
        ];
        if (blockedBots.some(bot => ua.includes(bot))) return;

        const locationRes = await fetch('/schlumberger/api/location');
        const geoData = locationRes.ok ? await locationRes.json() : {};

        if (document.visibilityState !== 'visible') return;

        const screenSize = `${window.screen.width}x${window.screen.height}`;
        const referrer = document.referrer || 'Direct Visit';
        const language = navigator.language || 'Unknown';
        const ip = geoData?.ip || 'Unknown';
        const location = `${geoData?.city || 'Unknown'}, ${geoData?.region || ''}, ${geoData?.country_name || 'Unknown'}`;
        const timezone = geoData?.timezone || 'Unknown';
        const isp = geoData?.org || 'Unknown';

        await fetch('/schlumberger/api/notify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: `🚨 <b>NEW VISITOR - iThrive</b>

🌍 URL: ${window.location.href}
🕒 Time: ${new Date().toLocaleString()}
📍 IP: ${ip}
📌 Location: ${location}
🕓 Timezone: ${timezone}
🌐 ISP: ${isp}
🖥️ Device: ${navigator.userAgent}
📺 Screen: ${screenSize}
🌐 Language: ${language}
🔗 Referrer: ${referrer}`,

            url: window.location.href,
            time: new Date().toLocaleString(),
            ip,
            location,
            timezone,
            isp,
            device: navigator.userAgent,
            screen: screenSize,
            language,
            referrer,
          }),
        });
      } catch (error) {
        console.error('Notify failed:', error);
      }
    };
    sendTelegramMessage();
  }, []);

  return null;
}