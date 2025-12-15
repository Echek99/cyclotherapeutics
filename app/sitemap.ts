import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://cyclotherapeutics.com';

    // List of all static routes
    const routes = [
        '',
        '/trappsol',
        '/science',
        '/pipeline',
        '/company',
        '/investors',
        '/patients',
        '/contact',
        '/rafael-holdings',
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '' ? 1 : 0.8,
    }));
}
