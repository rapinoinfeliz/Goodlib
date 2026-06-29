const OPEN_SLUM_URL = 'https://open-slum.org/';
const OPEN_SLUM_FALLBACK = 'https://open-slum.pages.dev/';

async function fetchMirrors() {
    try {
        console.log('Fetching active mirrors from open-slum...');
        let html;
        try {
            const res = await fetch(OPEN_SLUM_URL, { cache: 'no-store' });
            if (!res.ok) throw new Error('Primary failed');
            html = await res.text();
        } catch (e) {
            console.log('Fallback to open-slum.pages.dev');
            const res2 = await fetch(OPEN_SLUM_FALLBACK, { cache: 'no-store' });
            if (!res2.ok) return;
            html = await res2.text();
        }
        
        const linksMatch = html.match(/https?:\/\/[a-zA-Z0-9.-]+/g);
        if (!linksMatch) return;
        
        const domains = [...new Set(linksMatch)].map(link => {
            try { return new URL(link).hostname; } catch(e) { return null; }
        }).filter(Boolean);
        
        let zlib = null;
        let anna = null;
        let libgen = null;
        
        for (const d of domains) {
            if (!zlib && (d.includes('z-lib') || d.includes('z-library') || d.includes('1lib') || d.includes('go-to-library'))) {
                zlib = d;
            }
            if (!anna && d.includes('annas-archive')) {
                anna = d;
            }
            if (!libgen && d.includes('libgen.')) {
                libgen = d;
            }
        }
        
        console.log('Found mirrors:', { zlib, anna, libgen });
        
        const updates = {};
        if (zlib) updates.zlibDomain = zlib;
        if (anna) updates.annaDomain = anna;
        if (libgen) updates.libgenDomain = libgen;
        
        if (Object.keys(updates).length > 0) {
            chrome.storage.sync.set(updates, () => {
                console.log('Mirrors updated in storage:', updates);
            });
        }
    } catch (err) {
        console.error('Error fetching mirrors:', err);
    }
}

chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === chrome.runtime.OnInstalledReason.INSTALL) {
        chrome.tabs.create({ url: "https://goodlib.vercel.app" });
    }
    fetchMirrors();
    chrome.alarms.create("fetchMirrors", { periodInMinutes: 240 });
});

chrome.runtime.onStartup.addListener(() => {
    fetchMirrors();
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === "fetchMirrors") {
        fetchMirrors();
    }
});